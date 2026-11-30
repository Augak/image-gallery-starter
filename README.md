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
