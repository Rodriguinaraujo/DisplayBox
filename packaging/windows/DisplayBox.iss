#define AppVersion "1.5.0"

[Setup]
AppId={{1C5F9885-EA10-4CB3-B0C5-94EB534D4DFF}
AppName=DisplayBox
AppVersion={#AppVersion}
AppPublisher=DisplayBox
DefaultDirName={localappdata}\Programs\DisplayBox
DefaultGroupName=DisplayBox
PrivilegesRequired=lowest
ArchitecturesAllowed=x64os
ArchitecturesInstallIn64BitMode=x64os
MinVersion=10.0.19041
OutputDir=..\..\dist\installer
OutputBaseFilename=DisplayBox-Setup-{#AppVersion}-x64
SetupIconFile=displaybox.ico
WizardSmallImageFile=displaybox-wizard.png
UninstallDisplayIcon={app}\DisplayBox.exe
WizardStyle=modern
Compression=lzma2
SolidCompression=yes
DisableProgramGroupPage=yes
CloseApplications=yes
RestartApplications=no

[Languages]
Name: "brazilianportuguese"; MessagesFile: "compiler:Languages\BrazilianPortuguese.isl"

[Tasks]
Name: "desktopicon"; Description: "{cm:CreateDesktopIcon}"; Flags: unchecked
Name: "migrateprofile"; Description: "{cm:MigrateProfile}"; Check: LegacyProfileAvailable

[CustomMessages]
brazilianportuguese.MigrateProfile=Importar o painel e os widgets do PhoneBox USB

[Files]
Source: "{#StageDir}\*"; DestDir: "{app}"; Excludes: "*.pdb,__pycache__"; Flags: ignoreversion recursesubdirs

[Icons]
Name: "{group}\DisplayBox"; Filename: "{app}\DisplayBox.exe"; WorkingDir: "{app}"
Name: "{group}\Personalizar DisplayBox"; Filename: "{app}\DisplayBox.exe"; Parameters: "--edit"; WorkingDir: "{app}"
Name: "{autodesktop}\DisplayBox"; Filename: "{app}\DisplayBox.exe"; WorkingDir: "{app}"; Tasks: desktopicon

[Run]
Filename: "{app}\DisplayBox.exe"; Description: "{cm:LaunchProgram,DisplayBox}"; Flags: nowait postinstall skipifsilent unchecked

[Code]
function LegacyProfileDir: String;
begin
  Result := ExpandConstant('{localappdata}\PhoneBox USB');
  if not FileExists(Result + '\config.json') then
    Result := ExpandConstant('{src}\..\usb-display');
end;

function LegacyProfileAvailable: Boolean;
begin
  Result := FileExists(LegacyProfileDir() + '\config.json') and
    not FileExists(ExpandConstant('{localappdata}\DisplayBox\config.json'));
end;

procedure CopyLegacyProfile(const LegacyDir: String);
var
  DataDir: String;
begin
  DataDir := ExpandConstant('{localappdata}\DisplayBox');
  if FileExists(DataDir + '\config.json') or not FileExists(LegacyDir + '\config.json') then
    exit;
  if ForceDirectories(DataDir) then begin
    if CopyFile(LegacyDir + '\config.json', DataDir + '\config.json', True) then
      if FileExists(LegacyDir + '\display-page') then
        CopyFile(LegacyDir + '\display-page', DataDir + '\display-page', True);
  end;
end;

procedure CurStepChanged(CurStep: TSetupStep);
begin
  if (CurStep = ssPostInstall) and WizardIsTaskSelected('migrateprofile') then
    CopyLegacyProfile(LegacyProfileDir());
end;

procedure CurUninstallStepChanged(CurUninstallStep: TUninstallStep);
var
  Command: String;
begin
  if (CurUninstallStep = usUninstall) and
    RegQueryStringValue(HKCU, 'Software\Microsoft\Windows\CurrentVersion\Run', 'DisplayBox', Command) and
    (CompareText(Command, '"' + ExpandConstant('{app}\DisplayBox.exe') + '" --tray') = 0) then
    RegDeleteValue(HKCU, 'Software\Microsoft\Windows\CurrentVersion\Run', 'DisplayBox');
end;
