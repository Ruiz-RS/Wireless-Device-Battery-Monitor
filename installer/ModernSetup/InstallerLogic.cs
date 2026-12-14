using System.IO;
using System.IO.Compression;
using System.Security.Cryptography;
using System.Text.RegularExpressions;

namespace BatteryHub.Installer;

public sealed record InstallerOptions(
    bool Uninstall,
    bool Silent,
    string InstallDir,
    bool CreateDesktopShortcut,
    bool StartWithWindows);

public static class InstallerLogic
{
    public const string AppName = "BatteryHub";
    public const string ExeName = "BatteryHub.exe";
    public const string InstallerCopyName = "BatteryHub-Desinstalar.exe";
    public const string UninstallRegPath = @"Software\Microsoft\Windows\CurrentVersion\Uninstall\BatteryHub";
    public const string RunRegPath = @"Software\Microsoft\Windows\CurrentVersion\Run";

    public static string DefaultInstallDir()
    {
        string localAppData = Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData);
        return Path.Combine(localAppData, "Programs", AppName);
    }

    public static InstallerOptions ParseArgs(string[] args)
    {
        bool uninstall = false;
        bool silent = false;
        string dir = DefaultInstallDir();
        bool desktop = true;
        bool autostart = true;

        foreach (string raw in args)
        {
            if (string.Equals(raw, "--uninstall", StringComparison.OrdinalIgnoreCase))
            {
                uninstall = true;
            }
            else if (string.Equals(raw, "--silent", StringComparison.OrdinalIgnoreCase) ||
                     string.Equals(raw, "/S", StringComparison.OrdinalIgnoreCase))
            {
                silent = true;
            }
            else if (raw.StartsWith("--dir=", StringComparison.OrdinalIgnoreCase))
            {
                string candidate = raw["--dir=".Length..].Trim().Trim('"');
                if (IsValidInstallDir(candidate))
                {
                    dir = Path.GetFullPath(candidate);
                }
            }
            else if (string.Equals(raw, "--no-desktop", StringComparison.OrdinalIgnoreCase))
            {
                desktop = false;
            }
            else if (string.Equals(raw, "--no-autostart", StringComparison.OrdinalIgnoreCase))
            {
                autostart = false;
            }
        }

        return new InstallerOptions(uninstall, silent, dir, desktop, autostart);
    }

    public static bool IsValidInstallDir(string? path)
    {
        if (string.IsNullOrWhiteSpace(path))
        {
            return false;
        }

        try
        {
            string full = Path.GetFullPath(path.Trim());
            if (!Path.IsPathRooted(full))
            {
                return false;
            }

            string? root = Path.GetPathRoot(full);
            if (string.IsNullOrEmpty(root) || string.Equals(full.TrimEnd('\\'), root.TrimEnd('\\'), StringComparison.OrdinalIgnoreCase))
            {
                return false; // Nunca permitir instalar directamente en C:\
            }

            char[] invalid = Path.GetInvalidPathChars();
            return full.IndexOfAny(invalid) < 0;
        }
        catch
        {
            return false;
        }
    }

    public static string ResolveSafeZipEntryPath(string destinationRoot, string entryFullName)
    {
        if (string.IsNullOrWhiteSpace(entryFullName))
        {
            throw new InvalidDataException("Entrada ZIP vacía.");
        }

        string normalizedRoot = Path.GetFullPath(destinationRoot);
        if (!normalizedRoot.EndsWith(Path.DirectorySeparatorChar))
        {
            normalizedRoot += Path.DirectorySeparatorChar;
        }

        string combined = Path.GetFullPath(Path.Combine(normalizedRoot, entryFullName));
        if (!combined.StartsWith(normalizedRoot, StringComparison.OrdinalIgnoreCase))
        {
            throw new InvalidDataException($"Ruta insegura detectada en el paquete: {entryFullName}");
        }

        return combined;
    }

    public static void ExtractZipSafely(Stream zipStream, string destinationRoot, IProgress<double>? progress = null)
    {
        Directory.CreateDirectory(destinationRoot);
        using var archive = new ZipArchive(zipStream, ZipArchiveMode.Read, leaveOpen: true);
        int total = Math.Max(1, archive.Entries.Count);
        int current = 0;

        foreach (ZipArchiveEntry entry in archive.Entries)
        {
            current++;
            string targetPath = ResolveSafeZipEntryPath(destinationRoot, entry.FullName);

            if (string.IsNullOrEmpty(entry.Name))
            {
                Directory.CreateDirectory(targetPath);
            }
            else
            {
                string? parent = Path.GetDirectoryName(targetPath);
                if (!string.IsNullOrEmpty(parent))
                {
                    Directory.CreateDirectory(parent);
                }

                entry.ExtractToFile(targetPath, overwrite: true);
            }

            progress?.Report((double)current / total);
        }
    }

    public static string ComputeSha256Hex(Stream stream)
    {
        byte[] hash = SHA256.HashData(stream);
        return Convert.ToHexString(hash).ToLowerInvariant();
    }

    public static bool IsValidSha256Hex(string? hex) =>
        !string.IsNullOrWhiteSpace(hex) && Regex.IsMatch(hex.Trim(), "^[0-9a-fA-F]{64}$");
}
