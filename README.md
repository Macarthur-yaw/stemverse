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
| What We Teach | `/what-we-teach` | `content/teach.ts` |
| Weekend Classes (online) | `/weekend-classes` | `content/weekend.ts` |
| For Schools | `/schools` | `content/schools.ts` |
| Summer School | `/summer-school` | `content/summer.ts` |
| Kits & Hardware | `/kits` | `content/kits.ts` |
| About | `/about` | `content/about.ts` |
| FAQ | `/faq` | `content/faq.ts` |
| Contact | `/contact` | `content/contact.ts` |

Contact details, navigation, footer, the call-to-action banner, child-safety wording, impact figures and testimonials are in **`content/site.ts`**.

The old `/pilot`, `/one-on-one` and `/student-training` pages were removed. `netlify.toml` redirects them to the schools page and to the one-on-one section of Weekend Classes.

## Edit text

Change the wording in the content file for the page, then redeploy. You don't need to touch any component code.

- **Subjects** (Coding, Robotics, AI, Data Science, Maths, Cybersecurity) are a list in `content/teach.ts`. The home page cards and the What We Teach page both read from it.
- **Age groups** for weekend classes (6–9, 10–13, 14–17) are in `content/weekend.ts`.
- **FAQs** all live in `content/faq.ts`. Each programme page shows its own group at the bottom, and the FAQ page shows every group.
- `[link text](/path)` in FAQ answers becomes a link.
- Icons are chosen by short names such as `icon: "robot"`. The full list is in `components/ui/icons.ts`.
- Content rules from the brief are at the top of `content/site.ts`. The pilot is an optional step for schools, never a programme, and has no stated length. Add no invented stats or testimonials, and show no prices.

## Edit kits

Kits are a list in `content/kits.ts` (`kitList`). Add, remove or reorder entries there. The kit cards and the kit enquiry form's checkboxes update automatically.

## Turn on impact numbers and testimonials

In `content/site.ts`:

- **Home metrics:** the numbers under the hero are `metrics` in `content/home.ts` (Students trained, Partner schools, Active STEM programmes). They are currently **sample placeholders**: visible in local preview, hidden on the live site. Put in the real count and delete `sample: true` on each one.
- **Impact:** set `value` on a stat (for example `{ value: 25, suffix: "+", label: "Schools served" }`). Stats left as `null` stay hidden.
- **Testimonials:** add real quotes to `testimonials.items` (`{ quote, name, role }`). The section only appears once there is at least one.

## Images

The photos in `public/images/photo-*.webp` are free Pexels stock photos used as placeholders (sources in `public/images/CREDITS.md`). To use StemVerse's own lesson photos (only with school and parent consent), save a WebP file over the matching name. The home hero photo is set in `content/home.ts` (`hero.image`). Set it to `null` to show the dark pattern background instead.

The older illustrations are drawn as SVG in `assets/illustrations/`. Run `pnpm images` to regenerate them, the share image (`public/og-image.png`) and the iOS icon.

## Logo

The mark is a pair of red coding brackets "< >" on a white square, next to a red "StemVerse" wordmark. Site colours come from the StemVerse brand and are set in `app/globals.css`. It's drawn in `components/brand/Mark.tsx`, and the header and footer lockup (mark plus "StemVerse" wordmark) is in `components/brand/Logo.tsx`. The favicon `app/icon.svg` and the share image `assets/og-image.svg` use the same shape. After changing the logo, run `pnpm images` to rebuild `public/og-image.png` and `app/apple-icon.png`.

## Forms

Both forms are sent with [Web3Forms](https://web3forms.com), which emails every submission to the inbox linked to the access key:

- **Contact page enquiry.** Linking to `/contact?interest=weekend` (or `school`, `summer`, `kits`, `other`) pre-selects "I'm interested in".
- **Kits page enquiry.** Each kit's "Enquire" button links to `/kits?kit=<id>#enquire`, which ticks that kit.

Set the access key as `NEXT_PUBLIC_WEB3FORMS_KEY`:

- **On Vercel:** Project → Settings → Environment Variables, then redeploy.
- **Locally:** create a `.env.local` file containing `NEXT_PUBLIC_WEB3FORMS_KEY=your-key` (it is git-ignored).

Without a key, forms show the error message with WhatsApp and email links.

## Deploy (Vercel)

1. In Vercel: **Add New → Project**, import `Macarthur-yaw/stemverse` from GitHub. Vercel detects Next.js and pnpm automatically; keep the default settings.
2. Add the `NEXT_PUBLIC_WEB3FORMS_KEY` environment variable (see Forms), then deploy.
3. In **Settings → Domains**, add `stemversegh.com` (and `www.stemversegh.com`) and follow the DNS instructions at your registrar.
4. `vercel.json` holds the redirects for old page addresses and long-lived caching for build assets.

## Project structure

```
app/                  one folder per page, plus layout (header, footer, banner, SEO), 404, icons, sitemap, robots
components/
  blocks/             reusable page sections: PageHero, Section, SubjectCards, AgeCards, NumberedRows,
                      ProcessSteps, FeatureGrid, FaqList, Checklist, CtaRow, CtaBanner, ChildSafety, Impact, Testimonials
  home/               home hero
  forms/              enquiry + kit forms, shared fields, Web3Forms submit hook
  layout/             header (with Programmes dropdown), footer, floating WhatsApp
  brand/ ui/
content/              all copy, one file per page
lib/                  links (WhatsApp/email), per-page SEO helper
assets/ scripts/      SVG sources and the image generator
```
