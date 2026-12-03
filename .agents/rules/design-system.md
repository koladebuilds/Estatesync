# EstateSync Design System & UI/UX Contract (Tailwind v3 + Inertia/React)

## 1. Brand Aesthetic & Visual Direction
- **Vibe:** Modern Architectural PropTech & FinTech (think Linear's precision + Mercury's financial clarity). High-contrast, disciplined, zero generic AI gradients or rainbow icon soup.
- **Core Rule:** Spend boldness in ONE place per view (e.g., an obsidian high-contrast hero preview, active primary CTA, or key occupancy/revenue metric). Keep everything around it quiet, spacious, and disciplined.
- **No Tailwind v4 syntax:** This repo uses **Tailwind CSS v3** (`@tailwind base/components/utilities`). Never write `@import "tailwindcss"` or custom `@theme` blocks.

## 2. Dual-Theme Semantic Color System (Zero Blue-Tinted Slate)
Never use `slate-*`, `gray-*`, `blue-*`, `indigo-*`, or `purple-*` for layout surfaces, text, or brand buttons.
Always use the semantic tokens defined in `resources/css/app.css` and `tailwind.config.js` so every screen works automatically in **Light Mode (Crisp Alabaster & Matte Charcoal)** and **Dark Mode (Matte Obsidian & Crisp Ivory)** without `dark:` class spam:

- **Page Canvas:** `bg-canvas`
- **Cards, Inputs, Modals, Tables:** `bg-surface border border-line`
- **Subtle Containers, Hover States, Table Headers:** `bg-surface-muted`
- **Primary & Secondary Text:** `text-ink` (headings/primary) and `text-ink-muted` (body/captions)
- **Primary CTA Buttons:** `bg-brand hover:bg-brand-hover text-brand-ink` (Matte Charcoal in Light Mode, Warm Ivory in Dark Mode)
- **Secondary Buttons:** `bg-surface hover:bg-surface-muted text-ink border border-line` (or `bg-surface-muted hover:bg-line/70 text-ink border border-line`)
- **Editorial Accents (Eyebrows, Badges, Popular Ring):** `text-brass`, `bg-brass/10`, `ring-brass/30`
- **High-Contrast Anchor Blocks (Popular Pricing Tier, Final CTA Banner):** `bg-anchor text-anchor-ink` with muted text `text-anchor-muted` and `border border-brass/25`. Buttons inside `bg-anchor` cards MUST use `bg-anchor-ink text-anchor hover:opacity-90` so contrast holds in both Light and Dark modes.
- **Data-Only Status Colors (Strict Functional Use):**
  - Paid / Occupied / Verified: `text-signal`, `bg-signal/10`, `ring-signal/25`
  - Pending / Maintenance: `text-amber-600 dark:text-amber-400`, `bg-amber-500/10`
  - Overdue / Destructive / Validation Errors: `text-rose-600 dark:text-rose-400`, `bg-rose-500/10`

## 3. Typography & Financial Formatting
- **Font Families:**
  - `font-display` (`Plus Jakarta Sans`): Applied automatically to `h1`–`h4` with `tracking-tight`. Never use `font-extrabold` above `700` on smaller card titles (`h3`/`h4`); reserve `700`–`800` for Hero/section display headlines.
  - `font-sans` (`Inter`): Default for all body copy, forms, buttons, and table cells.
  - `font-mono` (`JetBrains Mono`): Use for Gate Pass codes (`#ES-409`), Unit identifiers (`BLK-A / 04`), and small uppercase metadata badges.
- **Numbers & Currency (Mandatory):** Every Naira figure (`₦`), occupancy percentage, and financial column MUST include `tabular-nums`.

## 4. Geometry, Spacing & Iconography
- **Single Icon Library:** Standardize on **`lucide-react`** (`strokeWidth={1.75}` for UI, `w-4 h-4` in buttons/tables, `w-5 h-5` in nav/cards). Migrate legacy `@heroicons/react` usages when touching older landing components.
- **Unified Border Radius:**
  - Buttons, inputs, selects, nav items: `rounded-lg` (app dashboard) or `rounded-xl` (landing/onboarding). Avoid mixing `rounded-full` CTAs with `rounded-xl` buttons—reserve `rounded-full` strictly for status pills and avatars.
  - Cards & modals: `rounded-2xl`
  - Large featured banners: `rounded-3xl`
- **Borders over heavy shadows:** Prefer crisp `border border-line shadow-sm` instead of blurry `shadow-xl` everywhere.

## 5. Landing Page Visual Polish Rules
- **No blank `<img src="" />` tags:** Until real product screenshots exist, build crisp, realistic **coded UI preview cards** (using adaptive `bg-surface` / `bg-surface-muted` EstateSync mini-dashboards showing realistic Nigerian estate data: e.g., *Lekki Gardens Phase 2*, *94.2% Occupied*, *₦4,850,000 Rent Collected*, *Active Gate Pass #ES-409*) so the Hero and Overview sections immediately impress visitors.
- **Visual Rhythm:** Alternate section contrast deliberately (`bg-canvas` / `bg-surface-muted/50` / `bg-surface`)—don't stack 5 flat blocks in a row. Use `bg-anchor` (`border-brass/25`) for the Popular pricing card and final CTA banner to anchor the page visually in both themes.
- **Navigation:** Always use Inertia `<Link>` for internal routes (`route('login')`, `route('register')`), never `<a href="#">`.

## 6. App Dashboard & Operational UX Rules
- **Layout Shell:** Fixed anchor sidebar (`w-64 bg-anchor text-anchor-muted`, active link highlighted with `bg-anchor-ink/10 text-anchor-ink` + `text-brass` icon) paired with a clean sticky top bar (`h-16 bg-surface/90 backdrop-blur border-b border-line`) and `bg-canvas` workspace canvas.
- **Data Density:** Operational tables (Units, Tenancies, Invoices, Gate Passes, Maintenance) use compact row padding (`py-3 px-4`), sticky headers (`text-xs font-mono font-semibold uppercase tracking-wider text-ink-muted`), subtle row hover (`hover:bg-surface-muted/50`), and right-aligned `tabular-nums` amounts.
- **Mandatory States:** Every data view and form MUST include:
  1. **Empty state** with an icon, plain explanation, and a single primary CTA (`Add First Unit`, not `Submit`).
  2. **Processing state** on buttons (`disabled={processing}` + clear verb like `Saving Unit...`).
  3. **Inline Laravel validation errors** below each input (`text-xs font-medium text-rose-600 dark:text-rose-400 mt-1.5`).
  4. **Mobile responsiveness** (stacked grids, collapsible sidebar drawer, horizontal scroll wrapper on wide tables).
  5. **Keyboard accessibility:** Visible focus rings (`focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2`) on every interactive element.