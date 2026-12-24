# Requires .NET 10 SDK, Python with pip and the Inno Setup 6 compiler.
param([string]$IsccPath, [string]$DotnetPath)

$ErrorActionPreference = 'Stop'
$root = (Resolve-Path -LiteralPath (Join-Path $PSScriptRoot '..\..')).Path
$build = (New-Item -ItemType Directory -Force (Join-Path $root 'dist\windows-build')).FullName
if (!$IsccPath) { $IsccPath = Join-Path $build 'inno\ISCC.exe' }
if (!(Test-Path -LiteralPath $IsccPath -PathType Leaf)) { throw 'Pass the location of ISCC.exe using -IsccPath.' }
if (!$DotnetPath) {
    $DotnetPath = Join-Path $build 'dotnet-sdk\dotnet.exe'
    if (!(Test-Path -LiteralPath $DotnetPath -PathType Leaf)) { $DotnetPath = 'dotnet.exe' }
}

function Get-VerifiedArchive($Name, $Url, $Sha256, $CachePath) {
    $archive = Join-Path $build $Name
    if (!(Test-Path -LiteralPath $archive) -and $CachePath -and (Test-Path -LiteralPath $CachePath)) {
        Copy-Item -LiteralPath $CachePath -Destination $archive
    }
    if (!(Test-Path -LiteralPath $archive)) {
        $download = "$archive.download"
        curl.exe -fLsS $Url -o $download
        if ($LASTEXITCODE) { throw "Download failed for $Name." }
        if ((Get-FileHash -LiteralPath $download -Algorithm SHA256).Hash -ne $Sha256) {
            throw "SHA-256 mismatch for $download."
        }
        Move-Item -LiteralPath $download -Destination $archive
    }
    if ((Get-FileHash -LiteralPath $archive -Algorithm SHA256).Hash -ne $Sha256) {
        throw "SHA-256 mismatch for $archive. Replace the file with a verified copy and retry."
    }
    $archive
}

$pythonZip = Get-VerifiedArchive 'python-3.13.16-embed-amd64.zip' `
    'https://www.python.org/ftp/python/3.13.16/python-3.13.16-embed-amd64.zip' `
    '97dae5274cc54867065e8d5a3226e48c35017ed332a0fdb0e27d5b5821961297'
$stage = Join-Path $build ('stage-' + [guid]::NewGuid().ToString('N'))
$toolsDir = (New-Item -ItemType Directory -Path (Join-Path $stage 'tools') -Force).FullName
Expand-Archive -LiteralPath $pythonZip -DestinationPath (Join-Path $stage 'python')
$env:DOTNET_CLI_HOME = (New-Item -ItemType Directory -Force (Join-Path $build 'dotnet-home')).FullName
$env:DOTNET_GENERATE_ASPNET_CERTIFICATE = 'false'
$env:NUGET_PACKAGES = (New-Item -ItemType Directory -Force (Join-Path $build 'nuget')).FullName
$agentProject = Join-Path $root 'agent\PhoneBox.Agent\PhoneBox.Agent.csproj'
$agentOutput = Join-Path $stage 'agent'
& $DotnetPath publish $agentProject -c Release -f net10.0-windows10.0.19041.0 -r win-x64 --self-contained true `
    -p:DisplayBox=true -p:PublishSingleFile=true -o $agentOutput --nologo
if ($LASTEXITCODE) { throw 'Failed to publish the DisplayBox service.' }
$deps = Join-Path $build 'deps'
if (!(Test-Path -LiteralPath (Join-Path $deps 'Pillow-13.0.0.dist-info')) -or
    !(Test-Path -LiteralPath (Join-Path $deps 'greenlet-3.5.6.dist-info')) -or
    !(Test-Path -LiteralPath (Join-Path $deps 'playwright-1.65.2.dist-info')) -or
    !(Test-Path -LiteralPath (Join-Path $deps 'pyserial-3.5.dist-info'))) {
    python -m pip install --disable-pip-version-check --python-version 3.13 --platform win_amd64 `
        --only-binary=:all: --target $deps 'playwright==1.65.2' 'pyserial==3.5' 'Pillow==13.0.0' 'greenlet==3.5.6'
    if ($LASTEXITCODE) { throw 'Failed to stage Python libraries.' }
}
$stagedDeps = (New-Item -ItemType Directory -Path (Join-Path $stage 'deps')).FullName
Get-ChildItem -LiteralPath $deps | Where-Object Name -ne 'bin' | ForEach-Object {
    Copy-Item -LiteralPath $_.FullName -Destination $stagedDeps -Recurse
}
Copy-Item -LiteralPath (Join-Path $root 'tools\phonebox-usb.py'), (Join-Path $root 'tools\phonebox-usb-editor.js') -Destination $toolsDir
Copy-Item -LiteralPath (Join-Path $root 'LICENSE') -Destination (Join-Path $stage 'LICENSE.txt')
Copy-Item -LiteralPath (Join-Path $root 'LICENSE-DISPLAYBOX') -Destination (Join-Path $stage 'LICENSE-DISPLAYBOX.txt')
Copy-Item -LiteralPath (Join-Path $root 'THIRD_PARTY_NOTICES.md') -Destination (Join-Path $stage 'THIRD_PARTY_NOTICES.md')
Copy-Item -LiteralPath (Join-Path $root 'licenses\pyserial-3.5.LICENSE') -Destination (Join-Path $stage 'LICENSE-PYSERIAL.txt')

$csc = Join-Path $env:WINDIR 'Microsoft.NET\Framework64\v4.0.30319\csc.exe'
$launcher = Join-Path $stage 'DisplayBox.exe'
$icon = Join-Path $PSScriptRoot 'displaybox.ico'
& $csc /nologo /target:winexe /platform:x64 /codepage:65001 /reference:System.Windows.Forms.dll /reference:System.Drawing.dll "/out:$launcher" "/win32icon:$icon" (Join-Path $PSScriptRoot 'Launcher.cs')
if ($LASTEXITCODE) { throw 'Failed to build the Windows launcher.' }

& (Join-Path $stage 'python\python.exe') -B -X utf8 (Join-Path $toolsDir 'phonebox-usb.py') --help
if ($LASTEXITCODE) { throw 'The bundled launcher failed its startup check.' }

& $IsccPath /Q "/DStageDir=$stage" (Join-Path $PSScriptRoot 'DisplayBox.iss')
if ($LASTEXITCODE) { throw 'Failed to build the installer.' }
[IO.File]::WriteAllText((Join-Path $build 'displaybox-agent-location.txt'), $agentOutput)
