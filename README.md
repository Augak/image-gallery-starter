# Image Gallery Starter

A small, dependency-free starter for building image-gallery websites. It is intentionally a starting point rather than a hosted image-management service.

## Features

- Add local images with the browser file picker.
- Search by filename.
- Responsive, keyboard-accessible gallery cards.
- Remove selected images and clear the current session.
- No account, analytics, tracking, external image service or build step.

## Run locally

Open `index.html` in a modern browser, or serve this directory:

```sh
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Deploy

The project is static and can be deployed to Vercel by importing this repository. No build command or environment variables are required. The output is the repository root.

## Data and limitations

Images are held in browser memory for the current page session only. Refreshing or closing the page clears the gallery. Nothing is uploaded to a server. This is deliberate for the starter template; add an explicitly configured storage service if persistent or shared galleries are required.

## Customize

- Edit `styles.css` for visual design.
- Edit `app.js` for gallery behaviour.
- Replace the page title and description in `index.html`.
- Keep image upload and deletion controls keyboard accessible.

## Maintainer

Kastine Augak

---

## Starter guide

![Image Gallery Starter — browser canvas mark](docs/image-gallery-starter-mark.svg)

This is a minimal static starting point, not a finished hosted gallery or durable photo library.

### Source-backed stack

- `index.html` supplies the interface and browser file picker; `styles.css` supplies the layout.
- `app.js` uses plain JavaScript, browser `File` objects, and object URLs. The repo has no framework, package manifest, dependencies, or build step.
- Selected files live in an in-memory array for the active page session. They are not uploaded or written to IndexedDB; refresh or close the page and they are cleared.

### Extend safely

Use the local server instructions above. If adding persistence or remote storage, state clearly where images are stored and how users can remove them. Preserve keyboard access for file selection, per-image removal, and clearing the session.

No screenshot is included because the repository has no verified product screenshot.