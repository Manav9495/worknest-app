<!-- MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. -->
# WorkNest App (Web / PWA)


> **Owned by [Manav Portfolio](https://manavportfolio.in)** — published under the
> manavportfolio.in domain. Personal project by Manav Tyagi. Educational and
> inspirational viewing is welcome; any other use requires prior written
> permission — contact [contact@manavportfolio.in](mailto:contact@manavportfolio.in) first.

> **Property of [manavportfolio.in](https://manavportfolio.in)** · Designed and built by Manav Tyagi.

> **Skills:** managed from the central book `MP-Design-Rull-Book` — the source of truth for every skill. Don't edit `skills/` here; update the book and run `node scripts/sync-skills.mjs --apply`.

![WorkNest app home screen](screenshots/app.png)

![Space-type carousel and spaces picked for you](screenshots/app-spaces.png)

![Find your space search sheet](screenshots/app-search.png)

![Space detail screen](screenshots/app-detail.png)

![Nearby spaces map](screenshots/app-nearby.png)

Sized for **iPhone 17 Pro (402 × 874)**. On desktop/tablet browsers the app is presented inside a device frame (bezel, side buttons, status bar + Dynamic Island) with the screen scrolling inside the frame; on a real phone it runs full-screen with no frame.

The mobile web app for WorkNest. It runs in any modern iOS/Android browser today and can be **installed to the home screen** (Add to Home Screen / Install app) with its own icon, standalone display mode and offline caching via the service worker.

## Run it (recommended: serve the whole Projects folder)

Serving the parent `Projects` folder keeps this app and the `WorkNest` website on the same origin, so logins and bookings (stored in `localStorage`: `worknest_user`, `worknest_bookings`) are shared between the app and the website.

```bash
cd "/Users/manavtyagi/Documents/Manav Folder/Projects"
python3 -m http.server 8000
```

- App: http://localhost:8000/worknest-app/
- Website: http://localhost:8000/WorkNest/

On a phone on the same network, open the app URL in Safari/Chrome and use **Add to Home Screen** (iOS Safari) or **Install app** (Android Chrome). HTTPS is required for install prompts/service workers in production (localhost counts as secure).

## Features

Redesigned from the [WorkNest website](https://github.com/Manav9495/WorkNest) — same design tokens (Fraunces + Plus Jakarta Sans, pine/teal/amber on cream) and components, adapted to the mobile app shell:

- Home (main screen: original layout inspired by the supplied reference, not a copy of it): Dashboard header with city selector, search and amber bell; pine editorial hero with headline, integrated search pill (opens the search modal) and stats row; soft-tint quick actions (New Booking, My Passes, Invoices, Support); photo bento grid of space types (tap opens that type's individual category screen — hero, stats, spaces, features and search/book-tour actions, with switcher chips for the other types); filterable "Spaces picked for you" horizontal cards with a staggered photo gallery strip; ticket-style Up Next card driven by your next confirmed booking (date box, Navigate/Details, dots; empty state when you have none); then a native-style Help & support FAQ list (app patterns only — no website footer, testimonials or marketing sections). Search (space type tabs + destination + pass) lives in a floating inset sheet over the dimmed home screen, opened from the header search, the hero search pill, New Booking and the centre Book button, and opens the matching space pre-configured. Bottom bar is a floating white pill with a sage active-tab pill and a solid amber centre Book circle
- Space detail (individual space screen, tabbed — About / Gallery / Equipment / Reviews / Location — using the supplied warehouse reference screens for information structure only, in WorkNest's own design): hero-first header (floating back/share controls, category/rating/feature pills on the image) and an icon segmented sticky tab bar, with list-style specs/amenities on cream; About with description, quick-fact cards, Quick specs table, amenities (workspace, pass, add-ons and billing are chosen on the booking page); Gallery with caption search, tag filters, staggered grid and a full lightbox (prev/next, counter, thumbnails); Equipment with search, category filters, status pills (Available/In use/Maintenance), spec chips and Reserve toggling — per-sub-type equipment lists — different for every Conference Room, Hot Desk, Cold Storage, Recording Studio… — that act as bookable add-ons: adding equipment opens the variant sheet (Standard/Plus/Premium) and the chosen variant joins the booking bill; Reviews with rating summary and distribution bars, Most recent/Highest/With photos filters, helpful voting, report and a working write-a-review form; Location with address, live map + Directions, getting-there/parking/hours rows and nearest WorkNest spaces with real distances. A sticky Starting-at/Book now bar sits at the bottom of the detail screen and opens the dedicated booking page (space summary, workspace/pass/date/duration selection, add-ons, billing summary and the same demo payment flow); the detail About tab shows services/add-ons as tappable info rows that jump straight to that booking page. Confirmation screen (date/time info bar, space card with type/size tiles, View booking details sheet, Go back to home) and a Billing & invoice screen (invoice number, from/bill-to, booking summary, itemised breakdown incl. coupon/wallet lines, Share and Download) complete the flow. Demo payment with both outcomes: totals up to ₹50,000 confirm instantly (booking saved, user auto-logged-in); above that, a decline message offers a smaller plan retry
- Demo payment with both outcomes: totals up to ₹50,000 confirm instantly (booking saved, user auto-logged-in); above that, a decline message offers a smaller plan retry
- Confirmation card with booking ref and location link; Bookings tab lists every saved booking with an in-app details sheet (no links out to the website); Profile tab with demo login/logout (login card from the website profile page), stats and total spent

## Skills

59 skills are installed in `./skills/`, copied from [Manav9495/MP-Design-Rull-Book](https://github.com/Manav9495/MP-Design-Rull-Book) (local clone `../MP-Design-Rull-Book/`, commit `f91c3e2`): the nine `21st-*` skills, `apple-design`, `astryx`, `hallmark`, `unslop`, `gravitas`, `hairline-adopt/create`, and the `seo-*` family (`skills-lock.json` kept for provenance). Load any by mentioning `@<id>` in a prompt (e.g. `@hallmark redesign`, `@gravitas`). To refresh, re-copy `skills/` from that repo after `git pull` there.

New skills and updates are added to `skills/` first, then synced into the main rule book, [MP-Design-Rull-Book](https://github.com/Manav9495/MP-Design-Rull-Book).

## Going native later

This codebase is the fastest path to true iOS/Android store apps:

1. **Capacitor (fastest):** wrap this exact HTML/CSS/JS in a native shell (`npx cap add ios/android`), add store signing, and ship to the App Store / Google Play. No UI rewrite needed; add native plugins (push, payments, maps) as needed.
2. **React Native / Flutter (full rewrite):** rebuild the same screens natively for the best performance and platform features, reusing the design system and (future) backend API.

Either way, a real backend (auth, payments, bookings API) would replace the current `localStorage` demo storage before production.

## Licences

This repository is **mixed-license and source-available** - it is not open source.
The root [`LICENSE`](LICENSE) is the primary project licence (PolyForm Noncommercial 1.0.0); other Manav
Portfolio licences apply only to the content types described below, and
third-party material always keeps its original licence.

| Licence | How it applies to this project | Details |
| --- | --- | --- |
| ManavPortfolio Proprietary | Screens, flows, branding and copy in this repository are Manav Portfolio property. Educational and inspirational viewing is welcome; copying, redistribution or commercial reuse requires prior written permission. | [licensing-proprietary](https://manavportfolio.in/licensing-proprietary.html) |
| PolyForm Noncommercial | The website/application code in this repository may be run, copied and modified for noncommercial purposes. Commercial use requires prior written permission. | [licensing-polyform](https://manavportfolio.in/licensing-polyform.html) |
| CC BY-NC 4.0 | Applies to Manav Tyagi's original skill instructions and prompt collections; imported third-party skills keep their own licences (see THIRD-PARTY-NOTICES.md). | [licensing-cc-by-nc](https://manavportfolio.in/licensing-cc-by-nc.html) |
| CC BY-NC-ND 4.0 | Reference only — applies to original illustrations if any are added to this repository. | [licensing-cc-by-nc-nd](https://manavportfolio.in/licensing-cc-by-nc-nd.html) |

- Imported skills, libraries, fonts, icons and images keep their upstream licences
  and attribution - see [`THIRD-PARTY-NOTICES.md`](THIRD-PARTY-NOTICES.md).
- Skills are synced from the central
  [Manav Design Rule Book](https://github.com/Manav9495/MP-Design-Rull-Book);
  see [`RULE-BOOK.md`](RULE-BOOK.md).

For licensing or collaboration enquiries, write to
[contact@manavportfolio.in](mailto:contact@manavportfolio.in).

Copyright (c) 2026 Manav Tyagi · [manavportfolio.in](https://manavportfolio.in) · contact@manavportfolio.in

