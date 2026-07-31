# Terra — Nature Gallery

A premium, contact-sheet inspired image gallery showcasing ten frames from the wild — forest, mountain, ocean, desert, and wildlife.

![status](https://img.shields.io/badge/status-live-brightgreen) ![HTML](https://img.shields.io/badge/build-HTML%20%2F%20CSS%20%2F%20JS-c9a768)

## ✨ Features

- **Masonry gallery layout** — varied tile sizes styled like a photographer's contact sheet
- **Category filters** — browse by Forest, Mountain, Ocean, Desert, or Wildlife
- **Lightbox viewer** — click any frame to open a full-size view with a smooth fade transition
- **Next / prev navigation** — arrow buttons, keyboard arrows (`←` `→`), and a scrollable filmstrip of thumbnails
- **Hover micro-interactions** — image zoom, frame numbers, and caption reveal on hover
- **Fully responsive** — adapts from a 3-column grid down to a single column on mobile
- **Accessible** — visible keyboard focus states, `aria` labels, and respects `prefers-reduced-motion`

## 🚀 Getting Started

No build step or dependencies required.

```bash
git clone https://github.com/codexaofficial00-debug/CodeAlpha_ImageGallery.git
cd CodeAlpha_ImageGallery
open index.html   # or double-click the file
```

Or serve it locally:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000/index.html
```

## ⌨️ Keyboard Shortcuts (inside the lightbox)

| Key | Action |
|-----|--------|
| `←` | Previous image |
| `→` | Next image |
| `Esc` | Close lightbox |

## 🖼️ Customizing the Photos

All photo data lives in `script.js` inside the `PHOTOS` array. Each entry has a `file` (image source), `title` (caption), and `category` (used by the filter pills):

```js
{ file: IMG('misty forest path', 700, 900), title: 'Where the Path Disappears', category: 'Forest' }
```

Edit, add, or remove entries to change what the gallery displays.

## 🛠️ Tech Stack

- Vanilla HTML, CSS, and JavaScript — no frameworks or build tools
- Google Fonts: [Fraunces](https://fonts.google.com/specimen/Fraunces), [Manrope](https://fonts.google.com/specimen/Manrope), [Space Mono](https://fonts.google.com/specimen/Space+Mono)

## 📄 License

[MIT](LICENSE) — feel free to use and modify.
