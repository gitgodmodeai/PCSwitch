<p align="center"><img src="agent/PCSwitch.Agent/pcswitch.ico" width="72" alt="PCSwitch icon"></p>

<h1 align="center">PCSwitch</h1>

<p align="center">
  <b>English</b> ·
  <a href="docs/README.tr.md">Türkçe</a> ·
  <a href="docs/README.de.md">Deutsch</a> ·
  <a href="docs/README.fr.md">Français</a> ·
  <a href="docs/README.es.md">Español</a> ·
  <a href="docs/README.it.md">Italiano</a> ·
  <a href="docs/README.pt.md">Português</a> ·
  <a href="docs/README.pt-BR.md">Português (Brasil)</a> ·
  <a href="docs/README.ro.md">Română</a> ·
  <a href="docs/README.nl.md">Nederlands</a> ·
  <a href="docs/README.pl.md">Polski</a> ·
  <a href="docs/README.ru.md">Русский</a> ·
  <a href="docs/README.el.md">Ελληνικά</a> ·
  <a href="docs/README.vi.md">Tiếng Việt</a> ·
  <a href="docs/README.zh.md">中文 (简体)</a> ·
  <a href="docs/README.ja.md">日本語</a> ·
  <a href="docs/README.ko.md">한국어</a> ·
  <a href="docs/README.id.md">Bahasa Indonesia</a> ·
  <a href="docs/README.th.md">ไทย</a> ·
  <a href="docs/README.uk.md">Українська</a> ·
  <a href="docs/README.hi.md">हिन्दी</a> ·
  <a href="docs/README.cs.md">Čeština</a> ·
  <a href="docs/README.ar.md">العربية</a> ·
  <a href="docs/README.fa.md">فارسی</a> ·
  <a href="docs/README.zh-Hant.md">中文（繁體）</a>
</p>

<p align="center"><b>Turn an old Android phone into a desk panel for your computer.</b><br>
PC stats, AI coding sessions, music and touch controls over USB or Wi-Fi.<br>
Windows, Linux and macOS. No root, PCSwitch account or cloud service required.</p>

<p align="center">
  <a href="https://gitgodmodeai.github.io/pcswitch/"><b>Try the live demo</b></a> ·
  <a href="https://github.com/gitgodmodeai/PCSwitch/releases/latest"><b>Download</b></a> ·
  <a href="#quick-start"><b>Quick start</b></a>
</p>

<p align="center">
  <a href="https://github.com/gitgodmodeai/PCSwitch/actions/workflows/build.yml"><img src="https://github.com/gitgodmodeai/PCSwitch/actions/workflows/build.yml/badge.svg" alt="Build status"></a>
  <a href="https://github.com/gitgodmodeai/PCSwitch/releases/latest"><img src="https://img.shields.io/github/v/release/gitgodmodeai/PCSwitch?label=release" alt="Latest release"></a>
  <img src="https://img.shields.io/badge/Windows%20%C2%B7%20Linux%20%C2%B7%20macOS-.NET%2010-512bd4" alt="Windows, Linux, macOS; .NET 10">
  <img src="https://img.shields.io/badge/Android-5%2B-3ddc84" alt="Android 5+">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT license"></a>
</p>

<p align="center">
  <img src="docs/images/panel-home.png" width="49%" alt="Home page: clock, weather, music player and CPU, GPU, RAM and network gauges">
  <img src="docs/images/panel-sessions.png" width="49%" alt="AI coding sessions and GitHub review requests and pull requests">
</p>


PCSwitch pairs a full-screen **Android app** with a small **desktop agent**. Build your panel in a browser-based
visual editor: **165 widgets**, **34 templates**, multiple pages and a live preview. Connect several phones with
their own layouts, or switch one phone between paired computers.

## What you can do

| Use it for | What appears on the phone |
|---|---|
| **PC monitoring** | CPU, GPU, RAM, disks, network and ping; charts, GPU details and process controls |
| **AI coding** | Claude, Codex, Grok, Antigravity and Mistral Vibe quotas, reset times and burn-rate forecasts; local Claude Code, Codex, OpenCode and Cursor sessions (native and inside WSL), plus Grok, Antigravity, Pi, Gentle Shell, WorkBuddy, Vibe, Cline and Hermes sessions; GitHub reviews and CI status; a local LLM router (llama-swap) |
| **Touch controls** | App and URL shortcuts, key combinations and macros; application audio, microphone, media, OBS and system controls through [Control Deck](docs/CONTROL-DECK.md) |
| **Everyday use** | Now Playing, internet radio, clocks, weather, calendars, Slack mentions, prayer times, notes, checklists, pomodoro and timers |
| **Automation** | Webhook values and notifications, MQTT, Home Assistant controls and dashboards, and rules that react to activity on the computer |

