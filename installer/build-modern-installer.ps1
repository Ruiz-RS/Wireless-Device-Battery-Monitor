# Empaqueta el instalador moderno WPF (BatteryHub-Instalador.exe) en dist\
param(
    [switch]$SelfContained = $false
)

$ErrorActionPreference = "Stop"
$root = Split-Path $PSScriptRoot -Parent
$proj = Join-Path $PSScriptRoot "ModernSetup\BatteryHub.Installer.csproj"
$dist = Join-Path $root "dist"
$publishDir = Join-Path $root "build\modern-setup"

New-Item -ItemType Directory -Force $dist | Out-Null
Remove-Item $publishDir -Recurse -Force -ErrorAction SilentlyContinue

$scArg = if ($SelfContained) { "true" } else { "false" }

Write-Host "Compilando instalador moderno WPF (SelfContained=$scArg)..."
dotnet publish $proj `
    -c Release `
    -r win-x64 `
    --self-contained $scArg `
    -p:PublishSingleFile=true `
    -p:IncludeNativeLibrariesForSelfExtract=true `
    -o $publishDir

if ($LASTEXITCODE -ne 0) { throw "Error al compilar el instalador moderno." }

$exeOut = Join-Path $dist "BatteryHub-Instalador.exe"
Copy-Item (Join-Path $publishDir "BatteryHub-Instalador.exe") $exeOut -Force

# Si BatteryHub.exe existe localmente, empaquetar payload.zip junto al instalador
$appExe = Join-Path $root "BatteryHub.exe"
if (Test-Path $appExe) {
    $stage = Join-Path $root "build\modern-payload"
    Remove-Item $stage -Recurse -Force -ErrorAction SilentlyContinue
    New-Item -ItemType Directory -Force $stage | Out-Null
    Copy-Item $appExe $stage
    $hsc = Join-Path $root "third_party\headsetcontrol\headsetcontrol.exe"
    if (Test-Path $hsc) { Copy-Item $hsc $stage }
    Copy-Item (Join-Path $root "LICENSE") (Join-Path $stage "LICENSE.txt")
    Compress-Archive -Path "$stage\*" -DestinationPath (Join-Path $dist "payload.zip") -Force
}

$hash = (Get-FileHash $exeOut -Algorithm SHA256).Hash.ToLower()
Write-Host "Listo: $exeOut (SHA-256: $hash)"
