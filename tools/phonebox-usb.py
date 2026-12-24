"""Exibe o painel do DisplayBox em uma tela USB Turing Rev. A de 3,5 polegadas."""

import argparse
from array import array
from contextlib import ExitStack
from io import BytesIO
import json
import os
from pathlib import Path
import struct
import subprocess
import sys
from tempfile import NamedTemporaryFile
from threading import Event, Lock, Thread
import time
from urllib.error import URLError
from urllib.parse import urlsplit
from urllib.request import ProxyHandler, build_opener

APP_ROOT = Path(__file__).resolve().parents[1]
INSTALLED = (APP_ROOT / "DisplayBox.exe").is_file()
RESOURCES = APP_ROOT if INSTALLED else APP_ROOT / "dist" / "usb-display"
RUNTIME = Path(os.environ["LOCALAPPDATA"]) / "DisplayBox" if INSTALLED else APP_ROOT / "dist" / "displaybox"
sys.path.insert(0, str(RESOURCES / "deps"))

from PIL import Image
from playwright.sync_api import Error as BrowserError, sync_playwright
from serial import Serial, SerialException
from serial.tools.list_ports import comports

AGENT_PORT = 18769
AGENT_URL = f"http://127.0.0.1:{AGENT_PORT}"
def agent_directory():
    if INSTALLED:
        return RESOURCES / "agent"
    build = APP_ROOT / "dist" / "windows-build"
    pointer = build / "displaybox-agent-location.txt"
    return Path(pointer.read_text(encoding="utf-8").strip()) if pointer.is_file() else build / "displaybox-agent"


AGENT_BINARY = agent_directory() / "DisplayBoxAgent.exe"
DEFAULT_PAGE = "system"
PANEL_STYLE = "#ptitle, #dots { display: none !important; }"
LOCAL_HTTP = build_opener(ProxyHandler({}))
ORIENTATIONS = {
    "horizontal": (102, 480, 320, False),
    "horizontal-invertida": (102, 480, 320, True),
    "vertical": (100, 320, 480, False),
    "vertical-invertida": (100, 320, 480, True),
}


def find_port():
    matches = [port.device for port in comports()
               if (port.vid, port.pid) == (0x1A86, 0x5722)
               and port.serial_number in {"USB35INCHIPS", "USB35INCHIPSV2"}]
    if len(matches) != 1:
        raise SerialException("Conecte uma tela Turing de 3,5 pol. ou informe a porta com --port COM3.")
    return matches[0]


def write_screen(port, data):
    if port.write(data) != len(data):
        raise SerialException("Envio incompleto para a tela USB.")


def recover_screen(port):
    print("Sincronizando a tela USB. Isso pode levar alguns segundos.", flush=True)
    # Drain a bitmap left unfinished by an interrupted USB write, then issue fresh commands.
    padding = bytes(8192)
    for _ in range(270):
        write_screen(port, padding)
    port.flush()


def configure_screen(port, orientation, width, height, brightness):
    write_screen(port, b"\x45" * 6)
    reply = port.read(6)
    if reply not in (b"", b"\x01" * 6):
        raise SerialException(f"Resposta inesperada da tela de 3,5 pol.: {reply.hex(' ')}")
    write_screen(port, bytes([0, 0, 0, 0, 0, 109]))  # Screen on
    set_brightness(port, brightness)
    write_screen(port, struct.pack(">5xBBHH5x", 121, orientation, width, height))
    print(f"Tela {port.port}: {width}x{height}, brilho {brightness}%. "
          f"Resposta USB: {reply.hex(' ') or 'sem resposta HELLO'}.", flush=True)


def set_brightness(port, brightness):
    # Rev. A uses an inverted 8-bit brightness value in the 10-bit x field.
    level = (100 - brightness) * 255 // 100
    write_screen(port, (level << 30).to_bytes(5, "big") + b"\x6e")


def power_off_screen(port):
    set_brightness(port, 0)
    time.sleep(0.1)
    write_screen(port, b"\x00\x00\x00\x00\x00\x6c")
    port.flush()


def send_frame(port, png, width, height, rotate_frame, stop):
    with Image.open(BytesIO(png)) as image:
        if image.size != (width, height):
            raise ValueError(f"Imagem com dimensões inesperadas: {image.size}")
        rgb = image.convert("RGB")
        if rotate_frame:
            rgb = rgb.transpose(Image.Transpose.ROTATE_180)
        pixels = array("H", (((r & 0xF8) << 8) | ((g & 0xFC) << 3) | (b >> 3)
                             for r, g, b in rgb.get_flattened_data()))
    if sys.byteorder != "little":
        pixels.byteswap()

    # Small rectangles limit how much pixel data the firmware waits for if a write is interrupted.
    data = memoryview(pixels).cast("B")
    row_bytes = width * 2
    for top in range(0, height, 8):
        if stop.is_set():
            return False
        bottom = min(top + 8, height)
        rectangle = (top << 20) | ((width - 1) << 10) | (bottom - 1)
        write_screen(port, rectangle.to_bytes(5, "big") + b"\xc5")
        write_screen(port, data[top * row_bytes:bottom * row_bytes])
    port.flush()
    return True


