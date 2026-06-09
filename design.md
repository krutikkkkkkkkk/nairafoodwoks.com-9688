# Naira Food Works — Design System

Premium upgrade of nairafoodworks.vercel.app. Keep the red/traditional Indian brand, elevate to a modern, editorial, appetite-driven design.

## Brand Personality
"Feel the Tradition" — authentic Indian home-style food, modern convenience. Warm, premium, trustworthy, appetizing. Not corporate, not cheap.

## Color
- `--brand-red: #D81E24` (primary — from logo/CTA)
- `--brand-red-deep: #A01016` (hover/depth)
- `--ink: #1A1410` (near-black warm)
- `--cream: #FBF6EE` (page background, warm off-white)
- `--cream-2: #F3E9D8` (alt section bg)
- `--gold: #C9A227` (accent for "tradition" flourishes, dividers)
- `--leaf: #2F7D52` (veg/fresh accent, sparing)
- `--muted: #6B6157` (body secondary text)
- `--line: rgba(26,20,16,0.10)` (hairlines)

Dominant: warm cream canvas + red accents + gold detailing. Product photos provide the color pop.

## Typography
- Display/Headings: **Fraunces** (serif, high-contrast, editorial — fits "tradition" with elegance). Weights 400/600/900, optical sizing, slight negative tracking on big sizes.
- Body/UI: **Plus Jakarta Sans** (clean, modern, friendly).
- Accent script (sparing, e.g. "Feel the Tradition" tag): **Caveat** for handwritten warmth — used tiny, not headline.
- Scale: hero 64–88px, section h2 40–52px, card title 20–22px, body 16–17px, small 13–14px. Generous line-height 1.6 body, 1.05 headings.

## Layout
- Max content width 1200px, generous side padding.
- Asymmetric hero: oversized serif headline left/centered with the "Feel the Tradition" red banner ribbon, product hero collage.
- Catalog: responsive grid (3-up desktop, 2 tablet, 1 mobile). Each card = real square product photo (color bg baked in), title (Fraunces), tagline (Jakarta), subtle hover lift + red underline.
- Two catalog blocks: Ready to Eat (11 items) + Frozen (6 items), each with its own section header + small label chip.
- Stats: 4 big numbers in a row over a deep red/ink band, gold dividers, icons.
- Story: Trio.png image + editorial copy, "A Legacy of Taste, Quality & Innovation".
- Reviews: testimonial cards with avatar, name, quote. Carousel or 1–3 grid.
- Contact: split layout — info/address left, form right. Form posts to API → emails brand inbox.
- Footer: logo, nav, address, contact, copyright.

## Texture & Detail
- Subtle Indian motif watermark (the original's faint tree/paisley) at very low opacity on cream sections — reproduce as CSS background pattern (light).
- Gold hairline dividers and small decorative "• ◆ •" flourishes between sections.
- Soft grain/noise overlay on cream for warmth.
- Cards: 14px radius, soft warm shadow (no harsh black), thin cream border.

## Motion (Motion / framer-motion)
- One orchestrated page-load: hero ribbon + headline stagger in, product collage scale-fade.
- On-scroll reveal for section headers and card grids (stagger, subtle y + opacity).
- Card hover: translateY(-6px), shadow grow, image slight zoom.
- Keep subtle and premium — no bounce circus.

## Components
- Nav: sticky, cream/blur bg on scroll, logo left, links + red "Contact" pill right. Mobile drawer.
- Buttons: primary = filled red, white text, pill; secondary = ink outline.
- Section header: small gold/red eyebrow label + serif h2.
- Product card, stat block, review card, contact form.

## Assets (in /public/assets)
- Logo.png, Trio.png, allproducts.png, circle.svg, arrow.svg
- Products/Product 1..11.jpg → RTE catalog
- Products/Frozen/Frozen 1..6.jpg → frozen catalog
- Testimonials/HarshRaj.jpg, Preet.jpg, Jay.jpg
- stats/food|store|employees|revenue.svg

## Product Map
RTE: 1 Palak Paneer, 2 Shahi Paneer, 3 Kadhai Paneer, 4 Aloo Mutter, 5 Dal Makhani, 6 Chana Masala, 7 Dal Tadka, 8 Pav Bhaji, 9 Baingan Bharta, 10 Paneer Makhni, 11 Paneer Tikka Masala
Frozen: 1 Cheese Samosa, 2 Punjabi Samosa, 3 Aaloo Paratha, 4 Paneer Paratha, 5 Mix Veg Paratha, 6 Onion Paratha
