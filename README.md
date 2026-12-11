# YouTube Shorts Auto-Scroll

Automatically move to the next available YouTube Short when the current video ends. Pause, seek, and scroll manually whenever you like. Regular YouTube videos keep their usual playback behavior.

## Install in desktop Chrome

1. [Open the latest release](https://github.com/MoshPe/YoutubeScrollerPlugin/releases/latest) and download **shorts-auto-scroll-1.0.2.zip** under **Assets**.
2. Extract the ZIP into a folder you plan to keep. Chrome loads the extension from this folder.
3. Enter `chrome://extensions` in the address bar and switch on **Developer mode**.
4. Click **Load unpacked** and select the extracted folder containing `manifest.json`.
5. Reload any open YouTube tabs. Open [Shorts](https://www.youtube.com/shorts/) and let a video finish.

The extension starts automatically. If a Short repeats, check that the extension is enabled and has access to www.youtube.com, then reload the page.

## Update or remove

Updates are manual. Extract the new release over the files in the same folder, click the extension's reload icon in `chrome://extensions`, and refresh YouTube. To stop auto-scroll, disable or remove the extension and reload YouTube.

## Privacy

The script loads on www.youtube.com so it can detect navigation into Shorts without a page reload. It uses playback information and seek interactions locally to decide when to advance. It saves no viewing history and sends no analytics. YouTube loads the next video just as it does when you scroll manually.

This is an independent project unaffiliated with YouTube or Google.
