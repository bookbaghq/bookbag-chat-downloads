<p align="center"><img src="icon.png" width="128" alt="Bookbag Chat"></p>

<h1 align="center">Bookbag Chat for Mac and Windows</h1>

<p align="center">Your Bookbag team chat in its own window: chat, activity, calendar, files and apps, with badges and notifications.</p>

## Download

**[Get the latest version](https://github.com/bookbaghq/bookbag-chat-downloads/releases/latest)**: pick your file under **Assets**.

| Your computer | File |
| --- | --- |
| Mac with Apple silicon (M1, M2, M3, M4…) | `Bookbag-Chat-<version>-arm64.dmg` |
| Mac with Intel | `Bookbag-Chat-<version>-x64.dmg` |
| Windows (most PCs) | `Bookbag-Chat-Setup-<version>-x64.exe` |
| Windows on Arm (Surface Pro X, Snapdragon laptops) | `Bookbag-Chat-Setup-<version>-arm64.exe` |

Not sure which? On a Mac: Apple menu › **About This Mac**: "Chip Apple M…" is Apple silicon, "Processor Intel…" is Intel. On Windows: **Settings › System › About** › "System type": "x64-based" takes the x64 file, "ARM-based" the arm64 one.

## Install on a Mac

1. Open the `.dmg` and drag **Bookbag Chat** into **Applications**.
2. Open Bookbag Chat from Applications.
3. The first time, macOS says it can't check the app, because this early version is not signed by Apple yet. Click **Done**, then open **System Settings › Privacy & Security**, scroll down and click **Open Anyway** next to Bookbag Chat. (On macOS 14 or older: right-click the app › **Open** › **Open**.) You only do this once.
4. Click **Sign in with your browser**, sign in to Bookbag, and allow the browser to open Bookbag Chat.

## Install on Windows

1. Run `Bookbag-Chat-Setup-<version>-x64.exe` (or the arm64 one).
2. Windows SmartScreen may say "Windows protected your PC", because this early version is not signed yet. Click **More info**, then **Run anyway**. You only do this once.
3. The installer needs no administrator rights. It installs for you only, adds Start menu and desktop shortcuts, and can start Bookbag Chat when it finishes.
4. Click **Sign in with your browser**, sign in to Bookbag, and allow the browser to open Bookbag Chat.

To remove it: **Settings › Apps › Installed apps › Bookbag Chat › Uninstall**.

You need a Bookbag account and an organization to chat in. Ask whoever invited you for an invite.

## Good to know

- The app is a window onto [chat.bookbag.ai](https://chat.bookbag.ai); your messages live there, not in the app.
- Updates are not automatic yet. Download a new version here when one is announced.
- The Windows version is new: tell us if something looks wrong.
- Check a download against `SHA256SUMS.txt` on the release: on a Mac `shasum -a 256 <file>`, on Windows `certutil -hashfile <file> SHA256`.