def agent_ready():
    try:
        with LOCAL_HTTP.open(f"{AGENT_URL}/api/displaybox", timeout=1) as response:
            identity = json.load(response)
            return (identity.get("name") == "DisplayBox"
                    and os.path.normcase(identity.get("configPath", "")) == os.path.normcase(str(RUNTIME / "config.json")))
    except (OSError, URLError, ValueError, AttributeError, TypeError):
        return False


def ensure_agent(stack, keep_running=False):
    if agent_ready():
        return
    agent = AGENT_BINARY
    if not agent.is_file():
        raise RuntimeError(f"Serviço do DisplayBox ausente em {agent.parent}.")
    profile = RUNTIME / "config.json"
    profile.parent.mkdir(parents=True, exist_ok=True)
    if not profile.exists():
        profile.write_text(json.dumps({
            "night": {"enabled": False},
        }), encoding="utf-8")
    log = stack.enter_context((RUNTIME / "service-output.log").open("ab"))
    process = subprocess.Popen([str(agent), "--config", str(profile), "--port", str(AGENT_PORT)], cwd=agent.parent,
                               stdout=log, stderr=log, creationflags=subprocess.CREATE_NO_WINDOW,
                               env={**os.environ, "DISPLAYBOX_DATA_DIR": str(RUNTIME)})

    ready = False

    def stop_agent():
        if not (keep_running and ready) and process.poll() is None:
            process.terminate()
            process.wait(timeout=5)

    stack.callback(stop_agent)
    for _ in range(40):
        if agent_ready():
            ready = True
            return
        if process.poll() is not None:
            break
        time.sleep(0.25)
    raise RuntimeError(f"O serviço do DisplayBox não iniciou na porta {AGENT_PORT}. Consulte {RUNTIME / 'service-output.log'}.")


def selected_page():
    try:
        return (RUNTIME / "display-page").read_text(encoding="utf-8").strip() or DEFAULT_PAGE
    except FileNotFoundError:
        return DEFAULT_PAGE


def configure_editor(page, width, height):
    def display_page(source, page_id=None):
        url = urlsplit(source["frame"].url)
        if source["frame"] != page.main_frame or f"{url.scheme}://{url.netloc}" != AGENT_URL or url.path != "/":
            raise ValueError("A seleção deve vir do editor local do DisplayBox.")
        if page_id is None:
            return selected_page()
        if not isinstance(page_id, str) or not page_id or len(page_id) > 256 or "\n" in page_id or "\r" in page_id:
            raise ValueError("ID da página inválido.")
        path = RUNTIME / "display-page"
        with NamedTemporaryFile(dir=path.parent, delete=False, mode="w", encoding="utf-8") as pending:
            pending.write(page_id)
        temporary = Path(pending.name)
        try:
            temporary.replace(path)
        finally:
            temporary.unlink(missing_ok=True)

    page.expose_binding("phoneboxUsbPage", display_page)
    options = json.dumps({
        "origin": AGENT_URL, "width": width, "height": height,
        "panelStyle": PANEL_STYLE,
    })
    script = Path(__file__).with_name("phonebox-usb-editor.js").read_text(encoding="utf-8")
    page.add_init_script(f"window.phoneboxUsbOptions = {options};\n{script}")


def show_page(page, page_id, reload_config, allow_fallback):
    return page.evaluate("""async ({id, reload, fallback}) => {
        const panel = await import('./main.js');
        if (reload) await panel.loadConfig();
        let index = panel.pages.findIndex(page => page.id === id);
        if (index < 0 && fallback && panel.pages.length) index = 0;
        if (index < 0) return null;
        if (panel.curPage !== index) panel.goPage(index, true);
        return panel.pages[index].id;
    }""", {"id": page_id, "reload": reload_config, "fallback": allow_fallback})


