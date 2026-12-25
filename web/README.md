# TRIKALA website

Responsive React landing page and interactive road-safety concept demo, built with Vite.

## Project structure

- `src/main.jsx` mounts the app; `src/App.jsx` composes the page and shares scenario state.
- `src/components/` contains reusable navigation, hero, map, prototype, and page-section components.
- `src/data/content.js` holds the page's scenario, feature, process, and prototype content.
- `images/` contains the TRIKALA logo and original app-screen images shown in the prototype gallery.
- `src/styles.css` contains the shared responsive design system and component styles.

## Run locally

```sh
npm install
npm run dev
```

## Build for deployment

```sh
npm run build
npm run preview
```

Deploy the generated `dist` directory to a static hosting provider such as Vercel, Netlify, or Cloudflare Pages. The production build is created by `npm run build`.
The Android download links bundle `apk/Trikala.apk` into the production build and download it as `Trikala.apk`.

The map, vehicle activity, and incident scenarios on the website are illustrative simulations. They do not connect to live traffic, detect real collisions, or contact emergency services.
