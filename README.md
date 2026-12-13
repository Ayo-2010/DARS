# DARS

**DARS School & Madrasah** — one institution, one website, one WhatsApp number, with two clearly separated divisions:

- **Morning School** — formal academic education (`/school`)
- **Evening Madrasah** — Qur'an, Tajweed, Hifz, Arabic and Islamic studies (`/madrasah`)

Both divisions share the brand, the campus and the office, but every page makes the distinction explicit: different programmes, teachers, timetables and admissions journeys.

[![DARS homepage](docs/preview.jpg)](https://dars-pink-two.vercel.app)

**Live:** https://dars-pink-two.vercel.app

## Screenshots

### Homepage
![Homepage](./assets/screenshots/homepage.png)

### School division
![School division](./assets/screenshots/school.png)

### Mobile view
![Mobile view](./assets/screenshots/mobile.png)

## The problem

A school that runs both a formal academic programme and an evening madrasah has a positioning problem: to a parent, these are two different decisions, but they share one name, one campus and one office. A single generic "welcome to our school" page makes both offers harder to understand.

DARS treats the two divisions as first-class destinations. Each has its own landing page, programmes, teachers, timetable and admissions path, while the shared brand, contact number and enquiry flow keep the institution coherent. Nothing about staff, fees or term dates is invented — unverified facts are left to the administration.

## What it is

- **Two divisions, one site** — a morning school (`/school`) and an evening
  madrasah (`/madrasah`), each with its own programmes, teachers, timetable and
  admissions journey.
- **Programme and admissions pages** — what each division teaches and how to apply,
  without mixing the two audiences.
- **Teacher directory** — staff profiles that state which division and subjects
  they belong to.
- **One WhatsApp entry point** — every enquiry reaches the same office, with
  division-specific prefill text so the reply starts in context.
- **Typed content layer** — copy and people live in `src/data`, not in JSX.
- **Accessible by default** — automated axe checks at desktop and mobile.

## At a glance

- Next.js 16 App Router, React 19, TypeScript in strict mode
- Statically generated pages; no database or client-side data fetching
- Plain global CSS design system, not a utility framework
- Typed content in `src/data` for both divisions
- One context-aware WhatsApp entry point for every enquiry
- Accessibility checked with axe at desktop and mobile

The full stack, page map, content model and deployment notes are documented below.

## What I'd do next

1. **Publish verified teacher profiles** as soon as the school supplies names and consent, using the existing directory structure.
2. **Add a term calendar** with dates, holidays and assessment weeks — the most requested fact the site currently defers.
3. **Turn admissions into a tracked application** with a reference number and status, not just a WhatsApp handoff.
4. **Give the office a content editor** for news and notices so announcements do not need a developer.
5. **Add a lightweight analytics view** for admissions journeys, measured without third-party tracking where possible.

---

## Stack

| Concern   | Choice                                                              |
| --------- | ------------------------------------------------------------------- |
| Framework | Next.js 16 (App Router, React 19)                                   |
| Language  | TypeScript, strict                                                  |
| Styling   | Plain global CSS design system in `src/app/globals.css`             |
| Icons     | `lucide-react` + bespoke brand marks                                |
| Fonts     | Fraunces (display), Manrope (body), Amiri (Arabic) via `next/font`   |
| Images    | Local WebP files in `public/images/`                                |

No CSS framework, no client-side data fetching, no database. Every page is statically generated at build time.

---

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

| Script              | What it does                        |
| ------------------- | ----------------------------------- |
| `npm run dev`       | Development server with hot reload  |
| `npm run build`     | Production build (all pages static) |
| `npm run start`     | Serve the production build          |
| `npm run typecheck` | `tsc --noEmit`                      |

---

## Environment variables

Copy `.env.example` to `.env.local`. Only `NEXT_PUBLIC_*` values reach the browser.

| Variable                       | Purpose                                                                 |
| ------------------------------ | ----------------------------------------------------------------------- |
| `NEXT_PUBLIC_WHATSAPP_NUMBER`  | The single official WhatsApp number, international format, digits only (e.g. `2347045033528`). |
| `NEXT_PUBLIC_WHATSAPP_DISPLAY` | How the number is written on screen (e.g. `+234 704 503 3528`).           |
| `NEXT_PUBLIC_PHONE`            | Optional voice line. Hidden when blank.                                 |
| `NEXT_PUBLIC_EMAIL`            | Optional email. Hidden when blank.                                      |
| `NEXT_PUBLIC_SITE_URL`         | Canonical URL for metadata, Open Graph and `sitemap.xml`.               |
| `NEXT_PUBLIC_INSTAGRAM`        | Optional social profile. Hidden when blank.                             |
| `NEXT_PUBLIC_FACEBOOK`         | Optional social profile. Hidden when blank.                             |
| `NEXT_PUBLIC_YOUTUBE`          | Optional social profile. Hidden when blank.                             |

### Current state of the WhatsApp number

The number is configured in `.env.local`:

```
NEXT_PUBLIC_WHATSAPP_NUMBER=2347045033528
NEXT_PUBLIC_WHATSAPP_DISPLAY=+234 704 503 3528
```

Every WhatsApp link therefore opens a chat with that number and the context-specific message prefilled.

Two things to keep in mind:

- **Rebuild after changing it.** `NEXT_PUBLIC_*` values are inlined at build time, and the same value must reach both the server and the browser bundle (the header, the floating button and the enquiry forms build links in the browser). Keep the references in `src/data/site.ts` as static `process.env.NEXT_PUBLIC_…` expressions — a dynamic `process.env[key]` lookup silently resolves to empty in client code.
- **Set the same variable on the host** when deploying. `.env.local` is gitignored.

`NEXT_PUBLIC_SITE_URL` is intentionally blank for now; metadata and the sitemap fall back to `http://localhost:3000`. Set it to the real origin before launch.

---

## Where content lives

All institutional facts are data, not markup. Nothing about teachers, fees, schedules or policies is hard-coded into a page component.

| File                   | Contents                                                                 |
| ---------------------- | ------------------------------------------------------------------------ |
| `src/data/site.ts`     | Institution name, Arabic name, tagline, ethos, contact details, socials, navigation, values, offices, shared commitments, FAQs |
| `src/data/school.ts`   | School philosophy, learning areas, stages, timetable shape, facilities, calendar, admissions, faculty roles and `teachers[]` |
| `src/data/madrasah.ts` | Programmes, levels, evening rhythm, schedule, admissions, faculty roles, `teachers[]`, `getProgramme()` |
| `src/data/gallery.ts`  | Gallery tiles and captions                                               |
| `src/data/updates.ts`  | News notices and the four published guides (`/news/[slug]`)              |
| `src/data/faq.ts`      | Shared FAQ entries                                                       |

Change a value in one of these files and it updates wherever that fact appears.

### Adding verified teachers

Teacher directories are intentionally empty. Until real, confirmed profiles are supplied, `/school/teachers` and `/madrasah/teachers` show a verified-profiles empty state with a "Request the current faculty list" WhatsApp action.

To publish a teacher, add an object to `teachers` in the relevant file.

**School** — `src/data/school.ts`:

```ts
teachers: [
  {
    id: "a-example",
    name: "Full Name",
    role: "Class Teacher — Primary",
    subjects: ["Literacy", "Humanities"],
    classLevels: ["Primary"],
    qualifications: ["BEd", "…"],
    bio: "One or two sentences describing the teacher's work.",
    image: "/images/teachers/full-name.webp", // optional
    // alsoTeachesMadrasah: true,  // only when explicitly confirmed
  },
] as SchoolTeacher[],
```

**Madrasah** — `src/data/madrasah.ts` uses `islamicSubjects`, `levels` and `alsoTeachesSchool`.

Rules the directory enforces:

- Profiles render only from data — no placeholder or invented staff.
- The "Confirmed shared appointment" badge appears **only** when `alsoTeachesMadrasah` / `alsoTeachesSchool` is explicitly `true`.
- Portraits are optional; initials are shown as a fallback, so no stock photo of a real person is ever implied.
- If `image` is supplied, put the file in `public/images/teachers/`.

---

## WhatsApp architecture

`src/lib/whatsapp.ts` is the only place links are constructed.

- One number for the whole institution (`siteConfig.contact.whatsappNumber`).
- The prefilled message changes by context — division, page topic, admissions, visit request, programme enquiry — so the office can tell at a glance what the message is about.
- Used by: header CTA, division hero buttons, programme pages, the floating button (division-aware), enquiry forms, and the closing CTA bands.

| Helper                  | Use                                                     |
| ----------------------- | ------------------------------------------------------- |
| `whatsappHref(options)` | Build a link from `division`, `topic`, `kind`            |
| `buildEnquiryMessage()` | Compose the standard enquiry text                        |
| `buildFormMessage()`    | Compose a message from submitted form fields             |
| `whatsappNumberDisplay` | Human-readable number for display, or a fallback label    |

To change wording, edit that file — every button updates together.

---

## Page map

**Shared**
`/` · `/about` · `/admissions` · `/news` · `/news/[slug]` · `/gallery` · `/contact` · `/privacy` · `not-found`

**Morning School**
`/school` · `/school/academics` · `/school/classes` · `/school/teachers` · `/school/admissions` · `/school/calendar` · `/school/facilities`

**Evening Madrasah**
`/madrasah` · `/madrasah/programmes` · `/madrasah/quran` · `/madrasah/hifz` · `/madrasah/tajweed` · `/madrasah/arabic` · `/madrasah/islamic-studies` · `/madrasah/teachers` · `/madrasah/admissions` · `/madrasah/schedule`

The five programme pages share one template, `src/components/sections/ProgrammeDetail.tsx`, driven by `getProgramme(slug)`. Add a programme to `src/data/madrasah.ts` and a matching route folder; the layout follows automatically.

`src/app/sitemap.ts` lists every published route — keep it in step when adding pages.

---

## Design system

Defined once in `src/app/globals.css`:

- **Palette** — pine `#123a2c`, pine-deep `#0b2a1f`, night `#071c15`, gold `#c6a15b`, gold-pale `#ebddbd`, paper `#fbf8f0`, sand `#eae1d0`.
- **School** — green on white with restrained gold accents, editorial serif headings, airy spacing.
- **Madrasah** — green on ivory with a subtle Islamic geometric motif (`GeoPattern`), deeper contrast, evening-toned panels.
- **Motion** — a shared `Reveal` component with `IntersectionObserver`, plus a `noscript` fallback so content is never hidden without JavaScript. All animation respects `prefers-reduced-motion`.
- **Accessibility** — visible two-tone focus rings, semantic landmarks, skip link, labelled tables and forms, keyboard-scrollable table regions, and a `prefers-reduced-motion` block. All pages pass axe with zero violations at desktop and mobile widths.

Gold is treated as a decorative accent only. Body text uses `--ink`, `--ink-soft` or `--muted`, which meet WCAG AA on paper, sand and ivory surfaces.

---

## Before launch — verify these facts

The build deliberately leaves unverified institutional detail to the administration rather than inventing it:

1. **`NEXT_PUBLIC_SITE_URL`** in `.env.local` and on the host.
2. **Institution name** — `DARS` / `دَرْس` is a working brand in `src/data/site.ts`.
3. **Campus address** — currently "Full address shared on enquiry".
4. **Fees** — never published; pages state that the schedule is shared directly by the office.
5. **Term dates and availability** — deferred to the administration rather than guessed.
6. **Teacher profiles** — empty until verified (see above).
7. **News notices** — review `src/data/updates.ts`; each entry is dated and should reflect real announcements.
8. **Social links** — blank by default and hidden when empty.

---

## Deploying

The project builds to static output and can be hosted anywhere that serves a Next.js app (Vercel, Netlify, Cloudflare, a Node server).

```bash
npm run build
npm run start
```

Set the same environment variables in the hosting dashboard. `NEXT_PUBLIC_SITE_URL` must be the real production origin so metadata and the sitemap are correct.
