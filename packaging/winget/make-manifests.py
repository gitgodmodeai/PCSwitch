"""Write the WinGet manifests for a release: make-manifests.py <version> <sha256 of PCSwitchAgent-<version>-win-x64.zip>

The manifests go to manifests/g/gitgodmodeai/PCSwitch/<version>/ next to this script, ready to submit to winget-pkgs.
"""
import pathlib
import re
import sys

IDENTIFIER = 'gitgodmodeai.PCSwitch'
REPO = 'https://github.com/gitgodmodeai/PCSwitch'
SCHEMA = '1.9.0'


def main(version: str, sha256: str) -> None:
    if not re.fullmatch(r'\d+\.\d+\.\d+', version):
        raise SystemExit(f'Not a release version: {version}')
    if not re.fullmatch(r'[0-9a-fA-F]{64}', sha256):
        raise SystemExit('The SHA-256 must be 64 hex digits')
    out = pathlib.Path(__file__).resolve().parent / 'manifests/g/gitgodmodeai/PCSwitch' / version
    out.mkdir(parents=True, exist_ok=True)
    header = lambda kind: f'# yaml-language-server: $schema=https://aka.ms/winget-manifest.{kind}.{SCHEMA}.schema.json\n\n'
    (out / f'{IDENTIFIER}.yaml').write_text(header('version') + f'''PackageIdentifier: {IDENTIFIER}
PackageVersion: {version}
DefaultLocale: en-US
ManifestType: version
ManifestVersion: {SCHEMA}
''', encoding='utf-8')
    (out / f'{IDENTIFIER}.installer.yaml').write_text(header('installer') + f'''PackageIdentifier: {IDENTIFIER}
PackageVersion: {version}
InstallerType: zip
NestedInstallerType: portable
NestedInstallerFiles:
- RelativeFilePath: PCSwitchAgent.exe
  PortableCommandAlias: pcswitch
Installers:
- Architecture: x64
  InstallerUrl: {REPO}/releases/download/v{version}/PCSwitchAgent-{version}-win-x64.zip
  InstallerSha256: {sha256.upper()}
ManifestType: installer
ManifestVersion: {SCHEMA}
''', encoding='utf-8')
    (out / f'{IDENTIFIER}.locale.en-US.yaml').write_text(header('defaultLocale') + f'''PackageIdentifier: {IDENTIFIER}
PackageVersion: {version}
PackageLocale: en-US
Publisher: gitgodmodeai
PublisherUrl: https://github.com/gitgodmodeai
PackageName: PCSwitch
PackageUrl: {REPO}
License: MIT
LicenseUrl: {REPO}/blob/main/LICENSE
ShortDescription: Turn an old Android phone into a desk panel for your computer.
Tags:
- android
- dashboard
- monitoring
ReleaseNotesUrl: {REPO}/releases/tag/v{version}
ManifestType: defaultLocale
ManifestVersion: {SCHEMA}
''', encoding='utf-8')
    print(f'Wrote {out}')


if __name__ == '__main__':
    if len(sys.argv) != 3:
        raise SystemExit(__doc__)
    main(sys.argv[1], sys.argv[2])
