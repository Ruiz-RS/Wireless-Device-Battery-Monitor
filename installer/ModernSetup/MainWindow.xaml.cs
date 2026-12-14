using System.Diagnostics;
using System.IO;
using System.Net.Http;
using System.Reflection;
using System.Text.Json;
using System.Windows;
using System.Windows.Input;
using Microsoft.Win32;

namespace BatteryHub.Installer;

public partial class MainWindow : Window
{
    private readonly InstallerOptions _options;
    private int _step;
    private bool _isBusy;
    private bool _isUninstallMode;
    private string _installedDir = "";

    public MainWindow()
    {
        InitializeComponent();
        _options = InstallerLogic.ParseArgs(Environment.GetCommandLineArgs().Skip(1).ToArray());
        InstallDirBox.Text = _options.InstallDir;
        CheckAutostart.IsChecked = _options.StartWithWindows;
        CheckDesktop.IsChecked = _options.CreateDesktopShortcut;

        if (_options.Uninstall)
        {
            EnterUninstallMode();
        }
        else if (_options.Silent)
        {
            Loaded += async (_, _) => await RunInstallAsync();
        }
    }

    private void EnterUninstallMode()
    {
        _isUninstallMode = true;
        BadgeText.Text = "DESINSTALADOR";
        ProgressHeading.Text = "Desinstalando BatteryHub...";
        ProgressSubtext.Text = "Eliminando accesos directos, entradas de registro y archivos...";
        SetStep(2);
        Loaded += async (_, _) => await RunUninstallAsync();
    }

    private void TitleBar_MouseLeftButtonDown(object sender, MouseButtonEventArgs e)
    {
        if (e.ChangedButton == MouseButton.Left)
        {
            DragMove();
        }
    }

    private void Minimize_Click(object sender, RoutedEventArgs e) => WindowState = WindowState.Minimized;

    private void Close_Click(object sender, RoutedEventArgs e)
    {
        if (_isBusy) return;
        Close();
    }

    private void BrowseDir_Click(object sender, RoutedEventArgs e)
    {
        var dialog = new OpenFolderDialog
        {
            Title = "Selecciona la carpeta de instalación de BatteryHub",
            InitialDirectory = Directory.Exists(InstallDirBox.Text) ? InstallDirBox.Text : InstallerLogic.DefaultInstallDir()
        };
        if (dialog.ShowDialog() == true)
        {
            InstallDirBox.Text = Path.Combine(dialog.FolderName, InstallerLogic.AppName);
        }
    }

    private void Back_Click(object sender, RoutedEventArgs e)
    {
        if (_isBusy || _step <= 0) return;
        SetStep(_step - 1);
    }

    private async void Next_Click(object sender, RoutedEventArgs e)
    {
        if (_isBusy) return;

        if (_step == 0)
        {
            SetStep(1);
        }
        else if (_step == 1)
        {
            if (!InstallerLogic.IsValidInstallDir(InstallDirBox.Text))
            {
                MessageBox.Show("Selecciona una carpeta de instalación válida (no puede ser la raíz de la unidad).",
                    "Ruta no válida", MessageBoxButton.OK, MessageBoxImage.Warning);
                return;
            }
            await RunInstallAsync();
        }
        else if (_step == 3)
        {
            if (!_isUninstallMode && CheckLaunchAfter.IsChecked == true)
            {
                string exe = Path.Combine(_installedDir, InstallerLogic.ExeName);
                if (File.Exists(exe))
                {
                    Process.Start(new ProcessStartInfo(exe) { UseShellExecute = true });
                }
            }
            Close();
        }
    }

