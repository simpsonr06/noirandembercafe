# Noir & Ember — Restaurant Website (HTML/CSS/JS)

A fast, modern, mobile-responsive restaurant website template with a premium dark theme.

## Folder structure

```
12.03/
  index.html
  about.html
  services.html
  gallery.html
  contact.html
  README.md
  css/
    style.css
  js/
    main.js
  assets/
    favicon.svg
    logo.svg
    images/
      gallery-01.svg
      gallery-02.svg
      gallery-03.svg
      gallery-04.svg
      gallery-05.svg
      gallery-06.svg
```

## Run locally

### Option A (simplest)

- Double-click `index.html` to open it in your browser.

### Option B (recommended: local server)

From the project folder:

```powershell
python -m http.server 5173
```

Then open `http://localhost:5173/`.

## Customization notes

- Replace gallery images in `assets/images/` with real `.jpg`/`.webp` photos (keep filenames or update the HTML).
- Update business info + map location in `contact.html`.
- The contact form is UI-only (demo). Hook it to your backend or a form provider when deploying.
