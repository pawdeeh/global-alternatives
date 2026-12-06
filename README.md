# Global Alternatives Browser Extension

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

## Build

Install dependencies once:

```bash
yarn install
```

Build either browser or both:

```bash
yarn build:chrome
yarn build:firefox
yarn build       # builds both
```

Each build uses the same source files and its own manifest. Outputs are written
to `dist/chrome/` and `dist/firefox/`.
The Firefox manifest contains the existing add-on ID; keep it unchanged when
publishing updates.

## Load locally

- **Chrome:** open `chrome://extensions/`, enable **Developer mode**, choose
  **Load unpacked**, and select `dist/chrome/`.
- **Firefox:** open `about:debugging#/runtime/this-firefox`, choose **Load
  Temporary Add-on**, and select `dist/firefox/manifest.json`.

For store submission, zip the *contents* of the relevant output folder so that
`manifest.json` is at the ZIP root.

---

## Development

- Source code is in the `src/` folder.
- Main logic in `importContent.ts`.
- Popup UI in `popup.tsx`.
- Brand data and localization under `brandData.ts` and `locales/`.
- React used for popup UI.

### Useful Scripts

- `yarn build:chrome` — builds the Chrome extension.
- `yarn build:firefox` — builds the Firefox extension.
- `yarn build` — builds both browser versions.
- `yarn dev` — runs a development server (if configured).

---

## Project Structure

- **src/ImportContent.ts** — Detects brands and injects the page banner.
- **src/popup.tsx** — Popup UI React component showing alternatives.
- **src/brandData.ts** — Loads localized brand data and merges fallback English defaults.
- **src/locales/** — JSON files for localization.
- **manifests/chrome.json** and **manifests/firefox.json** — Browser-specific
  extension settings; shared UI and detection code lives in `src/`.
- **dist/chrome/** and **dist/firefox/** — Build output folders.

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
- Host access is defined separately in each browser manifest.

---

## License

MIT License

---

## Contact

For questions or contributions, please open an issue or submit a pull request.
