# CapsLock Case Toggle — Chrome Extension

A lightweight Chrome extension that lets you toggle the case of any selected text by just pressing **CapsLock**.

No popups. No right-clicking. No extra shortcuts. Just select and press.

---

## How it works

- Select any text on a webpage
- Press **CapsLock**
- It instantly toggles between **UPPERCASE** and **lowercase**

If the selected text is mostly uppercase → it goes lowercase.
If the selected text is mostly lowercase → it goes uppercase.

---

## Installation

Since this isn't on the Chrome Web Store yet, you can load it manually in seconds:

1. Download or clone this repo
2. Go to `chrome://extensions` in your browser
3. Enable **Developer Mode** (toggle in the top right)
4. Click **"Load unpacked"**
5. Select the `capslock-extension` folder
6. Done! 🎉

---

## Known Limitations

- ⚠️ Does not work in the **Google Search bar** due to how React controls its input internally. Working on a fix!

---

## What I learned building this

- How Chrome extensions work — `manifest.json`, content scripts, and how they inject into any webpage
- The difference between React-controlled inputs and native DOM elements
- How to use the `HTMLInputElement` prototype's native setter to modify React inputs
- Handling multiple element types: `input`, `textarea`, and `contenteditable`

---

## Tech

- Vanilla JavaScript
- Chrome Extension Manifest V3

---

*Built as a personal mini project to fix an everyday annoyance.*
