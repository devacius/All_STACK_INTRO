# Devacius portfolio

The portfolio is a static React/Vite build. Projects and writing are rendered from the checked-in `src/content.ts` module. No server, API key, or environment variable is needed to view them.

## Run locally

```sh
npm ci
npm run dev
npm run build
npm run preview
```

To update the site, edit the public project and notes lists in `src/content.ts`. Project IDs and article IDs are permanent URL slugs. Only add material cleared for public sharing. The article index is available at `/articles` and `/blogs`; old `/blog/:id` paths are still handled, though content that existed only in the old backend may not be available. Vercel rewrites browser routes to the static application entry point.
