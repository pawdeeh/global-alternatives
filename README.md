# Global Alternatives Chrome Extension

A browser extension that detects well-known brands on web pages and suggests global alternative services or products. It displays a non-intrusive banner with alternatives and provides a popup UI for quick access to those alternatives.

---

## Features

- Detects brands based on hostname and URL patterns.
- Supports localization with multi-language UI and alternative names/descriptions.
- Injects a dismissible banner via Shadow DOM on pages matching detected brands.
- Stores dismissal and detection state using Chrome extension storage.
- Popup interface lists alternatives for the detected brand.
- Easy to extend with new brands and languages via JSON localization files.

---

## Installation

1. Clone or download the repository.
2. Run `yarn install` to install dependencies.
3. Build the extension with:

    ```bash
    yarn build
    ```

4. Load the unpacked extension in Chrome:

    - Go to `chrome://extensions/`
    - Enable **Developer mode**.
    - Click **Load unpacked**.
    - Select the `dist` folder inside your project directory.

---

## Development

- Source code is in the `src/` folder.
- Main logic in `importContent.ts`.
- Popup UI in `popup.tsx`.
- Brand data and localization under `brandData.ts` and `locales/`.
- React used for popup UI.
- Tailwind CSS configured for styling.

### Useful Scripts

- `yarn build` — builds the extension using Vite.
- `yarn dev` — runs a development server (if configured).

---

## Project Structure

- **src/importContent.ts** — Detects brands and injects banner.
- **src/popup.tsx** — Popup UI React component showing alternatives.
- **src/brandData.ts** — Loads localized brand data and merges fallback English defaults.
- **locales/** — JSON files for localization (`en.json`, `fr.json`, etc.).
- **src/App.jsx** — React app showing global alternatives, used as popup or options page.
- **dist/** — Build output folder for the extension.

---

## Localization

- Supported languages are defined in `brandData.ts` (`en`, `fr`, `de`, `es` currently).
- Brand names, descriptions, UI texts are localized.
- To add languages, add JSON files in `locales/` and update `SUPPORTED_LANGS`.

---

## Customization

- Add or modify brands and their alternatives inside `locales/en.json` and other locale JSON files.
- Define hostname and URL patterns to improve brand detection.
- Update UI texts in localization files.

---

## Permissions

- Access to `storage` API for saving dismissed banners and detected brand state.
- Access to active tab to detect current URL and hostname.

---

## License

MIT License

---

## Contact

For questions or contributions, please open an issue or submit a pull request.
