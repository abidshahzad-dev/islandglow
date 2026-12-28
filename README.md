# islandglow

Island Glow Tanning Studio website — "Minimal Spa" design, built with Next.js (App Router), TypeScript and Tailwind CSS v4.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Deploy on GoDaddy (cPanel Web Hosting)

`npm run build` writes the whole site as plain files to `out/`. No Node.js is needed on the host.

1. Zip the **contents** of `out/` (so `index.html` is at the top of the ZIP), including the hidden `.htaccess`.
2. In cPanel → File Manager → `public_html`, upload the ZIP and extract it.
3. Repeat after every change: pushing to GitHub does not update GoDaddy.

## Structure

- `src/app/` — layout (fonts, metadata), page and global styles (`globals.css` holds the colour palette as Tailwind theme tokens)
- `src/components/` — one component per page section; `ui.tsx` has shared pieces (Container, Section, Label, TextLink)
- `src/lib/content.ts` — all text, prices and image URLs in one place
- `src/lib/wsimg-loader.ts` — `next/image` loader: photos are served and resized by the original GoDaddy image CDN (`img1.wsimg.com`), so no Vercel image-optimization quota is used

## Notes

- The booking form opens the visitor's email app addressed to the studio; the newsletter form only shows a thank-you message (no backend).
- Images are hotlinked from the current site's CDN. If that site is shut down, copy the images into `public/` and update `src/lib/content.ts`.
