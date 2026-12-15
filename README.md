<p align="center"><img src="https://raw.githubusercontent.com/bookbaghq/bookbag-chat-downloads/main/icon.png" width="124" alt="Bookbag Chat"></p>

# Bookbag Chat for Mac and Windows

[Download Chat](https://bookbag.ai/download) · [Desktop guide](https://bookbag.ai/docs/chat) · [Open in the browser](https://chat.bookbag.ai)

Follow conversations, check activity and find shared files. Sign in through your browser and choose your organization in the left rail.

## Choose your installer

Find the newest stable release for your platform in [GitHub Releases](https://github.com/bookbaghq/bookbag-chat-downloads/releases). Versions may differ while a platform is in review.

| Computer | Look for |
| --- | --- |
| Mac with Apple silicon | arm64.dmg |
| Mac with Intel | x64.dmg |
| Windows on most PCs | x64.exe |
| Windows on Arm | arm64.exe |

Windows builds and Mac releases through 0.1.2 are unsigned. Follow your IT policy and check the SHA-256 digest on the release before installation. Use the web app if software signing is required. On Mac open the disk image and drag Bookbag Chat to Applications. On Windows run the installer and follow the prompts.

## Download from npm

With Node.js 20 or later, run the following in the directory where you want to save the installer.

```sh
npx @tailor/bookbag-chat --download
```

The helper chooses the latest stable installer that matches the platform and processor reported by Node.js. It contacts GitHub, verifies size and SHA-256 against the release metadata, and saves the installer without opening it or replacing an existing file. The digest checks that the bytes match the release. Check the publisher signature separately.

Run `npx @tailor/bookbag-chat --url` to print the URL. Use the website to pick another architecture, for example when running Intel Node under Rosetta. Package consumers can also import `latestInstaller` and `downloadInstaller` from `@tailor/bookbag-chat`. The Chat artwork is included as `chat.svg` and `icon.png`.
