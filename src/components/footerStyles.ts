// Styles for SignatureFooter. They ship inside the component as a <style> tag,
// so the footer looks right on any stack (React, Next, Astro, a pasted HTML
// snippet) with no CSS import to wire up.
//
// Theme it by setting any of these custom properties on the footer or on an
// ancestor such as :root:
//   --emf-bg       background
//   --emf-fg       text color
//   --emf-muted    secondary text (defaults to a faded --emf-fg)
//   --emf-accent   link hover and focus color
//   --emf-border   divider lines (defaults to a faint --emf-fg)
//   --emf-font     font family (defaults to the page's font)
//   --emf-max-width  width of the content column (default 72rem)
//
// Every selector is scoped to .emf so the site's own styles are untouched, and
// links are styled with enough specificity to beat a site's global `a` rules.

export const footerCss = `
.emf {
  --_emf-bg: #f5f5f3;
  --_emf-fg: #1d1e20;
  --_emf-accent: #2456c9;
  box-sizing: border-box;
  width: 100%;
  margin: 0;
  padding: 2.5rem 1.25rem 1.5rem;
  background: var(--emf-bg, var(--_emf-bg));
  color: var(--emf-fg, var(--_emf-fg));
  font-family: var(--emf-font, inherit);
  font-size: 0.875rem;
  line-height: 1.5;
  text-align: left;
  border-top: 1px solid var(--emf-border, color-mix(in srgb, currentColor 12%, transparent));
}
.emf[data-theme="dark"] {
  --_emf-bg: #111214;
  --_emf-fg: #e9e9ea;
  --_emf-accent: #8fb3ff;
}
@media (prefers-color-scheme: dark) {
  .emf[data-theme="auto"] {
    --_emf-bg: #111214;
    --_emf-fg: #e9e9ea;
    --_emf-accent: #8fb3ff;
  }
}
.emf[data-theme="inherit"] {
  --_emf-bg: transparent;
  --_emf-fg: currentColor;
  --_emf-accent: currentColor;
}
.emf *, .emf *::before, .emf *::after { box-sizing: border-box; }
.emf p, .emf ul { margin: 0; padding: 0; }
.emf ul { list-style: none; }

.emf .emf-inner {
  max-width: var(--emf-max-width, 72rem);
  margin: 0 auto;
}
.emf .emf-top {
  display: grid;
  grid-template-columns: minmax(14rem, 1fr) minmax(0, 2.6fr);
  gap: 2rem 3rem;
}
.emf .emf-muted {
  color: inherit;
  color: var(--emf-muted, color-mix(in srgb, currentColor 66%, transparent));
}
.emf .emf-heading {
  margin-bottom: 0.75rem;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.emf a,
.emf a:visited {
  color: inherit;
  text-decoration: none;
  font-weight: inherit;
  background: none;
}
.emf a:hover { color: var(--emf-accent, var(--_emf-accent)); }
.emf a:focus-visible {
  outline: 2px solid var(--emf-accent, var(--_emf-accent));
  outline-offset: 2px;
  border-radius: 4px;
}

.emf .emf-name {
  display: inline-block;
  font-size: 1.0625rem;
  font-weight: 600;
  letter-spacing: -0.01em;
}
.emf .emf-tagline { margin-top: 0.375rem; max-width: 22rem; }

.emf .emf-social {
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;
}
.emf .emf-social a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.25rem;
  height: 2.25rem;
  border-radius: 999px;
  border: 1px solid var(--emf-border, color-mix(in srgb, currentColor 16%, transparent));
}
.emf .emf-social svg { width: 1rem; height: 1rem; fill: currentColor; display: block; }

.emf .emf-sites {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(13rem, 1fr));
  gap: 0.25rem 1rem;
}
.emf .emf-sites a {
  display: block;
  padding: 0.5rem 0.625rem;
  margin: 0 -0.625rem;
  border-radius: 0.5rem;
  transition: background-color 120ms ease;
}
.emf .emf-sites a:hover {
  color: inherit;
  background: color-mix(in srgb, currentColor 6%, transparent);
}
.emf .emf-sites a:hover .emf-site-name { color: var(--emf-accent, var(--_emf-accent)); }
.emf .emf-site-name { display: block; font-weight: 600; }
.emf .emf-site-desc { display: block; font-size: 0.8125rem; }

.emf .emf-bottom {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.5rem 1.5rem;
  margin-top: 2rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--emf-border, color-mix(in srgb, currentColor 12%, transparent));
  font-size: 0.8125rem;
}
.emf .emf-bottom a { text-decoration: underline; text-underline-offset: 2px; }

/* Compact: one slim row, for tools and app-like pages. */
.emf[data-variant="compact"] { padding: 1rem 1.25rem; font-size: 0.8125rem; }
.emf[data-variant="compact"] .emf-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem 1.5rem;
}
.emf[data-variant="compact"] .emf-sites {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 1.25rem;
}
.emf[data-variant="compact"] .emf-sites a { padding: 0.25rem 0; margin: 0; }
.emf[data-variant="compact"] .emf-sites a:hover { background: none; }
.emf[data-variant="compact"] .emf-site-name { font-weight: 500; }
.emf[data-variant="compact"] .emf-social { margin-top: 0; }
.emf[data-variant="compact"] .emf-social a { width: 2rem; height: 2rem; }

@media (max-width: 640px) {
  .emf { padding: 2rem 1rem 1.25rem; }
  .emf .emf-top { grid-template-columns: 1fr; gap: 1.75rem; }
  .emf .emf-sites { grid-template-columns: repeat(auto-fill, minmax(10rem, 1fr)); }
  .emf .emf-bottom { flex-direction: column; }
  .emf[data-variant="compact"] .emf-inner { flex-direction: column; align-items: flex-start; }
}

@media (prefers-reduced-motion: reduce) {
  .emf .emf-sites a { transition: none; }
}
`;
