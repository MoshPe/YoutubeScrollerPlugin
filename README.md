# YouTube Shorts Auto-Scroll

Watch YouTube Shorts hands-free in desktop Chrome. When a Short finishes, the extension scrolls to the next available video instead of replaying the same one. You can still pause, seek, or scroll manually.

**[Download the latest release](https://github.com/MoshPe/YoutubeScrollerPlugin/releases/latest)** · [Privacy](PRIVACY.md) · [MIT license](LICENSE) · [Report a problem](https://github.com/MoshPe/YoutubeScrollerPlugin/issues/new)

## Install in Chrome

1. Open the latest release and download the file starting with `shorts-auto-scroll-` and ending in `.zip` under **Assets**.
2. Extract it into a folder you plan to keep. Chrome loads the extension from that folder.
3. Enter `chrome://extensions` in the address bar and enable **Developer mode**.
4. Click **Load unpacked** and select the extracted folder containing `manifest.json`.
5. Reload any open YouTube tabs, then open [YouTube Shorts](https://www.youtube.com/shorts/) and let a video finish.

Auto-scroll starts automatically in each Shorts tab. Regular YouTube watch pages keep their usual playback behavior.

## Troubleshooting

| Problem | What to check |
| --- | --- |
| Chrome cannot find the manifest | Extract the ZIP first and select the folder directly containing `manifest.json`. |
| A Short keeps repeating | Check that the extension is enabled, has access to www.youtube.com, and the player has a next video. Reload the tab. |
| The extension stopped after moving files | Load the unpacked extension again from its new folder. |

If the issue persists, include your Chrome version, operating system, YouTube interface language, and steps to reproduce it in a [GitHub issue](https://github.com/MoshPe/YoutubeScrollerPlugin/issues/new). Leave out personal details.

## Update or remove

Updates are manual. Extract the latest release over the files in the same folder, click the extension's reload icon in `chrome://extensions`, and refresh YouTube. To stop auto-scroll, disable or remove the extension and reload YouTube.

## How it works

A Manifest V3 content script watches the active Shorts player for the end of playback or a loop back to the beginning. It uses YouTube's next-video control when available. No build tools, external libraries, or account for the extension are required.

The script runs on www.youtube.com because YouTube can open Shorts without reloading the page. Playback checks run locally. See the [privacy policy](PRIVACY.md) for details.

## License

[MIT](LICENSE) © 2026 MoshPe. This independent project is unaffiliated with YouTube or Google.
