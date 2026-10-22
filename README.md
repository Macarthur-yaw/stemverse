# StemVerse website

Multi-page website for StemVerse, built with Next.js 16 and Tailwind CSS 4 and exported as plain static files.

## Run it locally

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build        # static site written to /out
```

## Pages

| Page | URL | Content file |
|---|---|---|
| Home | `/` | `content/home.ts` |
| For Schools | `/schools` | `content/schools.ts` |
| Free Pilot | `/pilot` | `content/pilot.ts` |
| Student Training | `/student-training` | `content/training.ts` |
| Kits & Hardware | `/kits` | `content/kits.ts` |
| One-on-One | `/one-on-one` | `content/one-on-one.ts` |
| About | `/about` | `content/about.ts` |
| FAQ | `/faq` | `content/faq.ts` |
| Contact | `/contact` | `content/contact.ts` |

Contact details, navigation, footer, the closing banner, child-safety wording, impact figures and testimonials are in **`content/site.ts`**.

## Edit text

Change the wording in the content file for the page, then redeploy. You don't need to touch any component code.

- `[[double brackets]]` in the home service cards adds a highlight.
- `[link text](/path)` in FAQ answers becomes a link.
- Icons are chosen by short names such as `icon: "robot"`. The full list is in `components/ui/icons.ts`.
- Content rules from the brief: never name or count the pilot projects, don't use class/level labels, don't state staff numbers, never describe StemVerse as new, add no invented stats or testimonials, and show no prices.

## Edit kits

Kits are a list in `content/kits.ts` (`kitList`). Add, remove or reorder entries there. The kit cards and the kit enquiry form's checkboxes update automatically.

## Turn on impact numbers and testimonials

In `content/site.ts`:

- **Impact:** set `value` on a stat (for example `{ value: 25, suffix: "+", label: "Schools served" }`). Stats left as `null` stay hidden.
- **Testimonials:** add real quotes to `testimonials.items` (`{ quote, name, role }`). The section only appears once there is at least one.

## Images

Photo slots show WebP illustrations from `public/images/`. To use real lesson or Demo Day photos (only with school and parent consent), save a **WebP, 800 × 600** file over the matching name.

The illustrations are drawn as SVG in `assets/illustrations/`. Run `pnpm images` to regenerate the WebP files, the share image (`public/og-image.png`) and the iOS icon.

The pilot overview PDF is at `public/files/stemverse-pilot-programme.pdf`.

## Logo

The logo is redrawn as SVG in `components/brand/OrbitMark.tsx` (icon) and `components/brand/Logo.tsx` (icon + wordmark). The favicon is `app/icon.svg`. Replace these with the official SVG files from `branding/stemverse-logo/` when you have them.

## Forms

There are two Netlify Forms, registered in `public/__forms.html`:

- **`enquiry`** (Contact page). Linking to `/contact?interest=pilot` (or `training`, `kits`, `one-on-one`, `other`) pre-selects "I'm interested in".
- **`kit-enquiry`** (Kits page). Each kit's "Enquire" button links to `/kits?kit=<id>#enquire`, which ticks that kit.

If you rename a field, update `public/__forms.html` too. Submitting locally shows the error message with WhatsApp and email links. That is expected, because Netlify only receives submissions on the deployed site.

## Deploy (Netlify)

1. Push this repository to GitHub.
2. In Netlify: **Add new site → Import from Git**, then pick the repo. `netlify.toml` already sets the build command (`pnpm build`) and the publish folder (`out`).
3. In **Forms → Form notifications**, add an email notification to `stemversegh@gmail.com`.
4. When a domain is bought, update `site.url` in `content/site.ts`.

## Project structure

```
app/                  one folder per page, plus layout (header, footer, banner, SEO), 404, icons, sitemap, robots
components/
  blocks/             reusable page sections: PageHero, Section, FeatureGrid, Checklist, NumberedSteps,
                      Chips, CtaRow, ChildSafety, Impact, Testimonials, ClosingBanner
  home/               home-only sections (hero, skills strip, services band, Demo Day band)
  pilot/              pilot-only sections (at a glance, timeline, Demo Day)
  forms/              enquiry + kit forms, shared fields, Netlify submit hook
  layout/             header (with Programmes dropdown), footer, floating WhatsApp
  brand/ illustrations/ ui/
content/              all copy, one file per page
lib/                  links (WhatsApp/email), per-page SEO helper
assets/ scripts/      SVG sources and the image generator
```
