# CredAxis Landing Page

React + Vite landing page for CredAxis — a fintech credit intelligence platform.

## Tech Stack

- **React 18** — component-based UI
- **Vite 5** — fast dev server & bundler
- **Plain CSS** — per-component stylesheets with CSS custom properties

## Design System

| Token        | Value             |
| ------------ | ----------------- |
| Primary Blue | `#1a56db`         |
| Brand Navy   | `#0b1120`         |
| Accent Teal  | `#2dd4bf`         |
| Heading Font | Poppins (600/700) |
| Body Font    | Roboto (400/500)  |

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx / .css      — Fixed top navigation
│   ├── Hero.jsx / .css        — Dark hero with headline + badges
│   ├── Features.jsx / .css    — 3-column feature cards
│   ├── Stats.jsx / .css       — Trust stats (500+, 2M+, 35%)
│   ├── Product.jsx / .css     — Dashboard section with tabs
│   ├── Testimonial.jsx / .css — Video + quote block
│   ├── CTA.jsx / .css         — Call to action with image
│   ├── FAQ.jsx / .css         — Accordion FAQ
│   └── Footer.jsx / .css      — Dark multi-column footer
├── App.jsx                    — Root component
├── main.jsx                   — Entry point
└── index.css                  — Global styles + design tokens
```

## Customization

- **Colors**: Edit CSS custom properties in `src/index.css` under `:root`
- **Content**: Update copy directly in each component's JSX
- **Images**: Replace SVG placeholders with `<img>` tags pointing to your assets
- **Fonts**: Change Google Fonts import in `index.html`
