# Perple

A Manifest V3 browser extension for Chrome, Edge, Brave, And Firefox. Extension that helps Readers Like you to have your own Coloured Themes and Add your own type of Fonts :3

[![perple screenshot](https://raw.githubusercontent.com/Kekobade/perple/refs/heads/main/assets/Screenshot_20261225_131826.png)](https://github.com)

[![Perple Extension Demo](https://raw.githubusercontent.com/Kekobade/perple/refs/heads/main/assets/Screenshot_20261225_131620.png)](https://github.com)


## Features
- **Quick Hex Selector + On-Page Pixel Loupe Eyedropper**: Type or paste any `#hex` code right under the color wheel, or click the eyedropper icon to hover over any webpage (even color palette images) with an 11×11 magnified pixel loupe and grab colors instantly — works reliably on Linux/Brave with zero OS dialog popups.
- **100% In-Popup Custom 4-Color Studio**: Click the `+` orb to customize **Base**, **Surface**, **Text**, and **Accent** live using the built-in 2D Saturation/Brightness picker, Hue slider, Hex code box, slot-targeted Eyedropper, Shuffle, and Save Orb.
- **Royal Purple #1 + Monochrome #2 + JetBrains Mono Default**: Comes ready with circular split-color orbs, crisp White/Light and sleek Dark modes, and a `+` button to add any Google Font, local PC font, or `.ttf/.otf/.woff2` file.
- **Seamless X.com & YouTube Support**: Sharp readable X.com notification/DM badges, no sticky top-bar color gap, and full `<video>` hardware-layer protection.


## Browser Compatibility

| Browser | Status | Notes |
| :--- | :--- | :--- |
| **Google Chrome** | Supported | Ready to load out of the box |
| **Brave** | Supported | Ready to load out of the box (in-popup color picker & importer tab avoid Linux focus-loss issues) |
| **Microsoft Edge** | Supported | Ready to load out of the box |
| **Mozilla Firefox** | Needs small manifest tweak | Ready to load out of the box by changing the manifest File|

## Installation

### Chrome, Brave And Edge

1. Download and unzip the latest release (or clone this repository) to a permanent folder.
2. Open your browser's extensions page:
   - Chrome: `chrome://extensions`
   - Brave: `brave://extensions`
   - Microsoft Edge: `edge://extensions`
3. Turn on **Developer mode** (top-right toggle).
4. Click **Load unpacked** and select the `perple-extension` folder (the folder containing `manifest.json`).
5. Pin **Perple** to your toolbar and refresh any already-open tabs once.

### Mozilla Firefox

1. For Firefox, copy your extension folder locally, delete that copy's Chrome - manifest.json, and rename manifest.firefox.json to manifest.json.
2. Open `about:debugging#/runtime/this-firefox`, click Load Temporary Add-on…, and pick the renamed manifest.json.
3. Open Firefox's Extensions menu (puzzle icon) to allow site access, then refresh open tabs once.


## Project Structure

```
perple/
├── manifest.json           # Manifest V3 config (Chrome, Brave, Edge)
├── manifest.firefox.json   # Manifest V3 config for Firefox (event page + Gecko ID)
├── background.js
├── content.js
├── popup.html
├── popup.css
├── popup.js
├── importer.html
├── importer.js
├── icons/
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
├── README.md
└── LICENSE.txt
```

## License

Perple is licensed under the **GNU General Public License v3.0 (GPL-3.0)** — see [LICENSE.txt](LICENSE.txt) for details.
