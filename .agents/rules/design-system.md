# EstateSync Design System & UI/UX Contract (Tailwind v3 + Inertia/React)

## 1. Brand Aesthetic & Visual Direction
- **Vibe:** Modern Architectural PropTech & FinTech (think Linear's precision + Mercury's financial clarity). High-contrast, disciplined, zero generic AI gradients or rainbow icon soup.
- **Core Rule:** Spend boldness in ONE place per view (e.g., an obsidian high-contrast hero preview, active primary CTA, or key occupancy/revenue metric). Keep everything around it quiet, spacious, and disciplined.
- **No Tailwind v4 syntax:** This repo uses **Tailwind CSS v3** (`@tailwind base/components/utilities`). Never write `@import "tailwindcss"` or custom `@theme` blocks.

## 2. Color Palette (Strict Token Discipline)
Use **`slate-*`** exclusively across the entire app (never mix `gray-*` and `slate-*`).

- **Primary Canvas (Light Workspace & Landing):** `bg-[#FAFBFD]` or `bg-slate-50`
- **Elevated Surface (Cards, Modals, Inputs):** `bg-white` with `border border-slate-200/80`
- **Architectural Dark Surface (Sidebar, Dark CTA Banner, Popular Pricing Card, Code/Preview Frames):** `bg-slate-950` (`#020617`) or `bg-[#0B0F14]` with `border border-white/10` and `text-slate-100`
- **Primary Ink:** `text-slate-950` (headings), `text-slate-600` (body), `text-slate-500` (captions/meta)
- **Primary Brand Accent — Verified Emerald:**
  - Light surfaces: `bg-emerald-600 hover:bg-emerald-700 text-white` (primary actions) or `bg-slate-950 hover:bg-emerald-600 text-white` (high-contrast landing CTAs)
  - Subtle accents/badges: `bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20`
  - Dark surfaces: `text-emerald-400` and `bg-emerald-500/15 ring-1 ring-emerald-500/30`
- **Secondary Accent (Strict Functional Use Only):**
  - Pending / Maintenance / Warning: `amber-600` / `bg-amber-50` / `ring-amber-600/20`
  - Overdue / Destructive / Error: `rose-600` / `bg-rose-50` / `ring-rose-600/20`
  - Neutral / Vacant / Info: `slate-600` / `bg-slate-100`
- **Banned:** Never use purple/indigo gradients, neon drop shadows, or 6 different random pastel colors across feature cards. Feature icons must use a unified neutral or obsidian/emerald treatment (`bg-slate-100 text-slate-900 group-hover:bg-emerald-600 group-hover:text-white`).

## 3. Typography & Financial Formatting
- **Hierarchy:** Tight display tracking (`tracking-tight font-bold` or `font-extrabold`) on headings; clean `leading-relaxed` on body text. Section eyebrows use `text-xs font-semibold uppercase tracking-[0.14em] text-emerald-700`.
- **Numbers & Currency (Mandatory):** Every Naira figure (`₦`), unit count, occupancy percentage, and table metric MUST use `tabular-nums` so columns align vertically. Format Nigerian currency cleanly (e.g., `₦24,900`, `₦1,450,000`).

## 4. Geometry, Spacing & Iconography
- **Single Icon Library:** Standardize on **`lucide-react`** (`strokeWidth={1.75}` for UI, `w-4 h-4` in buttons/tables, `w-5 h-5` in nav/cards). Migrate legacy `@heroicons/react` usages when touching older landing components.
- **Unified Border Radius:**
  - Buttons, inputs, selects, nav items: `rounded-lg` (app dashboard) or `rounded-xl` (landing/onboarding). Avoid mixing `rounded-full` CTAs with `rounded-xl` buttons—reserve `rounded-full` strictly for status pills and avatars.
  - Cards & modals: `rounded-2xl`
  - Large featured banners: `rounded-3xl`
- **Borders over heavy shadows:** Prefer crisp `border border-slate-200/80 shadow-xs` (or `shadow-sm`) instead of blurry `shadow-xl` everywhere.

## 5. Landing Page Visual Polish Rules
- **No blank `<img src="" />` tags:** Until real product screenshots exist, build crisp, realistic **coded UI preview cards** (using dark obsidian/white EstateSync mini-dashboards showing realistic Nigerian estate data: e.g., *Lekki Gardens Phase 2*, *94% Occupied*, *₦4.2M Rent Collected*, *Active Gate Pass #ES-409*) so the Hero and Overview sections immediately impress visitors.
- **Visual Rhythm:** Alternate section contrast deliberately—don't stack 5 flat white/light-gray blocks in a row. Use an **Obsidian (`bg-slate-950`)** container for the Popular pricing card and final CTA banner to anchor the page visually.
- **Navigation:** Always use Inertia `<Link>` for internal routes (`route('login')`, `route('register')`), never `<a href="#">`.

## 6. App Dashboard & Operational UX Rules
- **Layout Shell:** Fixed dark obsidian sidebar (`w-64 bg-slate-950 text-slate-300`, active link highlighted with `bg-white/10 text-white` + `emerald-400` icon) paired with a clean sticky top bar (`h-16 bg-white/80 backdrop-blur border-b border-slate-200`) and `bg-slate-50` workspace canvas.
- **Data Density:** Operational tables (Units, Tenancies, Invoices, Gate Passes, Maintenance) use compact row padding (`py-3 px-4`), sticky headers (`text-xs font-semibold uppercase tracking-wider text-slate-500`), subtle row hover (`hover:bg-slate-50/80`), and right-aligned `tabular-nums` amounts.
- **Mandatory States:** Every data view and form MUST include:
  1. **Empty state** with an icon, plain explanation, and a single primary CTA (`Add First Unit`, not `Submit`).
  2. **Processing state** on buttons (`disabled={processing}` + clear verb like `Saving Unit...`).
  3. **Inline Laravel validation errors** below each input (`text-xs font-medium text-rose-600 mt-1.5`).
  4. **Mobile responsiveness** (stacked grids, collapsible sidebar drawer, horizontal scroll wrapper on wide tables).
  5. **Keyboard accessibility:** Visible focus rings (`focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2`) on every interactive element.