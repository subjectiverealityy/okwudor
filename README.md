# Okwudor website

Next.js 16 + Sanity, hosted on Netlify. The client edits text and images in the embedded Studio at `/studio`, with click-to-edit visual editing. The design (layout, colours, fonts, spacing, section order, navigation) lives in code and can't be changed from the Studio.

## Setup (one time)

> Run the seed step **before** the Framer subscription ends: it downloads the images from Framer.

1. **Install:** `npm install` (Node 22.12 or newer).
2. **Create the Sanity project:** at [sanity.io/manage](https://www.sanity.io/manage) create a new project on the Free plan, with a dataset named `production`.
3. **In the project's API tab:**
   - **Tokens:** add a token with the **Viewer** role (for the website) and one with the **Editor** role (for seeding only).
   - **CORS origins:** add `http://localhost:3000` and tick **Allow credentials**.
4. **Environment:** copy `.env.example` to `.env.local` and fill in the project ID and both tokens.
5. **Import the Framer content and images:** `npm run seed`. It's safe to re-run, because it only creates what's missing. `npm run seed -- --force` resets the seeded documents to the original Framer content. Afterwards, delete the Editor token from Sanity and from `.env.local`.
6. **Run it:** `npm run dev`, then open http://localhost:3000 and http://localhost:3000/studio.

## Updating to a new version of the code

Copy the new files over the project, keeping your `.env.local`. Run `npm install`, then `npm run seed` with an Editor token. The seed only adds documents that don't exist yet, so new pages get their starting content and nothing that's already been edited is overwritten.

## Deploy to Netlify

1. Push the repo to GitHub, then in Netlify choose **Add new project → Import from Git**. Netlify detects Next.js automatically.
2. Add these environment variables in Netlify: `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `SANITY_API_READ_TOKEN`. Don't add the Editor token.
3. In Sanity's CORS origins, add the Netlify URL (and later the custom domain) with **Allow credentials** ticked.

Published changes reach the live site without a rebuild, through Sanity Live. Visitors may need to refresh to see them.

## Giving the client access

In sanity.io/manage → **Members**, invite the client with the **Editor** role (not Administrator). They log in at `yoursite.com/studio`:

- **Edit the website** (Presentation tool): the site with click-to-edit overlays. They click any text or image, change it in the side panel, then press **Publish**.
- **Content:** the same content as a list (pages, events, blog posts, gallery photos, FAQs).

## How the design is locked

- Schemas (`src/sanity/schemaTypes`) only contain text, images, dates and links. Layout and styling are in `src/app` and `src/components`.
- Each page is a single document. It can't be created, duplicated, deleted or unpublished, only edited and published (`sanity.config.ts`).
- Sections are fixed named fields, not a page builder, so the client can't add, remove or reorder sections. Only real lists (events, officers, villages, gallery photos and so on) can grow or shrink.
- Rich text allows paragraphs, lists, bold, italic and links. Blog posts also allow subheadings, quotes and images.
- Text fields warn when they're too long for the design.
- The navigation, footer links, button destinations and the "built by" credit are in code.
- The Vision (GROQ) tool only loads in development.

Note: Sanity's free plan has no custom roles. The lock comes from the schema and Studio setup, not from permissions, so anyone with Administrator access could still change project settings. Keep the client on Editor.

## Structure

```
src/app/(site)/        website pages
src/app/studio/        embedded Sanity Studio
src/app/api/draft-mode/ enable/disable preview for visual editing
src/components/        header, footer, event list, images
src/sanity/            client, live fetching, queries, schemas, Studio structure
scripts/seed*.mjs      one-time import from Framer
sanity.config.ts       Studio config (design lock lives here)
```