No Android phone at hand? Turn on the **browser panel** and open the panel in Safari on an iPhone or iPad, an old
tablet or any computer's browser over Wi-Fi or Tailscale, then add it to the home screen
([Browser panel](docs/GUIDE.md#browser-panel-any-phone-tablet-or-computer)).

Tap an AI session for its model, timing and token details. Opt in to Codex, Claude Code, OpenCode, Cursor, Pi, Gentle
Shell or WorkBuddy permission prompts to answer **Allow**, **Deny** (and **Always allow** for OpenCode) from the phone,
answer Claude Code's and OpenCode's questions, or reply to Claude Code when a turn ends. Optional
[CodexBar integration](docs/GUIDE.md#widgets) adds quota providers and a cost overview.


## What PCSwitch adds

PCSwitch is a fork of [PhoneBox](https://github.com/ersinkoc/phonebox) by Ersin KOÇ (MIT license), with these additions and changes:

- **New name and logo.** The tray, settings page, phone app and Start Menu entry say PCSwitch. The data folders
  (`%APPDATA%\PCSwitch`, `%LOCALAPPDATA%\PCSwitch`) and the program file `PCSwitchAgent.exe` keep their old names.
- **Send to Claude Code from the phone.** A message you send from the phone is typed into the open, idle Claude Code
  window on the computer, so it shows up there live. If no window is open, it falls back to `claude -p --resume`.
- **Send to VS Code Copilot Chat from the phone.** Turn on **General → VS Code Copilot sessions → Send messages from the phone**
  and install the sender once: copy `tools\vscode-send` to `%USERPROFILE%\.vscode\extensions\local.pcswitch-send-0.1.0`,
  then reload the VS Code window. A message from the phone goes into the chat box and is submitted there. It goes to the
  chat that is open in VS Code, so keep that session in view. Only an idle session accepts a message.
- **Now playing: YouTube search.** Tap the magnifier on the Now Playing widget to search YouTube and play a result.
  Search needs a YouTube Data API v3 key:
  1. In the Google Cloud Console, create a project, enable **YouTube Data API v3** and create an API key.
  2. In the PCSwitch settings (`http://127.0.0.1:8765`), open **General → YouTube search (Now playing)**, paste the key
     and click **Save**. The key is stored in `config.json`, is never shown again, and is left out of
     `GET /api/settings`.
- **Play in the open YouTube tab (optional, Chrome or Edge).** Without the helper, a played video opens in a new tab.
  With the helper, the video plays in the YouTube tab you already have open, and other YouTube tabs are paused, so
  two videos never play at once.
  1. In the settings, open **General → YouTube search → Play in the open YouTube tab** and click **New key**.
  2. Open `chrome://extensions` (or `edge://extensions`), turn on **Developer mode**, click **Load unpacked** and
     choose the `tools\youtube-helper` folder in this repository.
  3. Open the extension's options, paste the key and save. The settings page then shows the helper as connected.
  The helper only talks to `127.0.0.1` and to YouTube. It keeps no other data.
- **Default settings for new installs.** `agent/PCSwitch.Agent/config.default.json` holds PCSwitch's default
  settings. Secrets (pairing tokens, API keys) and location are left empty and are created or entered on first run.
- **Wi-Fi access to search and play.** The YouTube search and play routes are allowed over USB and Wi-Fi, like the
  media controls.

To rebuild after changing the code, run the agent publish command
`dotnet publish agent/PCSwitch.Agent -c Release -f net10.0-windows10.0.19041.0 -r win-x64 --self-contained true -p:PublishSingleFile=true`,
and rebuild the phone app with `android\gradlew.bat assembleDebug`.

## Quick start

You need an **Android 5+ phone** (Android 6 or later recommended) and a supported computer. USB uses a data cable and USB debugging; Wi-Fi pairing
works without either. Release agents include .NET, so you do not need to install the runtime.

### 1. Install the desktop agent

**Windows 10/11 x64 or Windows 11 ARM64** — paste into a normal PowerShell window:

```powershell
irm https://raw.githubusercontent.com/gitgodmodeai/PCSwitch/main/setup.ps1 | iex
```

**Linux or macOS** — run as your own user:

```sh
curl -fsSL https://raw.githubusercontent.com/gitgodmodeai/PCSwitch/main/setup.sh | bash
```

Setup downloads the latest release, checks its SHA-256 checksum, offers missing dependencies and start-at-login,
and opens the settings at <http://127.0.0.1:8765>. It can also install the Android app over USB.
Run setup again to update or repair the installation while keeping settings and pairings.


Read the scripts before running them: [Windows](setup.ps1) · [Linux/macOS](setup.sh).
The [installation guide](docs/SETUP.md) covers options, dependencies, install paths, troubleshooting and uninstalling.

### 2. Connect the phone

| USB | Wi-Fi only |
|---|---|
| Enable **Developer options → USB debugging**, connect a data cable and accept the phone's authorization prompt. Let setup install the app, or use **Install the phone app** under **Settings → General → Phone connection** (shown when the phone doesn't have it). | Install the APK from the [latest release](https://github.com/gitgodmodeai/PCSwitch/releases/latest). Wi-Fi is off by default: open the settings page (tray icon, or `http://127.0.0.1:8765`), turn on **General → Wi-Fi & Tailscale → Let the phone connect without the USB cable**, click **Save**, then **Restart to apply** at the top. Choose **Pair a phone over Wi-Fi**, scan the pairing QR code and confirm the matching check code. |
| Wakes and opens the panel on connection; supports app updates over adb. | No adb or developer options needed; tap the update notice on the panel to update the app over Wi-Fi. |

The phone app is not in any app store; it comes only from this repository's releases. It runs on Android 5.0 and
newer. An experimental iOS companion (SwiftUI, built from source with Xcode) is documented in
[ios/PCSwitch](ios/PCSwitch/README.md); it has no releases and does not implement the Android-only panel features.

For automatic USB/Wi-Fi fallback, enable Wi-Fi and connect the phone over USB once.
[Connection details and Tailscale setup →](docs/SETUP.md#wi-fi--tailscale)

### 3. Make it yours

Open <http://127.0.0.1:8765> (or double-click the Windows tray icon). Under **Pages**, choose a template, drag and
resize widgets, then **Save**. Use **Live preview** to see unsaved edits with live data.
Swipe, tap the page dots or use the phone's volume keys to move between pages.

<details>
<summary><b>Other installation methods</b></summary>

- **Manual download:** unzip the agent for your system from the [release page](https://github.com/gitgodmodeai/PCSwitch/releases/latest)
  and run it. Install the APK on the phone. Checksums and build provenance accompany the release assets.
- **Scoop (Windows):**

  ```powershell
  scoop bucket add pcswitch https://github.com/gitgodmodeai/PCSwitch
  scoop install main/adb pcswitch/pcswitch
  ```

- **From source:** see the [installation guide](docs/SETUP.md#other-ways-to-install) and [development guide](docs/DEVELOPMENT.md).
- **winget:** manifests are prepared in [packaging/winget](packaging/winget); see the installation guide for details.

</details>

## Pages & templates

Start with Home, System, AI quotas, Sessions, Music, Planner, Automation or a Control Deck template, then adapt the
12 × 6 grid to your phone. Portrait and landscape layouts are supported. Smart Stack puts up to 12 widgets in one slot.
Change fonts, size, spacing, corners and surfaces globally or for one page or widget with the [appearance guide](docs/APPEARANCE.md).

## Platform support

| | Windows | Linux | macOS |
|---|---|---|---|
| Release builds | x64 / ARM64 (Windows 11) | x64 / ARM64, glibc | Apple silicon / Intel |
| CPU, RAM, disks, network, processes | ✓ | ✓ | ✓ |
| GPU data | Windows counters; NVIDIA via `nvidia-smi`; extra sensors via [LibreHardwareMonitor](docs/SETUP.md#librehardwaremonitor-on-windows) | NVIDIA / AMD; Intel clock | Apple silicon, when exposed by macOS; discrete AMD GPUs and eGPUs in Intel Macs |
| Media | System media sessions | `playerctl` | `nowplaying-cli`; Spotify / Music fallback |
| Volume | Native | `wpctl` / `pactl` | System output; availability varies by device |
| Agent interface | Tray icon + browser settings | Browser settings | Menu bar icon (PCSwitch.app) + browser settings |

Widgets depend on the host's hardware, installed tools and permissions. Advanced Control Deck features have
[their own platform requirements](docs/CONTROL-DECK.md). Windows on ARM requires Windows 11.
Musl Linux (such as Alpine) has no release build. See the [full compatibility table](docs/SETUP.md#what-works-where).

## Documentation

| Guide | Contents |
|---|---|
| [Installation and connections](docs/SETUP.md) | Setup options, warnings, manual and source installs, USB, Wi-Fi, Tailscale, updates, uninstall and troubleshooting |
| [User guide](docs/GUIDE.md) | Template gallery, widgets, AI integrations, editor, Claude Code prompts, webhooks and automation rules |
| [Appearance](docs/APPEARANCE.md) | Fonts, surfaces, presets, inheritance and live preview |
| [Control Deck](docs/CONTROL-DECK.md) | Audio, media, OBS, shortcuts, tasks, protocols, dependencies and platform limits |
| [Discord widget](docs/DISCORD.md) | Creating the Discord application, connecting it, controls and troubleshooting |
| [Slack widget](docs/SLACK.md) | Connecting Slack, what the widget shows and what stays private |
| [Home Assistant dashboard](docs/HOME-ASSISTANT.md) | Showing a Home Assistant dashboard on the panel, sign-in and addresses |
| [MQTT](docs/MQTT.md) | The broker connection, subscriptions, actions and the MQTT widget |
| [Klipper printers](docs/KLIPPER.md) | Snapmaker U1 and other Klipper printers with Moonraker, and the Klipper printer widget |
| [Bambu Lab printers](docs/BAMBU.md) | Connecting Bambu Lab printers on your network and the Bambu Lab printer widget |
| [OctoPrint printers](docs/OCTOPRINT.md) | OctoPi and other OctoPrint servers, and the OctoPrint printer widget |
| [Website status](docs/WEBSITES.md) | Checking your websites from the computer, the Website status widget and the "a website is down" rule |
| [Jellyfin](docs/JELLYFIN.md) | Connecting a Jellyfin server and the Jellyfin widget: now playing, continue watching and latest additions |
| [Steam widgets](docs/STEAM.md) | Steam friends and friend activity, and the Steam Web API key |
| [GitHub Copilot CLI](docs/COPILOT-CLI.md) | A Copilot CLI session's state on the panel, through its hooks and the webhook API |
| [QNAP NAS](docs/QNAP.md) | Running the agent in Container Station |
| [Development](docs/DEVELOPMENT.md) | Architecture, local demo, builds, tests, widget sources and isolated agent runs |
| [Contributing](CONTRIBUTING.md) | Contribution scope, review expectations, privacy and required checks |
| [Changelog](CHANGELOG.md) | Release history and unreleased changes |
| [Release checklist](docs/RELEASING.md) | Maintainer build, signing and publication workflow |

The [UMIDIGI BISON extras](extras/umidigi-bison) contain the reversible, no-root tune-up used on the original development phone.

## Security & privacy

The desktop settings server listens on `127.0.0.1:8765`, or on the port saved under **System → Local port**. USB
reaches the agent through `adb reverse` on a loopback port of its own, over TLS pinned like Wi-Fi, with a key the
phone app makes and the agent reads over adb.
Optional Wi-Fi uses HTTPS on port 8766 with a pinned certificate and a paired key. Settings and pairing endpoints
stay local. The optional browser panel serves the panel there to browsers you pair with a one-time code, each with a
revocable key of its own in a secure cookie. The phone requests configured actions by ID; commands and integration credentials stay on the computer.

PCSwitch has no telemetry, analytics or accounts of its own. Optional widgets and integrations contact external
services for weather, quotas, GitHub and other data, and the agent checks GitHub for updates.
Supported public feeds can fall back through the agent over USB when the phone has no internet.
The [privacy policy](PRIVACY.md) lists outbound connections and how to disable them.
Read the [security details](docs/GUIDE.md#security--privacy). To report a vulnerability, follow [SECURITY.md](SECURITY.md).

## Development

The agent uses **.NET 10**; the Android app uses **Kotlin and a WebView** with plain JavaScript widgets. The
optional iOS app is SwiftUI + `WKWebView` and reuses the Android panel assets; see
[ios/PCSwitch/README.md](ios/PCSwitch/README.md).
For Android builds, install **JDK 17** and **Android SDK Platform 35** (the SDK the app is built with; the app itself
runs on Android 5.0, API 21, and later).
Preview the panel and editor from source with Python 3, using simulated data:

```sh
python tools/demo-server.py
```

Open <http://127.0.0.1:8790/panel/> or <http://127.0.0.1:8790/settings/>.
See [development commands](docs/DEVELOPMENT.md#development) for running the agent, building the APK and testing changes.
Contributions are welcome; start with [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE)
