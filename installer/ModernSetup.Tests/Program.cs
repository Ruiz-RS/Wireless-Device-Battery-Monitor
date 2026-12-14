using System.IO;
using System.IO.Compression;
using System.Text;
using BatteryHub.Installer;

int passed = 0;

void Assert(bool condition, string name)
{
    if (!condition)
    {
        Console.Error.WriteLine($"FAIL: {name}");
        Environment.Exit(1);
    }
    passed++;
}

// 1. Validación de rutas de instalación
Assert(!InstallerLogic.IsValidInstallDir(null), "Null dir rejected");
Assert(!InstallerLogic.IsValidInstallDir(""), "Empty dir rejected");
Assert(!InstallerLogic.IsValidInstallDir(@"C:\"), "Drive root rejected");
Assert(InstallerLogic.IsValidInstallDir(InstallerLogic.DefaultInstallDir()), "Default install dir accepted");

// 2. Parseo de argumentos CLI
var opts = InstallerLogic.ParseArgs(["--uninstall", "--silent", "--no-desktop", "--no-autostart", @"--dir=C:\Apps\BatteryHub"]);
Assert(opts.Uninstall, "CLI --uninstall parsed");
Assert(opts.Silent, "CLI --silent parsed");
Assert(!opts.CreateDesktopShortcut, "CLI --no-desktop parsed");
Assert(!opts.StartWithWindows, "CLI --no-autostart parsed");
Assert(opts.InstallDir.EndsWith(@"Apps\BatteryHub", StringComparison.OrdinalIgnoreCase), "CLI --dir parsed");

// 3. Protección contra Zip Slip
string tempRoot = Path.Combine(Path.GetTempPath(), "bh_zip_test_" + Guid.NewGuid().ToString("N"));
try
{
    bool threw = false;
    try
    {
        InstallerLogic.ResolveSafeZipEntryPath(tempRoot, @"..\..\Windows\System32\evil.dll");
    }
    catch (InvalidDataException)
    {
        threw = true;
    }
    Assert(threw, "Zip Slip traversal rejected");

    // 4. Extracción segura de ZIP válido + SHA-256
    using var ms = new MemoryStream();
    using (var zip = new ZipArchive(ms, ZipArchiveMode.Create, leaveOpen: true))
    {
        var entry = zip.CreateEntry("BatteryHub.exe");
        using var w = new StreamWriter(entry.Open(), Encoding.UTF8);
        w.Write("dummy-binary-payload");
    }
    ms.Position = 0;
    string sha = InstallerLogic.ComputeSha256Hex(ms);
    Assert(InstallerLogic.IsValidSha256Hex(sha), "SHA-256 hex valid");

    ms.Position = 0;
    InstallerLogic.ExtractZipSafely(ms, tempRoot);
    Assert(File.Exists(Path.Combine(tempRoot, "BatteryHub.exe")), "Valid ZIP extracted");
}
finally
{
    if (Directory.Exists(tempRoot)) Directory.Delete(tempRoot, recursive: true);
}

Console.WriteLine($"ALL {passed} INSTALLER LOGIC TESTS PASSED!");
