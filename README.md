# Arcfield Group — commercial/industrial contractor template

Second template in the library. Where `business-template` (Ironbark
Electrical) is the **residential trade** archetype — warm accent, soft
cards, "call us today" — this is the **commercial B2B contractor**
archetype modelled on sites like ADCO Group: divisions instead of
services, a projects portfolio, HSEQ credentials, stats, and copy aimed
at builders/tender managers rather than homeowners.

## Pages

| File                | Purpose                                                        |
| ------------------- | -------------------------------------------------------------- |
| `index.html`        | Statement hero, divisions index, featured projects, stats, HSEQ, clients, CTA |
| `capabilities.html` | The four divisions in detail + sectors served                   |
| `projects.html`     | Filterable portfolio grid (JS category filter)                  |
| `about.html`        | Story, milestones timeline, values, HSEQ (`#hseq`), careers CTA |
| `contact.html`      | Tender enquiry form (static demo) + office/credential details   |

## Design language (vs template 1)

| —          | Ironbark (template 1)      | Arcfield (this one)              |
| ---------- | -------------------------- | -------------------------------- |
| Palette    | Navy + amber, white bg     | Ink black + signal red, alternating dark/light bands |
| Corners    | 12px radius, soft shadows  | Zero radius, 1px keylines        |
| Type       | Inter everywhere           | Barlow Condensed uppercase display + Barlow body |
| Sections   | Card grids                 | Numbered rows, keyline grids, stat rails |
| Audience   | Homeowners (B2C)           | Builders / tender managers (B2B) |

Rebrand the same way: all colours/fonts are custom properties at the
top of `css/styles.css`. The duotone project "photos" are pure CSS
(`.ph--steel` etc.) — swap each for a real `<img>` when photography
exists.

## New JS patterns (beyond template 1)

- **Animated counters** — `data-count` + IntersectionObserver +
  `requestAnimationFrame` with a cubic ease-out.
- **Category filtering** — `data-filter` buttons vs `data-category`
  tiles; pure class toggling, no framework.

## Run locally

```
python -m http.server 8124 -d .
```

then open <http://localhost:8124>. (No build step — plain HTML/CSS/JS.)

## Going live checklist

- Replace duotone `.ph` blocks with real project photography
- Point the contact form at Formspree/Netlify Forms (note in `contact.html` + `js/main.js`)
- Replace fictional licence/ABN/client names
- Add favicon + Open Graph image
