# Project memory

## Product intent & audience

- Recreating a reference HTML page as a React app (Vite + React), keeping it pixel-faithful to the original.
- The reference is a personal portfolio site: hero, brand/logo strip, services section, project gallery with lightbox, contact form.
- Audience: visitors viewing a single-page portfolio; owner wants a production-quality recreation.

## Brand personality & voice

- Dark, bold, artistic portfolio tone with a strong orange accent — expressive, creative-professional.

## Visual design & UX direction

- Dark theme with orange accent color throughout.
- Sections: responsive navbar with mobile menu, scrolling brand strip, "service tape" (marquee-style band), project gallery, contact form, section navigation.
- Project gallery opens a lightbox on click.
- Contact form shows inline feedback on submit.
- Local image paths use the reference's `/images/...` convention; assets live in `public/images/` (so Vite serves and bundles them). Styled fallback artwork still renders if any file is missing.

## Decisions, constraints & rationale

- Framework is vite-react with JSX + Tailwind + lucide-react per `.bolt/prompt` global instructions (path alias `@/` → `src/`); no extra UI/icon packages installed.
- Missing local assets are handled via graceful fallbacks rather than changing image paths — so dropping the `images/` folder in later makes it work without code changes.
- Type check, lint, and production build all verified passing.

## Open questions & assumptions

- Assumed the user will add the `images/` folder later with filenames matching the reference page.
- Exact copy/content of the reference page is recreated from the provided HTML; confirm fidelity once assets are added.
- Contact form currently provides client-side feedback only; no backend submission endpoint confirmed.