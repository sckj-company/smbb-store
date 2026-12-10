/**
 * SMBB Admin branding.
 *
 * Medusa has no official admin logo/theme setting, so the branding is applied
 * through the admin Vite config:
 * - `transformIndexHtml` replaces the placeholder favicon and injects the CSS.
 * - The CSS overrides the design tokens (brand blue + a calmer neutral palette)
 *   and swaps the stock Medusa marks on the auth pages and the sidebar store
 *   header for the SMBB logo.
 *
 * The logo is served by the backend at `/static/logo.png`.
 */

const LOGO_URL = "/static/logo.png"

const SMBB_ADMIN_CSS = `
/* --------------------------------------------------------------------------
   Design tokens
   Brand → interactive controls; neutrals → surfaces, borders and text.
   -------------------------------------------------------------------------- */
:root {
  /* Brand (interactive) */
  --bg-interactive: #0e68d6 !important;
  --bg-interactive-hover: #0b51ac !important;
  --bg-highlight: #eef5fe !important;
  --bg-highlight-hover: #dbeafe !important;
  --border-interactive: #0e68d6 !important;
  --fg-interactive: #0e68d6 !important;
  --fg-interactive-hover: #0b51ac !important;
  --button-inverted: #0e68d6 !important;
  --button-inverted-hover: #0b51ac !important;
  --button-inverted-pressed: #0a4a9b !important;
  --borders-focus: 0 0 0 1px #ffffff, 0 0 0 3px rgba(14, 104, 214, 0.55) !important;
  --buttons-inverted-focus: 0 0.75px 0 0 rgba(255, 255, 255, 0.2) inset,
    0 1px 2px 0 rgba(11, 81, 172, 0.4), 0 0 0 1px #0e68d6,
    0 0 0 2px #ffffff, 0 0 0 4px rgba(14, 104, 214, 0.55) !important;

  /* Neutral surfaces — cool, low-contrast greys */
  --bg-base: #ffffff !important;
  --bg-base-hover: #f6f8fc !important;
  --bg-base-pressed: #eef2f8 !important;
  --bg-subtle: #f6f8fc !important;
  --bg-subtle-hover: #eef2f8 !important;
  --bg-subtle-pressed: #e5ebf4 !important;
  --bg-component: #f8fafc !important;
  --bg-component-hover: #f1f5f9 !important;
  --bg-component-pressed: #e8eef6 !important;
  --bg-field: #f8fafc !important;
  --bg-field-hover: #f1f5f9 !important;
  --bg-field-component: #ffffff !important;
  --bg-field-component-hover: #f8fafc !important;

  /* Borders + text */
  --border-base: #e6eaf1 !important;
  --border-strong: #d7dee9 !important;
  --fg-base: #1a2434 !important;
  --fg-subtle: #5c697e !important;
  --fg-muted: #7b879a !important;

  /* Softer, layered elevation for cards and neutral buttons */
  --elevation-card-rest: 0 1px 2px rgba(16, 24, 40, 0.04),
    0 1px 3px rgba(16, 24, 40, 0.05) !important;
  --elevation-card-hover: 0 12px 24px -12px rgba(16, 24, 40, 0.18),
    0 4px 8px -4px rgba(16, 24, 40, 0.08) !important;
  --borders-base: 0 1px 2px rgba(16, 24, 40, 0.04),
    0 0 0 1px #e6eaf1 !important;
  --buttons-neutral: 0 1px 2px rgba(16, 24, 40, 0.05),
    0 0 0 1px #e2e8f0 !important;
}

/* --------------------------------------------------------------------------
   Base
   -------------------------------------------------------------------------- */
html {
  color-scheme: light;
  scroll-behavior: smooth;
}

body {
  background: #f5f7fb;
  color: #1a2434;
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont,
    "Segoe UI", sans-serif;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}

h1,
h2,
h3,
h4 {
  letter-spacing: -0.012em;
}

button,
a,
input,
select,
textarea {
  transition-duration: 160ms;
}

:focus-visible {
  outline: 2px solid #0e68d6;
  outline-offset: 2px;
}

::selection {
  background: rgba(14, 104, 214, 0.16);
  color: #0e1a2b;
}

::placeholder {
  color: #9aa5b8 !important;
  opacity: 1;
}

/* Slim, unobtrusive scrollbars */
* {
  scrollbar-width: thin;
  scrollbar-color: #c6d0e0 transparent;
}

*::-webkit-scrollbar {
  width: 10px;
  height: 10px;
}

*::-webkit-scrollbar-track {
  background: transparent;
}

*::-webkit-scrollbar-thumb {
  background-color: #c6d0e0;
  border: 2px solid transparent;
  border-radius: 9999px;
  background-clip: content-box;
}

*::-webkit-scrollbar-thumb:hover {
  background-color: #9aa8bf;
}

/* --------------------------------------------------------------------------
   Shell: sidebar, top bar and page surface
   -------------------------------------------------------------------------- */
aside {
  border-right-color: #e7ebf2 !important;
  background-color: #ffffff;
  box-shadow: 1px 0 0 rgba(16, 24, 40, 0.02);
}

main {
  background-color: #f5f7fb;
}

header {
  border-color: #e7ebf2 !important;
  background-color: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(12px);
  box-shadow: 0 1px 0 rgba(16, 24, 40, 0.04);
}

aside a {
  transition: color 160ms ease, background-color 160ms ease;
}

aside a:hover {
  color: #0b51ac;
}

/* --------------------------------------------------------------------------
   Tables
   -------------------------------------------------------------------------- */
table thead {
  background-color: #f7f9fc;
}

table thead th {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.045em;
  text-transform: uppercase;
  color: #67748b;
}

table tbody td {
  vertical-align: middle;
}

table tbody tr {
  border-color: #eef2f7;
  transition: background-color 160ms ease;
}

table tbody tr:hover {
  background-color: #f2f7fd;
}

/* --------------------------------------------------------------------------
   Logo swap
   -------------------------------------------------------------------------- */
div.min-h-dvh > div.m-4::before {
  content: "";
  display: block;
  width: 150px;
  height: 49px;
  margin-bottom: 1.5rem;
  background-image: url("${LOGO_URL}");
  background-position: center;
  background-repeat: no-repeat;
  background-size: contain;
}

div.min-h-dvh > div.m-4 > div:first-child {
  display: none !important;
}

aside .sticky > div.w-full.p-3 > button {
  display: flex !important;
  align-items: center !important;
  gap: 0.5rem !important;
}

aside .sticky > div.w-full.p-3 > button > span:first-child {
  width: 92px !important;
  height: 30px !important;
  flex: none !important;
  border-radius: 0 !important;
  background-color: transparent !important;
  background-image: url("${LOGO_URL}") !important;
  background-position: left center !important;
  background-repeat: no-repeat !important;
  background-size: contain !important;
  box-shadow: none !important;
  overflow: visible !important;
}

aside .sticky > div.w-full.p-3 > button > span:first-child > span {
  display: none !important;
}

aside .sticky > div.w-full.p-3 > button > div {
  display: none !important;
}

aside .sticky > div.w-full.p-3 > button > svg {
  margin-left: auto;
}

/* --------------------------------------------------------------------------
   Accessibility: respect reduced motion
   -------------------------------------------------------------------------- */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
`

const FAVICON_LINK = `<link rel="icon" type="image/png" href="${LOGO_URL}" />`

export function smbbAdminBranding() {
  return {
    name: "smbb-admin-branding",
    transformIndexHtml(html: string) {
      let refreshScriptIncluded = false

      return html
        .replace(
          /<script type="module">import \{ injectIntoGlobalHook \} from "[^"]*\/@react-refresh";[\s\S]*?<\/script>/g,
          (script) => {
            if (refreshScriptIncluded) return ""
            refreshScriptIncluded = true
            return script
          }
        )
        .replace(/<link rel="icon"[^>]*>/, FAVICON_LINK)
        .replace("</head>", `<style>${SMBB_ADMIN_CSS}</style></head>`)
    },
  }
}
