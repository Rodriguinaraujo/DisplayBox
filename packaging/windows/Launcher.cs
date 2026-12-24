using System;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Runtime.InteropServices;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading;
using System.Windows.Forms;
using Microsoft.Win32;

[assembly: System.Reflection.AssemblyTitle("DisplayBox")]
[assembly: System.Reflection.AssemblyProduct("DisplayBox")]
[assembly: System.Reflection.AssemblyVersion("1.5.0.0")]

internal static class Launcher
{
    [DllImport("kernel32.dll")]
    private static extern bool SetProcessShutdownParameters(uint level, uint flags);

    private static string Quote(string value)
    {
        // Escape backslashes preceding a quote or the end of a quoted Windows argument.
        return "\"" + Regex.Replace(value, @"(\\*)(""|$)", match =>
        {
            string slashes = match.Groups[1].Value;
            return slashes + slashes + (match.Groups[2].Value.Length > 0 ? "\\\"" : "");
        }) + "\"";
    }

    [STAThread]
    private static int Main(string[] args)
    {
        string root = AppDomain.CurrentDomain.BaseDirectory;
        bool startInTray = Array.IndexOf(args, "--tray") >= 0;
        args = Array.FindAll(args, arg => arg != "--tray");
        bool panel = !Array.Exists(args, arg => arg == "--edit" || arg == "--once" || arg == "--preview" || arg == "--help" || arg == "-h");
        var start = new ProcessStartInfo
        {
            FileName = Path.Combine(root, "python", "python.exe"),
            Arguments = "-B -X utf8 " + Quote(Path.Combine(root, "tools", "phonebox-usb.py")) + " "
                + string.Join(" ", Array.ConvertAll(args, Quote)) + (panel ? " --managed" : ""),
            WorkingDirectory = root,
            UseShellExecute = false,
            CreateNoWindow = true,
            RedirectStandardOutput = true,
            RedirectStandardError = true,
            StandardOutputEncoding = Encoding.UTF8,
            StandardErrorEncoding = Encoding.UTF8,
            RedirectStandardInput = panel
        };

        Application.EnableVisualStyles();
        Application.SetCompatibleTextRenderingDefault(false);
        try
        {
            if (panel)
            {
                bool first;
                using (var activate = new EventWaitHandle(false, EventResetMode.AutoReset, @"Local\DisplayBox.Panel", out first))
                {
                    if (!first)
                    {
                        if (!startInTray) activate.Set();
                        return 0;
                    }
                    // Receive the shutdown notice before the worker and browser are terminated.
                    SetProcessShutdownParameters(0x300, 0);
                    using (var window = new PanelWindow(start, startInTray, activate)) Application.Run(window);
                }
                return 0;
            }
            using (Process app = Process.Start(start))
            {
                var output = app.StandardOutput.ReadToEndAsync();
                var errors = app.StandardError.ReadToEndAsync();
                app.WaitForExit();
                if (app.ExitCode != 0 && Array.IndexOf(args, "--edit") >= 0)
                    MessageBox.Show(errors.Result, "DisplayBox", MessageBoxButtons.OK, MessageBoxIcon.Error);
                Console.Write(output.Result);
                Console.Error.Write(errors.Result);
                return app.ExitCode;
            }
        }
        catch (Exception error)
        {
            MessageBox.Show(error.Message, "DisplayBox", MessageBoxButtons.OK, MessageBoxIcon.Error);
            return 1;
        }
    }
}

internal sealed class PanelWindow : Form
{
    private const int EndSessionMessage = 0x0016;
    private const string StartupKey = @"Software\Microsoft\Windows\CurrentVersion\Run";
    private readonly bool startInTray;
    private readonly EventWaitHandle activate;
    private readonly ManualResetEventSlim screenReleased = new ManualResetEventSlim();
    private readonly Process panel;
    private readonly TextBox log;
    private readonly NotifyIcon tray;
    private readonly Icon appIcon;
    private bool stopping;
    private bool running;
    private RegisteredWaitHandle activationWait;

