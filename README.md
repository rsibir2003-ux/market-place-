# Marketplace

Marketplace is a lightweight single-page web application built with Vite and React. It provides a clean, component-driven UI for customers and vendors to browse listings, view item details, and manage vendor pages. The project emphasizes simplicity and fast developer feedback via Vite's dev server, with plain CSS for styling and a straightforward file layout.

## Key Features
- Customer-facing pages for browsing and viewing item details
- Vendor-facing pages for viewing and managing vendor information
- Componentized React structure for easy extension
- Minimal CSS styling for a responsive, fast UI

## Tech Stack
- Vite
- React (JSX)
- JavaScript (ES modules)
- Plain CSS

## Getting Started
1. Install dependencies

```bash
npm install
```

2. Start the development server

```bash
npm run dev
```

3. Open the app in your browser (Vite will show the local URL)

## Project Structure
- `index.html` — App entry
- `package.json` — Scripts and dependencies
- `vite.config.js` — Vite configuration
- `src/main.jsx` — App bootstrap
- `src/App.jsx` — Top-level app component
- `src/styles.css` — Global styles
- `src/components/` — Page and UI components including:
  - `HomePage.jsx`, `HomePage.css`
  - `CustomerPage.jsx`, `CustomerDetails.jsx`
  - `VendorPage.jsx`, `VendorDetails.jsx`

## Usage
- Use the `HomePage` to navigate to customer or vendor pages.
- Extend or replace components in `src/components` to add features.

## Contributing
- Fork the repo, create a feature branch, and open a pull request.

## License
Specify a license (e.g., MIT) or add one before publishing.

---

If you want, I can also commit this README and create a short `CONTRIBUTING.md` or add a license file.
