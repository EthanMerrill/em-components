# ethan-components

Components I use across my web projects. For now that's one: `SignatureFooter`, a footer that signs each site and links to my other projects.

The links are plain `<a href>` tags with each project's name as the link text, so search engines can follow them. On sites that render on the server or at build time (Next, Astro, the HTML snippet below) they are in the page's HTML from the start.

## Install

```bash
npm install ethan-components
```

React 18 or newer is a peer dependency. The footer carries its own scoped styles, so there's no CSS file to import.

## Use it

### React or Next

```tsx
import { SignatureFooter } from "ethan-components";

<SignatureFooter currentSite="therecipesonly.com" />
```

`currentSite` leaves the site you're on out of the list.

### Astro

Astro renders React components to static HTML at build time, so no `client:` directive is needed:

```astro
---
import { SignatureFooter } from "ethan-components";
---
<SignatureFooter currentSite="racewisesailing.com" />
```

If the layout already wraps it in a `<footer>`, pass `as="div"` so the footers don't nest.

### Webflow, plain HTML and anything else

`npm run build` also writes the footer as ready-made HTML:

- `dist/footer.html`: the full footer
- `dist/footer-compact.html`: the one-row version

Paste either one into an Embed element (Webflow) or just before `</body>`. Delete the `<li>` for the site you paste it into. After the package is published, the same files are on jsDelivr, for example `https://cdn.jsdelivr.net/npm/ethan-components@1.2.0/dist/footer.html`.

## Options

| Prop | Default | What it does |
| --- | --- | --- |
| `currentSite` | none | Host name or URL of the site the footer is on; that site is left out of the list |
| `theme` | `"auto"` | `"auto"` follows the visitor's light or dark setting; also `"light"`, `"dark"`, and `"inherit"` (transparent background, page's text color) |
| `variant` | `"full"` | `"compact"` is one slim row without descriptions, for app-like pages |
| `as` | `"footer"` | Use `"div"` inside an existing `<footer>` |
| `backgroundColor`, `fontColor`, `accentColor` | none | Quick color overrides (empty strings are ignored, so older calls still work) |
| `sites`, `extraSites`, `socialLinks` | built in | Replace or add to the links |
| `className`, `style` | none | Passed to the outer element |

## Theming

Set any of these CSS custom properties on the footer or on a parent such as `:root`:

```css
:root {
  --emf-bg: #0b1020;      /* background */
  --emf-fg: #e8ecf6;      /* text */
  --emf-accent: #7dd3fc;  /* link hover and focus */
  --emf-muted: #9aa3b8;   /* secondary text, defaults to a faded --emf-fg */
  --emf-border: #1f2940;  /* divider lines, defaults to a faint --emf-fg */
  --emf-font: "Inter", sans-serif; /* defaults to the page's font */
  --emf-max-width: 64rem; /* width of the content column */
}
```

All selectors are scoped under `.emf`, and link styles are specific enough to win over a site's global `a { ... }` rules.

## Adding or changing a project

Edit the list in `src/components/footerData.ts`, bump the version, and publish. Each site picks up the change the next time it updates the package and builds.

## Moving a site over from `ethan-common-components`

The Recipes Only, What Genre Is This and the sailboat races site import `SignatureFooter` from `ethan-common-components`. To switch one:

1. `npm install ethan-components` and `npm uninstall ethan-common-components`
2. Change the import to `import { SignatureFooter } from "ethan-components";`
3. Add `currentSite="..."` and, inside an existing `<footer>`, `as="div"`

The old `backgroundColor` and `fontColor` props still work.

## Develop

```bash
npm install
npm run dev     # preview page with every theme and variant
npm run build   # library bundle, types, and the HTML snippets
```