    internal PanelWindow(ProcessStartInfo start, bool startInTray, EventWaitHandle activate)
    {
        this.startInTray = startInTray;
        this.activate = activate;
        Text = "DisplayBox";
        appIcon = Icon.ExtractAssociatedIcon(Application.ExecutablePath);
        Icon = appIcon;
        StartPosition = FormStartPosition.CenterScreen;
        ClientSize = new Size(600, 272);
        MinimumSize = new Size(420, 210);
        if (startInTray)
        {
            ShowInTaskbar = false;
            Opacity = 0;
        }

        var instructions = new Label
        {
            Text = "Minimize para manter o painel rodando na bandeja.",
            Dock = DockStyle.Top,
            Padding = new Padding(12, 10, 12, 0),
            Height = 34
        };
        log = new TextBox
        {
            Dock = DockStyle.Fill,
            Multiline = true,
            ReadOnly = true,
            ScrollBars = ScrollBars.Vertical,
            Font = new Font(FontFamily.GenericMonospace, 10),
            BackColor = SystemColors.Window
        };
        Controls.Add(log);
        Controls.Add(instructions);

        var menu = new ContextMenuStrip();
        menu.Items.Add("Abrir janela", null, (sender, args) => RestoreWindow());
        menu.Items.Add("Personalizar", null, (sender, args) => OpenEditor());
        var startup = new ToolStripMenuItem("Iniciar com o Windows na bandeja");
        menu.Items.Add(startup);
        menu.Opening += (sender, args) =>
        {
            using (var key = Registry.CurrentUser.OpenSubKey(StartupKey))
                startup.Checked = key != null && String.Equals(key.GetValue("DisplayBox") as string, StartupCommand, StringComparison.OrdinalIgnoreCase);
        };
        startup.Click += (sender, args) => ToggleStartup(startup);
        menu.Items.Add(new ToolStripSeparator());
        menu.Items.Add("Sair", null, (sender, args) => Close());
        tray = new NotifyIcon { Text = "DisplayBox", Icon = appIcon, ContextMenuStrip = menu };
        tray.DoubleClick += (sender, args) => RestoreWindow();

        panel = new Process { StartInfo = start, EnableRaisingEvents = true };
        panel.OutputDataReceived += LogReceived;
        panel.ErrorDataReceived += LogReceived;
        panel.Exited += (sender, args) =>
        {
            panel.WaitForExit();
            screenReleased.Set();
            int exitCode = panel.ExitCode;
            PostToWindow(() =>
            {
                running = false;
                if (stopping || exitCode == 0) Close();
                else
                {
                    log.AppendText("O painel foi encerrado." + Environment.NewLine);
                    RestoreWindow();
                }
            });
        };
    }

    protected override void OnShown(EventArgs args)
    {
        base.OnShown(args);
        tray.Visible = true;
        if (startInTray) Hide();
        activationWait = ThreadPool.RegisterWaitForSingleObject(activate, (state, timedOut) => PostToWindow(RestoreWindow), null, Timeout.Infinite, false);
        try
        {
            panel.Start();
            running = true;
            panel.BeginOutputReadLine();
            panel.BeginErrorReadLine();
        }
        catch (Exception error)
        {
            log.AppendText("Não foi possível iniciar o painel. " + error.Message + Environment.NewLine);
            RestoreWindow();
        }
    }

    protected override void OnResize(EventArgs args)
    {
        base.OnResize(args);
        if (WindowState == FormWindowState.Minimized) Hide();
    }

    internal void RestoreWindow()
    {
        WindowState = FormWindowState.Normal;
        ShowInTaskbar = true;
        Opacity = 1;
        Show();
        Activate();
    }

    private static string StartupCommand
    {
        get { return "\"" + Application.ExecutablePath + "\" --tray"; }
    }

    private void ToggleStartup(ToolStripMenuItem item)
    {
        try
        {
            using (var key = Registry.CurrentUser.CreateSubKey(StartupKey))
            {
                if (item.Checked) key.DeleteValue("DisplayBox", false);
                else key.SetValue("DisplayBox", StartupCommand, RegistryValueKind.String);
            }
            item.Checked = !item.Checked;
        }
        catch (Exception error)
        {
            MessageBox.Show("Não foi possível alterar a inicialização. " + error.Message, "DisplayBox", MessageBoxButtons.OK, MessageBoxIcon.Error);
        }
    }

    private void OpenEditor()
    {
        try
        {
            using (Process.Start(Application.ExecutablePath, "--edit")) { }
        }
        catch (Exception error)
        {
            MessageBox.Show(error.Message, "DisplayBox", MessageBoxButtons.OK, MessageBoxIcon.Error);
        }
    }

    protected override void OnFormClosing(FormClosingEventArgs args)
    {
        base.OnFormClosing(args);
        if (!running || args.CloseReason == CloseReason.WindowsShutDown) return;
        args.Cancel = args.CloseReason == CloseReason.UserClosing;
        RequestStop();
    }

    protected override void WndProc(ref Message message)
    {
        if (message.Msg == EndSessionMessage && message.WParam != IntPtr.Zero && running)
        {
            RequestStop();
            screenReleased.Wait(3500);
        }
        base.WndProc(ref message);
    }

    private void RequestStop()
    {
        if (stopping) return;
        stopping = true;
        log.AppendText("Encerrando o painel…" + Environment.NewLine);
        try { panel.StandardInput.Close(); }
        catch (IOException) { }
    }

    private void LogReceived(object sender, DataReceivedEventArgs args)
    {
        if (args.Data == "Tela USB desligada.") screenReleased.Set();
        if (args.Data != null) PostToWindow(() => log.AppendText(args.Data + Environment.NewLine));
    }

    private void PostToWindow(Action action)
    {
        if (!IsHandleCreated || IsDisposed) return;
        try { BeginInvoke(action); }
        catch (InvalidOperationException) { }
    }

    protected override void Dispose(bool disposing)
    {
        if (disposing && !IsDisposed)
        {
            if (activationWait != null) activationWait.Unregister(null);
            tray.Visible = false;
            tray.ContextMenuStrip.Dispose();
            tray.Dispose();
            panel.Dispose();
            appIcon.Dispose();
        }
        base.Dispose(disposing);
    }
}