def launch_browser(playwright, channel, edit):
    options = {"headless": not edit, "args": ["--no-proxy-server"]}
    if channel:
        return playwright.chromium.launch(channel=channel, **options)
    # Windows includes Edge; retain Chrome as the preferred browser where it is installed.
    for candidate in ("chrome", "msedge"):
        try:
            return playwright.chromium.launch(channel=candidate, **options)
        except BrowserError as error:
            if "is not found" not in str(error):
                raise
    raise RuntimeError("Instale o Google Chrome ou o Microsoft Edge para abrir o DisplayBox.")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", help="Porta serial, por exemplo COM3. O padrão é detecção automática.")
    parser.add_argument("--orientation", choices=ORIENTATIONS, default="horizontal-invertida")
    parser.add_argument("--brightness", type=int, default=50, help="Brilho da tela de 0 a 100. Padrão: 50.")
    parser.add_argument("--recover", action="store_true", help="Ressincroniza a comunicação USB antes de exibir o painel.")
    parser.add_argument("--page", help="Abre um ID de página específico em vez da seleção do editor.")
    parser.add_argument("--browser", choices=("chrome", "msedge"))
    parser.add_argument("--managed", action="store_true", help=argparse.SUPPRESS)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--edit", action="store_true", help="Abre o editor visual da mini tela.")
    mode.add_argument("--preview", type=Path, help="Salva um PNG e encerra sem abrir a porta serial.")
    mode.add_argument("--once", action="store_true", help="Envia um quadro para a tela e encerra.")
    args = parser.parse_args()
    if not 0 <= args.brightness <= 100:
        parser.error("--brightness deve estar entre 0 e 100.")
    stop = Event()
    serial_lock = Lock()
    port = None
    screen_active = False
    powered_off = False

    def blank_screen():
        nonlocal powered_off
        with serial_lock:
            if not screen_active or not port.is_open or powered_off:
                return
            powered_off = True
            try:
                power_off_screen(port)
                print("Tela USB desligada.", flush=True)
            except OSError as error:
                print(f"DisplayBox: não foi possível desligar a tela USB. ({error})", file=sys.stderr, flush=True)

    if args.managed:
        def watch_launcher():
            try:
                os.read(sys.stdin.fileno(), 1)
            except OSError:
                pass
            finally:
                stop.set()
                # The browser can be busy or shutting down. Switch the LCD off independently.
                blank_screen()

        Thread(target=watch_launcher, daemon=True).start()
    orientation, width, height, rotate_frame = ORIENTATIONS[args.orientation]
    try:
        with ExitStack() as stack:
            ensure_agent(stack, keep_running=not (args.preview or args.once))
            playwright = stack.enter_context(sync_playwright())
            browser = launch_browser(playwright, args.browser, args.edit)
            stack.callback(browser.close)
            if args.edit:
                editor = browser.new_page(no_viewport=True, locale="pt-BR")
                configure_editor(editor, width, height)
                response = editor.goto(f"{AGENT_URL}/#pages", wait_until="domcontentloaded")
                if not response or not response.ok:
                    raise RuntimeError("O serviço não abriu o editor do DisplayBox.")
                if not editor.is_closed():
                    try:
                        editor.wait_for_event("close", timeout=0)
                    except BrowserError:
                        if not editor.is_closed() and browser.is_connected():
                            raise
                return 0
            page = browser.new_page(viewport={"width": width, "height": height}, device_scale_factor=1, locale="pt-BR")
            response = page.goto(f"{AGENT_URL}/panel/", wait_until="domcontentloaded")
            if not response or not response.ok:
                raise RuntimeError("O agente não serviu a página do painel.")
            page.add_style_tag(content=PANEL_STYLE)
            page.evaluate("async () => (await import('./main.js')).loadConfig()")
            page.locator('body[data-displaybox-online="true"]').wait_for(state="attached", timeout=15000)
            print(f"DisplayBox: {AGENT_URL}/", flush=True)

            if not args.preview:
                port_name = args.port or find_port()
                with serial_lock:
                    if stop.is_set():
                        return 0
                    try:
                        port = stack.enter_context(Serial(port_name, baudrate=115200, timeout=1,
                                                          write_timeout=5, rtscts=True))
                    except SerialException as error:
                        raise RuntimeError(f"Falha ao abrir {port_name}. Feche outra instância do painel ou o aplicativo "
                                           f"que estiver usando a mini tela e tente novamente. ({error})") from error
                    if not args.once:
                        stack.callback(blank_screen)
                    if args.recover:
                        recover_screen(port)
                    configure_screen(port, orientation, width, height, args.brightness)
                    screen_active = True

            previous = None
            requested_page = None
            displayed_page = None
            while not stop.is_set():
                target = args.page or selected_page()
                active = show_page(page, target, target != requested_page, args.page is None)
                if active is None:
                    raise RuntimeError(f"A página '{target}' precisa estar habilitada nas configurações do DisplayBox.")
                requested_page = target
                if active != displayed_page:
                    print(f"Página exibida: {active}", flush=True)
                    displayed_page = active
                png = page.screenshot(animations="disabled", timeout=5000)
                if args.preview:
                    args.preview.write_bytes(png)
                    print(f"Prévia salva em {args.preview}.", flush=True)
                    return 0
                if png != previous:
                    with serial_lock:
                        if not send_frame(port, png, width, height, rotate_frame, stop):
                            break
                    if previous is None:
                        print("Primeiro quadro enviado.", flush=True)
                        if not args.once and not args.managed:
                            print("Ctrl+C encerra o painel.", flush=True)
                    previous = png
                if args.once:
                    return 0
                stop.wait(1)
            return 0
    except KeyboardInterrupt:
        return 0
    except (OSError, BrowserError, RuntimeError, ValueError, SerialException) as error:
        print(f"DisplayBox: {error}", file=sys.stderr, flush=True)
        return 1


if __name__ == "__main__":
    sys.exit(main())
