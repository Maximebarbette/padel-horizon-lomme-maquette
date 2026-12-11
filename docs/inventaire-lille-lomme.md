# Padel Horizon Lille-Lomme — inventory of the current WordPress pages

11 December 2026 · read-only, from the 25 public pages listed in the padel repo (`src/data/lomme.mjs`).

The Lomme pages are still served by the old WordPress on padel-horizon.com (theme `padel-horizon`, page builder **Breakdance**, cache WP Rocket), next to the new Sucy site. All 25 addresses respond (200). There are 59 uploaded images, 2 forms, and Google Maps and Doinsport embeds.

## Lomme facts shown today (to confirm by the club)

- **Address:** 14 bis rue du château d'Isenghien, Lille (Lomme). Métro Saint-Philibert (line 2); Rocade Nord-Ouest (M652), exit Lomme / Kinepolis; free parking.
- **Contact:** 06 62 29 81 07 · rslomme@padel-horizon.com
- **Hours:** every day 9h – 23h, public holidays 9h – 23h, closed 25 December.
- **Facilities:** 12 padel courts + 2 single courts, panoramic; 2 badminton courts (Taraflex); 12 m ceiling height; 6 reversible air-con units; LED lighting.
- **Padel prices:** off-peak 10.50 € per session (Mon–Fri 9h–17h and 21h–23h, weekend 12h–23h), peak 15 € (Mon–Fri 18h–21h, weekend 9h–12h); 1 session = 1h30 per person; racket rental 3 €.
- **App:** "Padel Horizon Lomme" ([App Store](https://apps.apple.com/us/app/padel-horizon-lomme/id6771661568)), open link `padelhorizonlomme-link.doinsport.club`.

## Pages (25)

| Address | Page | Notes |
| --- | --- | --- |
| `/accueil2/` | Home | Facilities, app, partners; "Tournois", "Montées descentes", "Cours particuliers" all say **"A VENIR"** |
| `/le-club-2/` | Le club | 24 images |
| `/les-installations-2/` | Installations | Courts, changing rooms |
| `/le-club-house-2/` | Club house | Club house + pro shop |
| `/resthorizon-2/` | Rest'Horizon | Links to Sucy's `/resthorizon/` |
| `/evenementiel-2/` | Événementiel | |
| `/entreprises-2/` | Entreprises | CSE, partnerships, seminar, quote form; contact commercial@padel-horizon.com |
| `/la-salle-de-seminaire-2/` | Salle de séminaire | Links to Sucy's `/entreprises/` |
| `/padel-2-2/` | Padel | Links to Sucy's `/les-tarifs-padel/`, `/les-cours-de-padel/`, `/reservation/` |
| `/les-tarifs-padel-2/` | Tarifs padel | Lomme prices (above) |
| `/les-cours-de-padel-2/` | École de padel | Course e-mails to matthias@padel-horizon.com |
| `/cours-particuliers-2/` | Cours particuliers | |
| `/inscription-tournois-padel-2/` | Tournois | |
| `/montees-descentes-2/` | Montées descentes | |
| `/badminton2/` | Badminton | Links to Sucy's `/les-tarifs-badminton/` |
| `/les-tarifs-badminton-2/` | Tarifs badminton | |
| `/flechette/` | Fléchettes | |
| `/squash-2-2/` | Squash | Describes **Sucy** and **Paris 15e** squash, not Lomme |
| `/reservation-padel-horizon-2/` | Réserver | Embeds **padelhorizon.doinsport.club** (Sucy's booking space?) |
| `/comment-payer-en-ligne-2/` | Payer en ligne | |
| `/carte-cadeau-2/` | Carte cadeau | |
| `/carrieres-2/` | Carrières | Job offer + PDF job description |
| `/nous-trouver-2/` | Nous trouver | Address, hours, contact form, map |
| `/conditions-generales-de-ventes-2/` | CGV | 3,224 words |
| `/mentions-legales-2/` | Mentions légales | |

## Problems found on today's Lomme pages

- **Sucy contacts on every Lomme page:** the phone and e-mail icons in the social bar call **07 64 02 79 91** and write to **information@padel-horizon.com** (Sucy). The footer text says 06 62 29 81 07 / rslomme@.
- **Links into the Sucy site:** some Lomme pages send visitors to Sucy's tarifs, cours, réservation, CGV, Rest'Horizon, entreprises and badminton pages. Since 29 November these are the **new Sucy site**.
- **Booking embed:** the Lomme booking page embeds `padelhorizon.doinsport.club` (the Sucy Doinsport space?), while the Lomme app uses `padelhorizonlomme…`.
- **"-2" in titles and addresses:** browser and Google titles read "Accueil2", "Padel 2", "Montees descentes 2"…; addresses like `/padel-2-2/`.
- **Unfinished content:** "A VENIR" on the home page and in the licence e-mail banner; footer says "© 2015-2025"; the squash page isn't about Lomme.
- App Store / Google Play links mix the Sucy app (id1504081996) and the Lomme app (id6771661568).

## Rebuild in the padel repo (decided 11 December 2026)

- New pages only in `src/pages/lille-lomme/` (clean addresses `/lille-lomme/…`), one page per PR, preview on test.padel-horizon.com/lille-lomme/, only Yasser publishes.
- Switch `LOMME_ACTIVE` (`src/data/lomme-reglage.mjs`) is off: the new pages appear on the test site only; padel-horizon.com keeps the WordPress Lomme pages.
- The 25 WordPress addresses stay protected by the "Contrôle des pages de Lille-Lomme" check until the switch.
- **Switch day (Yasser):** `LOMME_ACTIVE = true`, plus a 301 redirect from each of the 25 old addresses to its new `/lille-lomme/…` page in `ovh/htaccess-bloc.txt` (uploaded to `www/.htaccess`), plus the Lomme links on the map of centres, footer and Aubagne page. Rollback = switch back to false and remove the redirects.
- Before the switch: a Lille-Lomme header and footer (today they show Sucy's), the 2 forms (entreprises quote, contact; receiving address to confirm).

## Questions for the club

- [ ] Confirm the Lomme facts above (address, phone, e-mail, hours, prices, courts).
- [ ] Which Doinsport booking link and which app are Lomme's?
- [ ] Should Lomme keep squash, fléchettes, Rest'Horizon, club house, seminar room pages? Which are real at Lomme?
- [ ] Tournois, montées descentes, cours particuliers: still "à venir"?
- [ ] Licence e-mail for Lomme (banner says "a venir").
- [ ] Which e-mail receives the Lomme forms?