    private void SetStep(int step)
    {
        _step = step;
        StepWelcome.Visibility = step == 0 ? Visibility.Visible : Visibility.Collapsed;
        StepOptions.Visibility = step == 1 ? Visibility.Visible : Visibility.Collapsed;
        StepProgress.Visibility = step == 2 ? Visibility.Visible : Visibility.Collapsed;
        StepDone.Visibility = step == 3 ? Visibility.Visible : Visibility.Collapsed;

        BackBtn.Visibility = step == 1 ? Visibility.Visible : Visibility.Collapsed;
        NextBtn.Visibility = step == 2 ? Visibility.Collapsed : Visibility.Visible;
        NextBtn.Content = step switch
        {
            0 => "Continuar",
            1 => "Instalar ahora",
            3 => "Finalizar",
            _ => "Continuar"
        };

        FooterHint.Text = step switch
        {
            0 => "Paso 1 de 3 · Instalación segura por usuario",
            1 => "Paso 2 de 3 · Configuración de destino",
            2 => _isUninstallMode ? "Desinstalando..." : "Paso 3 de 3 · Instalando archivos",
            3 => "Proceso completado",
            _ => ""
        };
    }

    private void AppendLog(string line)
    {
        Dispatcher.Invoke(() =>
        {
            LogText.Text += $"[{DateTime.Now:HH:mm:ss}] {line}\n";
        });
    }

    private void SetProgress(double ratio)
    {
        double clamped = Math.Clamp(ratio, 0.0, 1.0);
        Dispatcher.Invoke(() =>
        {
            ProgressFill.Width = 704.0 * clamped;
        });
    }

    private async Task RunInstallAsync()
    {
        _isBusy = true;
        CloseBtn.IsEnabled = false;
        SetStep(2);
        LogText.Text = "";
        _installedDir = Path.GetFullPath(InstallDirBox.Text.Trim());

        try
        {
            SetProgress(0.08);
            AppendLog($"Destino: {_installedDir}");
            StopRunningInstance(_installedDir);

            Directory.CreateDirectory(_installedDir);
            SetProgress(0.20);

            await InstallPayloadAsync(_installedDir);
            SetProgress(0.75);

            string exePath = Path.Combine(_installedDir, InstallerLogic.ExeName);
            if (!File.Exists(exePath))
            {
                throw new FileNotFoundException("No se encontró BatteryHub.exe tras extraer el paquete.", exePath);
            }

            CreateShortcuts(exePath, CheckDesktop.IsChecked == true);
            SetProgress(0.88);

            RegisterUninstallAndAutostart(_installedDir, exePath, CheckAutostart.IsChecked == true);
            SetProgress(1.0);
            AppendLog("Instalación completada correctamente.");

            DoneTitle.Text = "BatteryHub se instaló correctamente";
            DoneSubtitle.Text = $"Instalado en {_installedDir}. Ya puedes ver tus dispositivos inalámbricos en la barra de tareas.";
            CheckLaunchAfter.Visibility = Visibility.Visible;
            SetStep(3);
            if (_options.Silent) Close();
        }
        catch (Exception ex)
        {
            AppendLog($"ERROR: {ex.Message}");
            MessageBox.Show($"No se pudo completar la instalación:\n{ex.Message}", "Error de instalación",
                MessageBoxButton.OK, MessageBoxImage.Error);
            SetStep(1);
        }
        finally
        {
            _isBusy = false;
            CloseBtn.IsEnabled = true;
        }
    }

