; PCSwitch for Windows: a per-user installer (no administrator needed) built by tools/make-windows-installer.ps1.
;
; It installs into %LOCALAPPDATA%\PCSwitch\app, the folder the agent's own updater and scripts\install.ps1 use
; (AppPaths.InstallDir), so a copy installed here updates itself from the GitHub release like any other install. The folder
; is fixed on purpose (no folder page): the updater only replaces an agent that runs from it.
; Settings (%APPDATA%\PCSwitch) and the log are kept when PCSwitch is uninstalled, as scripts\uninstall.ps1 does without -Purge.
;
; Needs Inno Setup 6.3 or later (ArchitecturesAllowed=x64compatible). Defines passed with /D:
;   AppVersion     the release version, e.g. 0.9.28
;   SourceExe      the published PCSwitchAgent.exe (signed, when the release signs it)
;   SourceNotices  THIRD-PARTY-NOTICES.txt
;   SourceSqlite   e_sqlite3.dll, Microsoft.Data.Sqlite's native library (loose next to the agent on Windows)
;   OutDir         where PCSwitch-<version>-win-x64-setup.exe is written

#ifndef AppVersion
  #error Pass /DAppVersion=x.y.z
#endif
#ifndef SourceExe
  #error Pass /DSourceExe=path\to\PCSwitchAgent.exe
#endif
#ifndef SourceNotices
  #error Pass /DSourceNotices=path\to\THIRD-PARTY-NOTICES.txt
#endif
#ifndef SourceSqlite
  #error Pass /DSourceSqlite=path\to\e_sqlite3.dll
#endif
#ifndef OutDir
  #define OutDir "."
#endif

[Setup]
; never change: it is how a later installer recognises (and upgrades) this one
AppId={{F4854D0A-0000-4AB6-A333-D4E0280DCB74}
AppName=PCSwitch
AppVersion={#AppVersion}
AppVerName=PCSwitch {#AppVersion}
AppPublisher=PCSwitch
AppPublisherURL=https://github.com/gitgodmodeai/PCSwitch
AppSupportURL=https://github.com/gitgodmodeai/PCSwitch/issues
AppUpdatesURL=https://github.com/gitgodmodeai/PCSwitch/releases
DefaultDirName={localappdata}\PCSwitch\app
DisableDirPage=yes
DisableProgramGroupPage=yes
PrivilegesRequired=lowest
ArchitecturesAllowed=x64compatible
ArchitecturesInstallIn64BitMode=x64compatible
OutputDir={#OutDir}
OutputBaseFilename=PCSwitch-{#AppVersion}-win-x64-setup
SetupIconFile=..\..\agent\PCSwitch.Agent\pcswitch.ico
UninstallDisplayIcon={app}\PCSwitchAgent.exe
UninstallDisplayName=PCSwitch
Compression=lzma2
SolidCompression=yes
WizardStyle=modern
; the agent is stopped by hand (see [Code]); the Restart Manager would ask the user to close it
; Setup restores the last install's tasks over /TASKS, so a task could never be unticked from the command line
UsePreviousTasks=no
CloseApplications=no
RestartApplications=no

[Tasks]
Name: "autostart"; Description: "Start PCSwitch with Windows"; Flags: unchecked

[Files]
Source: "{#SourceExe}"; DestDir: "{app}"; Flags: ignoreversion
Source: "{#SourceNotices}"; DestDir: "{app}"; Flags: ignoreversion
; SQLite's native library, which the agent loads from its own folder (Microsoft.Data.Sqlite). It stays loose next to the
; executable on Windows; see the note in PCSwitch.Agent.csproj.
Source: "{#SourceSqlite}"; DestDir: "{app}"; Flags: ignoreversion

[Icons]
; the same shortcuts scripts\install.ps1 and the tray menu make, so they recognise each other
Name: "{userprograms}\PCSwitch"; Filename: "{app}\PCSwitchAgent.exe"; WorkingDir: "{app}"; Comment: "PCSwitch agent"
Name: "{userstartup}\PCSwitch"; Filename: "{app}\PCSwitchAgent.exe"; WorkingDir: "{app}"; Comment: "PCSwitch agent"; Tasks: autostart

[Run]
Filename: "{app}\PCSwitchAgent.exe"; WorkingDir: "{app}"; Description: "Start PCSwitch now"; Flags: nowait postinstall skipifsilent

[UninstallDelete]
; the whole app folder is ours: what the updater leaves behind (*.old, downloads) goes too
Type: filesandordirs; Name: "{app}"
; also the Start-with-Windows shortcut the tray menu may have added after install
Type: files; Name: "{userstartup}\PCSwitch.lnk"

[Code]
procedure StopAgent;
var
  Code: Integer;
begin
  { a running agent holds PCSwitchAgent.exe; 128 means it was not running, which is fine }
  Exec(ExpandConstant('{sys}\taskkill.exe'), '/F /IM PCSwitchAgent.exe', '', SW_HIDE, ewWaitUntilTerminated, Code);
end;

function PrepareToInstall(var NeedsRestart: Boolean): String;
begin
  // /DIR could point the app folder anywhere, and uninstalling deletes it: only the folder the agent updates itself in is accepted
  if CompareText(ExpandConstant('{app}'), ExpandConstant('{localappdata}\PCSwitch\app')) <> 0 then
  begin
    Result := 'PCSwitch installs only into ' + ExpandConstant('{localappdata}\PCSwitch\app') + ' (the folder it updates itself in).';
    Exit;
  end;
  StopAgent;
  Result := '';
end;

var
  AutostartPreselected: Boolean;

procedure CurPageChanged(CurPageID: Integer);
begin
  { a Start-with-Windows shortcut that is already there (made by the installer or by the tray menu) keeps its box ticked, once.
    Not in a silent run: Setup passes the tasks page there too, and this would undo an explicit /TASKS=!autostart }
  if (CurPageID = wpSelectTasks) and not AutostartPreselected and not WizardSilent then
  begin
    AutostartPreselected := True;
    if FileExists(ExpandConstant('{userstartup}\PCSwitch.lnk')) then WizardSelectTasks('autostart');
  end;
end;

function KeepAutostart: Boolean;
begin
  // A silent install with neither /TASKS nor /MERGETASKS says nothing about it, so a shortcut that is already there stays.
  // Otherwise the box in the wizard (ticked from the start when the shortcut exists, see CurPageChanged) or the switch decides.
  if WizardSilent and (ExpandConstant('{param:TASKS|}') = '') and (ExpandConstant('{param:MERGETASKS|}') = '') then Result := True
  else Result := WizardIsTaskSelected('autostart');
end;

procedure CurStepChanged(CurStep: TSetupStep);
begin
  // installing with "Start PCSwitch with Windows" unticked leaves no Startup shortcut, so unticking it on an upgrade turns it off
  if CurStep = ssInstall then
  begin
    Log('autostart kept: ' + IntToStr(Ord(KeepAutostart)) + ', task selected: ' + IntToStr(Ord(WizardIsTaskSelected('autostart'))));
    if not KeepAutostart then DeleteFile(ExpandConstant('{userstartup}\PCSwitch.lnk'));
  end;
end;

procedure CurUninstallStepChanged(CurUninstallStep: TUninstallStep);
begin
  if CurUninstallStep = usUninstall then StopAgent;
end;
