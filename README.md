# DisplayBox

![DisplayBox](docs/displaybox/icon.png)

[Português do Brasil](README.pt-BR.md) · [Original PhoneBox documentation](README.phonebox.md)

**A PC monitoring dashboard for 3.5-inch USB displays.**

DisplayBox is an independent Windows adaptation of [PhoneBox](https://github.com/ersinkoc/phonebox). It repurposes the original widget dashboard and visual editor for a USB-connected computer display, without requiring an Android phone.

## Features
- Customizable pages and widgets for CPU, GPU, memory, disk and network metrics.
- Visual layout editor and Brazilian Portuguese interface.
- Windows tray mode and optional launch at sign-in.
- Portrait and landscape orientation, adjustable brightness and USB screen shutdown.

## Requirements
- Windows 10 (build 19041 or newer) or Windows 11, x64.
- Turing 3.5-inch USB display, Rev. A, 480 × 320 (320 × 480 in portrait). Automatic detection targets USB VID:PID 1A86:5722 and supported device identifiers. Other models and revisions are not confirmed compatible.
- Microsoft Edge or Google Chrome; compatible USB serial driver if needed.

CPU temperature readings may require a separate sensor provider such as LibreHardwareMonitor. Available sensors vary by computer.

## Installation
When a release is available, download the Windows x64 installer from [Releases](https://github.com/Rodriguinaraujo/DisplayBox/releases) and verify the published SHA-256 checksum. Version 1.5.0 is not Authenticode-signed; do not disable Windows security protections.

1. Connect the supported USB display to your PC.
2. Install DisplayBox and open it from the Start menu.
3. Use the tray menu (**Personalizar**) to configure your dashboard. Enable **Iniciar com o Windows na bandeja** if desired.

Settings are stored in the local DisplayBox profile. Optional upstream integrations may access external services if configured.

## Build from source
Install .NET 10 SDK, Python with pip and Inno Setup 6. Run the Windows-specific build script from the repository root:

    powershell -NoProfile -File .\packaging\windows\Build-Installer.ps1 -IsccPath "C:\Program Files (x86)\Inno Setup 6\ISCC.exe"

Adjust the ISCC.exe path to your installation. The script generates the installer in dist/installer. The original PhoneBox source, documentation and archived release workflows remain for reference; those workflows and Android installers are not DisplayBox release tools.

## Credits and license
DisplayBox is maintained by **Rodrigo Araújo Rodrigues**, as an independent adaptation of **PhoneBox**, created by **Ersin Koç** and contributors.

- Original project: https://github.com/ersinkoc/phonebox
- Upstream base: PhoneBox 0.13.0, commit 529c682617c9178c324d6c5b6087dc813123adc9.
- Original copyright and MIT license are preserved in [LICENSE](LICENSE). DisplayBox: [MIT](LICENSE-DISPLAYBOX).
- Upstream Git history is retained. Third-party components retain their own licenses; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Thank you to the PhoneBox contributors for making this adaptation possible. DisplayBox is not an official PhoneBox release and no affiliation or endorsement is implied.
