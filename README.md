# Wyze-style Security System Builder

A React + Vite recreation of the 4-step "choose your cameras / plan / sensors /
extra protection" builder shown in the Figma screenshots, with a live order
summary panel.

## Run it

```bash
npm install
npm run dev
```

Build for production with `npm run build` (outputs to `dist/`).

## Stack

- **React 19 + Vite**
- **Tailwind CSS v4**, wired in via `@tailwindcss/vite` (no separate config
  file needed — theme tokens live in `src/index.css` under `@theme`).
- **Fonts:** Manrope (display/headings) + Inter (body/UI), bundled locally via
  `@fontsource` — no external font requests at runtime.
- **Icons:** `lucide-react` for UI icons (chevrons, plus/minus, step icons).

### Design tokens

Colors and fonts are defined once in `src/index.css`:

```css
@theme {
  --color-bg: #F3F1FB;
  --color-accent: #5B2EFF;
  --color-accent-soft: #EFEAFF;
  --color-accent-strong: #4620DB;
  --color-sale: #E14D4D;
  --color-free: #1E9E6B;
  --font-display: 'Manrope', ui-sans-serif, sans-serif;
  --font-sans: 'Inter', ui-sans-serif, system-ui, sans-serif;
  /* ...plus ink/panel/border tones */
}
```

Tailwind turns these into ordinary utilities — `bg-accent`, `text-sale`,
`border-panel-border`, `font-display`, etc. — so every component is styled
with utility classes directly in JSX; there are no more per-component `.css`
files.

## About the product images

I didn't have network access to pull real Wyze product photography, so each
camera/sensor/accessory uses a small stylized SVG illustration
(`src/components/icons/ProductIcons.jsx`) instead of a photo — same layout and
proportions as the real cards, just simplified art.

To swap in real photos:

1. Drop image files (e.g. `cam-v4.png`) into `src/assets/products/`.
2. In `src/data/systemData.js`, add an `image: '/src/assets/products/cam-v4.png'`
   field to each item.
3. In `CameraCard.jsx` / `ReviewPanel.jsx` / `SimpleProductRow.jsx`, render
   `<img src={camera.image} alt={camera.name} />` instead of the `<Icon />`
   component when `image` is present.

## Structure

```
src/
  components/
    icons/ProductIcons.jsx   # placeholder product art
    CameraCard.jsx           # step 1 product card (colors, qty, price)
    QtyStepper.jsx           # shared +/- quantity control
    StepAccordion.jsx        # collapsible "STEP N OF 4" section
    SimpleProductRow.jsx     # list row used in steps 3 & 4
    ReviewPanel.jsx          # sticky order summary + checkout
    GuaranteeBadge.jsx       # scalloped "100%" seal
  data/systemData.js         # all product/plan/pricing data — edit here
  App.jsx                    # page layout + state (quantities, open step)
```

All prices, quantities, and totals are wired to real state — adjusting a
quantity anywhere (card grid or summary panel) recalculates the order summary
and savings live.