    private async Task InstallPayloadAsync(string destDir)
    {
        // 1. Buscar payload.zip junto al instalador o BatteryHub.exe compilado localmente
        string selfDir = AppContext.BaseDirectory;
        string localZip = Path.Combine(selfDir, "payload.zip");
        if (File.Exists(localZip))
        {
            AppendLog("Extrayendo paquete local (payload.zip)...");
            using FileStream fs = File.OpenRead(localZip);
            InstallerLogic.ExtractZipSafely(fs, destDir, new Progress<double>(p => SetProgress(0.2 + p * 0.5)));
            return;
        }

        string localExe = Path.Combine(selfDir, InstallerLogic.ExeName);
        if (File.Exists(localExe))
        {
            AppendLog("Copiando binario local BatteryHub.exe...");
            File.Copy(localExe, Path.Combine(destDir, InstallerLogic.ExeName), overwrite: true);
            string hsc = Path.Combine(selfDir, "headsetcontrol.exe");
            if (File.Exists(hsc))
            {
                File.Copy(hsc, Path.Combine(destDir, "headsetcontrol.exe"), overwrite: true);
            }
            return;
        }

        // 2. Descargar la última versión oficial por HTTPS desde GitHub Releases
        AppendLog("Conectando con GitHub Releases (HTTPS) para descargar la última versión...");
        using var http = new HttpClient { Timeout = TimeSpan.FromSeconds(45) };
        http.DefaultRequestHeaders.UserAgent.ParseAdd("BatteryHub-Installer/1.0");

        string? zipUrl = await ResolveReleaseZipUrlAsync(http, "Ruiz-RS/Wireless-Device-Battery-Monitor")
                      ?? await ResolveReleaseZipUrlAsync(http, "krisgfx9/Wireless-Device-Battery-Monitor");

        if (string.IsNullOrEmpty(zipUrl))
        {
            throw new InvalidOperationException("No se encontró ningún paquete ZIP en las releases de GitHub.");
        }

        AppendLog($"Descargando: {zipUrl}");
        using Stream netStream = await http.GetStreamAsync(zipUrl);
        using var ms = new MemoryStream();
        await netStream.CopyToAsync(ms);
        ms.Position = 0;

        AppendLog("Verificando y extrayendo archivos de forma segura...");
        InstallerLogic.ExtractZipSafely(ms, destDir, new Progress<double>(p => SetProgress(0.35 + p * 0.35)));
    }

    private static async Task<string?> ResolveReleaseZipUrlAsync(HttpClient http, string repo)
    {
        try
        {
            string api = $"https://api.github.com/repos/{repo}/releases/latest";
            using HttpResponseMessage resp = await http.GetAsync(api);
            if (!resp.IsSuccessStatusCode) return null;

            string json = await resp.Content.ReadAsStringAsync();
            using JsonDocument doc = JsonDocument.Parse(json);
            if (!doc.RootElement.TryGetProperty("assets", out JsonElement assets)) return null;

            foreach (JsonElement asset in assets.EnumerateArray())
            {
                string? name = asset.GetProperty("name").GetString();
                string? url = asset.GetProperty("browser_download_url").GetString();
                if (!string.IsNullOrEmpty(name) && !string.IsNullOrEmpty(url) &&
                    name.EndsWith("-portable.zip", StringComparison.OrdinalIgnoreCase) &&
                    url.StartsWith("https://", StringComparison.OrdinalIgnoreCase))
                {
                    return url;
                }
            }
        }
        catch
        {
            return null;
        }
        return null;
    }

    private void StopRunningInstance(string dir)
    {
        string exe = Path.Combine(dir, InstallerLogic.ExeName);
        if (File.Exists(exe))
        {
            AppendLog("Cerrando instancia previa de BatteryHub...");
            try
            {
                using var p = Process.Start(new ProcessStartInfo(exe, "--quit")
                {
                    CreateNoWindow = true,
                    UseShellExecute = false
                });
                p?.WaitForExit(4000);
            }
            catch { /* Ignorar si no estaba en ejecución */ }
        }
    }

