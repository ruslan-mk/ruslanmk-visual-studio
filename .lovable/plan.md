# Expand portfolio with category gallery pages

## New artwork (7 uploaded files)
- arte_digital_2d, pintura_con_estilo_creativo, pintura_surrealista, pintura_tecnica_creativa, pintura_tecnica_creativa_5, pintura_tecnica_creativa_6 — added as new works.
- pintura_tecnica_creativa_4 — compared with the existing copy; added only if it is a different image, otherwise skipped (no duplicates).
- Titles, dates and materials stay blank. Categories come from file names only; uncertain ones go to the closest broad group and are easy to change.

## Gallery pages
- `/works` — overview with links to each category.
- `/works/painting` — Traditional Painting
- `/works/drawing` — Drawing and Illustration
- `/works/digital` — Digital Painting and Digital Art
- 3D Sculpting and Concept Art: no uploaded work fits yet, so the page is not shown. It appears automatically once a work is tagged with that category.
- Each page: same editorial layout as the homepage (large images, generous spacing, no cropping), click-to-open full-screen viewer with arrows and Escape, optional title/media/description lines that show only when filled in.
- Shared top bar on gallery pages: artist name (back to homepage) + category links, with the active one underlined. Each page has its own title and description for search and sharing.

## Homepage
- All current content and order kept. New works join the Selected Works sequence.
- "Works" in the top bar keeps scrolling to the homepage gallery; a discreet "View all galleries" link is added under Selected Works.

## Easy updates
- Everything stays in the single artwork list: add, remove, reorder, or edit a title/media/description in one place; each work's category controls which page it appears on.

## Check before finishing
- Open every gallery page in a browser, confirm each image loads at its true shape, test navigation links and the viewer (click, arrows, Escape), and check a phone-sized screen.

## Technical details
- Upload images via lovable-assets into src/assets/art/; add entries to src/content/artworks.ts with real pixel dimensions; add optional `media` and `description` fields.
- Extract gallery rows + figure into a shared component reused by index and category routes.
- Category list (slug, label, matcher) centralized in artworks.ts; routes: works.index.tsx and works.$category.tsx (notFound for unknown or empty categories).
