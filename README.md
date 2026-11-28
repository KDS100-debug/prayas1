# PRAYAS web app

The project now runs as a Next.js App Router application with strict TypeScript, responsive Tailwind-compatible styling, and a mobile-first school portal.

## Run in VS Code

```bash
npm install
npm run dev
```

Open `http://localhost:3000` (or the port printed by Next.js).

Useful checks:

```bash
npm run typecheck
npm run build
npm run start
```

## Routes

- `/` is the modern PRAYAS landing page.
- `/school` is the responsive school portal.
- `/pages/school/school.html` redirects to `/school`.
- Other existing HTML pages remain available from `public/pages` while they are migrated.

The public Google Forms and Google Sheets contracts from the original site are preserved. Supabase SSR support is ready in `lib/supabase/server.ts`; configure `.env.local` from `.env.example` before adding authenticated or database-backed features. No Supabase schema was invented because this repository did not include a project URL, schema, or migration requirements.