    private void CreateShortcuts(string exePath, bool desktop)
    {
        string startMenu = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.Programs), "BatteryHub.lnk");
        CreateLnk(startMenu, exePath, "Monitor de batería inalámbrica BatteryHub");
        AppendLog("Acceso directo creado en el Menú Inicio.");

        if (desktop)
        {
            string desktopLnk = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.DesktopDirectory), "BatteryHub.lnk");
            CreateLnk(desktopLnk, exePath, "Monitor de batería inalámbrica BatteryHub");
            AppendLog("Acceso directo creado en el Escritorio.");
        }
    }

    private static void CreateLnk(string shortcutPath, string targetPath, string description)
    {
        Type? shellType = Type.GetTypeFromProgID("WScript.Shell");
        if (shellType is null) return;
        dynamic shell = Activator.CreateInstance(shellType)!;
        dynamic shortcut = shell.CreateShortcut(shortcutPath);
        shortcut.TargetPath = targetPath;
        shortcut.WorkingDirectory = Path.GetDirectoryName(targetPath);
        shortcut.Description = description;
        shortcut.Save();
    }

    private void RegisterUninstallAndAutostart(string dir, string exePath, bool autostart)
    {
        string? currentSelf = Environment.ProcessPath;
        string uninstallerPath = Path.Combine(dir, InstallerLogic.InstallerCopyName);
        if (!string.IsNullOrEmpty(currentSelf) && File.Exists(currentSelf) &&
            !string.Equals(Path.GetFullPath(currentSelf), Path.GetFullPath(uninstallerPath), StringComparison.OrdinalIgnoreCase))
        {
            File.Copy(currentSelf, uninstallerPath, overwrite: true);
        }

        using RegistryKey? uninstall = Registry.CurrentUser.CreateSubKey(InstallerLogic.UninstallRegPath);
        uninstall?.SetValue("DisplayName", "BatteryHub (Edición Español)");
        uninstall?.SetValue("DisplayVersion", Assembly.GetExecutingAssembly().GetName().Version?.ToString(3) ?? "1.0.0");
        uninstall?.SetValue("Publisher", "Ruiz-RS / BatteryHub Contributors");
        uninstall?.SetValue("DisplayIcon", exePath);
        uninstall?.SetValue("InstallLocation", dir);
        uninstall?.SetValue("UninstallString", $"\"{uninstallerPath}\" --uninstall");
        uninstall?.SetValue("NoModify", 1, RegistryValueKind.DWord);
        uninstall?.SetValue("NoRepair", 1, RegistryValueKind.DWord);

        using RegistryKey? run = Registry.CurrentUser.CreateSubKey(InstallerLogic.RunRegPath);
        if (autostart)
        {
            run?.SetValue(InstallerLogic.AppName, $"\"{exePath}\"");
            AppendLog("Inicio automático con Windows activado.");
        }
        else
        {
            run?.DeleteValue(InstallerLogic.AppName, throwOnMissingValue: false);
        }
    }

    private async Task RunUninstallAsync()
    {
        _isBusy = true;
        CloseBtn.IsEnabled = false;
        LogText.Text = "";

        await Task.Run(() =>
        {
            string? dir = Registry.CurrentUser.OpenSubKey(InstallerLogic.UninstallRegPath)?.GetValue("InstallLocation") as string;
            if (string.IsNullOrEmpty(dir)) dir = InstallerLogic.DefaultInstallDir();

            SetProgress(0.2);
            StopRunningInstance(dir);

            SetProgress(0.5);
            Registry.CurrentUser.OpenSubKey(InstallerLogic.RunRegPath, writable: true)?.DeleteValue(InstallerLogic.AppName, false);
            Registry.CurrentUser.DeleteSubKeyTree(InstallerLogic.UninstallRegPath, throwOnMissingSubKey: false);
            AppendLog("Entradas de registro eliminadas.");

            string startLnk = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.Programs), "BatteryHub.lnk");
            string deskLnk = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.DesktopDirectory), "BatteryHub.lnk");
            if (File.Exists(startLnk)) File.Delete(startLnk);
            if (File.Exists(deskLnk)) File.Delete(deskLnk);
            AppendLog("Accesos directos eliminados.");

            SetProgress(0.85);
            if (Directory.Exists(dir))
            {
                foreach (string file in Directory.GetFiles(dir))
                {
                    if (!file.EndsWith(InstallerLogic.InstallerCopyName, StringComparison.OrdinalIgnoreCase))
                    {
                        try { File.Delete(file); } catch { }
                    }
                }
            }
            SetProgress(1.0);
            AppendLog("Desinstalación completada.");
        });

        DoneTitle.Text = "BatteryHub se desinstaló correctamente";
        DoneSubtitle.Text = "Todos los accesos directos y registros del sistema se han eliminado.";
        CheckLaunchAfter.Visibility = Visibility.Collapsed;
        SetStep(3);
        _isBusy = false;
        CloseBtn.IsEnabled = true;
    }
}
