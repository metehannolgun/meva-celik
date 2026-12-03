# Meva Çelik — project rules

Global rules in ~/.claude/CLAUDE.md apply. This file adds project specifics.

## Product
Corporate website for Meva Çelik (steel company). Goal: present the company, its products/services and references, and collect contact / quote requests.
Scope and content details: see `PROJECT_BRIEF.md` (to be written together in the first session).

## Project specifics
- Languages: Turkish (default, no URL prefix), English (`/en`) and Arabic (`/ar`, RTL). Built without an i18n library: `src/proxy.ts` routes locales, all copy lives in typed dictionaries in `src/i18n/dictionaries/` (`tr.ts` is the source; `en`/`ar` must satisfy `Dictionary`, so a missing key fails the build). Use logical Tailwind classes (`ms-`, `ps-`, `start-`, `text-start`) instead of left/right, and wrap phone numbers/emails with `dir="ltr"`. Page slugs stay Turkish in every language. The Arabic wording needs a native review before launch.
- SEO matters: metadata per page, Open Graph, sitemap, robots, structured data (Organization/LocalBusiness).
- Prefer static rendering; content in typed local files until a CMS/admin is requested.
- Contact/quote form: server-side validation + spam protection; Supabase only if submissions must be stored.
- Images optimized via next/image; real company assets go in /public, never hotlinked.
