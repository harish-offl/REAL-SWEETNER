# Responsive Design Strategy â€” Real Sweetener

## 1. Breakpoint Definition

| Tier | Label | Min Width | Max Width | Primary Use |
|------|-------|-----------|-----------|-------------|
| Mobile | `sm` | 320px | 639px | Single-column stacks, touch targets â‰¥ 44px, condensed header |
| Tablet | `md`â†’`lg` | 640px | 1023px | Two-column grids, expanded header nav, comfortable touch |
| Desktop | `lg`â†’`xl` | 1024px | 1439px | Multi-column grids (2â€“4), full header nav, max readability width |
| Ultra-wide | `2xl` | 1440px | â€” | Centered content with generous side margins, 1200pxâ€“1300px content columns |

Tailwind prefixes used throughout: `sm:` (â‰¥640px), `lg:` (â‰¥1024px), `xl:` (â‰¥1280px). `md` (768px) is reserved for intermediate adjustments only where `sm`/`lg` are insufficient.

## 2. Container Strategy

All page sections use the shared `Container` (`src/components/ui/ui.tsx`):

- `max-w-7xl` (â‰ˆ1280px content ceiling)
- Horizontal padding: `px-4 sm:px-8 lg:px-10`
- `min-w-0` to prevent flex/min-content overflow

Sections should not introduce additional max-width containers; instead constrain inner content with `max-w-xl`, `max-w-lg`, or `max-w-[520px]` utilities on individual elements.

## 3. Spacing Scale (standardized)

Section vertical padding is standardized across all home sections:

- Default: `py-16 sm:py-24` (64px â†’ 96px)
- Final CTA (dark band): `pb-16 sm:pb-24`
- Hero carousel: full-height viewport band `lg:min-h-[calc(100svh-174px)]` with `pt-8 sm:pt-10 pb-12 sm:pb-16`
- Value strip: compact band `py-5 sm:py-7` per value cell

Inter-element gaps:
- Section heading â†’ body: `mt-4`
- Section heading â†’ grid: `mt-10` (standardized; was `mt-10`/`mt-12` mix)
- Grid gaps: `gap-4 sm:gap-5 lg:gap-10` (cards), `gap-3` (compact lists)
- Button groups: `gap-3 sm:flex-row sm:items-center`

## 4. Header / Top Navigation

`src/components/layout/header.tsx`

- Height: `min-h-[72px]` mobile, `min-h-[88px]` desktop (`lg`)
- Layout: `flex items-center justify-between gap-4 lg:gap-x-2`
- Three vertical zones: Logo | Centered PillNav (`flex-1 justify-center lg:flex`) | Right actions (`flex items-center gap-x-1 sm:gap-x-1.5 lg:gap-x-2`)
- Right-action margins standardized: replaced arbitrary `mr-0.5`/`mr-0 sm:mr-1`/`mr-2` with a single `gap-x` on the container
- PillNav height: `size="md"` (44px) on desktop so pills are substantial relative to the taller header; vertically centered via `items-center`
- Phone link: `hidden md:flex` (icon-only CTA preserved on mobile via aria-label)
- Shop Now button: `hidden xl:block` (desktop-only)
- Wishlist/account icons: `hidden sm:contents` (visible from small breakpoint up)
- Menu burger: `lg:hidden` (mobile only)
- All direct children vertically centered by `items-center`; no baseline drift between logo, nav, and icons

## 5. Layout Strategy by Breakpoint

### Mobile (â‰¤639px)
- Single column; `grid-cols-1`, `flex-col`
- Hero: text above product visual (stacked), visual `mx-auto` centered, `max-w-[520px]`
- Header: logo + burger menu only; center nav collapsed into mobile drawer
- Buttons: full-width where appropriate, `size="sm"`/`md`
- Carousel dots + arrows full-width `justify-between`

### Tablet (640pxâ€“1023px)
- Two-column grids for product cards, benefits, recipes (`grid-cols-2`â€“`3`)
- Header: center PillNav visible (`lg:flex` threshold), Shop Now still hidden
- Hero: text and visual side-by-side begins at `lg` (1024px); tablet keeps stacked hero
- Section heading row: `sm:flex-row sm:items-end sm:justify-between`

### Desktop (1024pxâ€“1439px)
- Hero: `lg:grid-cols-[1fr_1fr]` balanced two columns, text left, product visual right-aligned (`lg:justify-self-end`)
- Grid columns: benefits `lg:grid-cols-3`, lifestyle `lg:grid-cols-4`, recipes `lg:grid-cols-3`, quality `lg:grid-cols-4`
- Header: full PillNav, phone number visible, Shop Now button visible
- Container padding: `lg:px-10`

### Ultra-wide (â‰¥1440px)
- Content remains centered within `max-w-7xl`; side margins grow via `xl:px-`/`2xl:px-` on containers where needed
- Hero gap widened to `xl:gap-16`; section grids stay at 3â€“4 columns (do not stretch to 5+ â€” preserves readability and card aspect ratios)
- Typography clamped with `xl` caps so headings do not over-scale

## 6. Typography

- Fonts: `Manrope` (sans), `DM Serif Display` (display)
- Display headings use `clamp()`: `text-[clamp(1.9rem,3.6vw,3.15rem)]` (sections) and `text-[clamp(2.35rem,5.5vw,4.5rem)]` (hero)
- Body: `text-[15px] leading-7` â†’ `sm:text-base sm:leading-8`
- Caps applied via `xl` breakpoints so ultra-wide screens do not inflate text beyond comfortable measure (~75 chars/line)

## 7. Images & Media

- Use `next/image` with `fill` + `object-cover` for hero/product visuals; `sizes` attribute set per breakpoint (e.g. `(min-width: 1024px) 44vw, 90vw`)
- Decorative gradients/blobs use `hidden lg:block` to avoid clutter on mobile
- Product visuals scale via `scale` prop; constrained by `rounded-[2rem]` â†’ `sm:rounded-[2.75rem]` â†’ `xl` rounded-xl
- All images `max-width: 100%; height: auto` via globals base layer

## 8. Motion & Reduced Motion

- `framer-motion` animations gated by `useReducedMotion()`
- `prefers-reduced-motion: reduce` disables scroll behavior, transitions, and reveal animations (globals.css)
- Carousel auto-advance pauses on hover; reduced motion disables timer

## 9. Testing Checklist

- [ ] Mobile (375px): header logo + burger visible, hero stacked & centered, no horizontal overflow
- [ ] Tablet (768px): two-column grids render, PillNav visible, header height consistent
- [ ] Desktop (1280px): balanced hero grid `1fr_1fr`, right-aligned visual, full nav
- [ ] Ultra-wide (1920px): content centered, no over-stretched grids, readable line lengths
- [ ] Keyboard/tab order: header links, carousel controls, footer links all reachable
- [ ] `overflow-x: hidden` on `html`/`body` prevents horizontal scroll on all tiers
