# Jacalin Brand — Figma Design System

Extracted from `_JACALIN_BRAND` Figma file (page: ✅ Brand Design System).
Last modified: 2026-04-15.

---

## Colours

| Token | Hex | Preview |
|-------|-----|---------|
| Black | `#000000` | ⬛ |
| Navy | `#191F2D` | |
| Navy Dark | `#2B3D4D` | |
| Slate | `#4B5761` | |
| Gray Light | `#D9D9D9` | |
| White | `#FFFFFF` | ⬜ |
| Moss | `#879654` | |
| Pear | `#E1EC45` | |
| Orange | `#FD6818` | |
| Turquoise | `#1BBC9C` | |

### Colour Roles

| Role | Colour |
|------|--------|
| Primary brand dark | Navy `#191F2D` |
| Primary brand mid | Navy Dark `#2B3D4D` |
| Secondary / muted | Slate `#4B5761` |
| Accent — energetic | Pear `#E1EC45` |
| Accent — warm | Orange `#FD6818` |
| Accent — fresh | Turquoise `#1BBC9C` |
| Accent — natural | Moss `#879654` |
| Surface light | Gray Light `#D9D9D9` |
| Background | White `#FFFFFF` |
| Text dark | Black `#000000` |

---

## Typography

### Display — Agrandir

| Token | Size | Weight | Line Height | Ratio |
|-------|------|--------|-------------|-------|
| D0 | 72px | 400 | 72px | 1.0 |
| D1 | 48px | 400 | 48px | 1.0 |
| D2 | 32px | 400 | 41.6px | 1.3 |
| D3 | 24px | 400 | 31.2px | 1.3 |
| D4 | 12px | 800 | 15.6px | 1.3 |

### Headings — Agrandir

| Token | Size | Weight | Line Height | Ratio |
|-------|------|--------|-------------|-------|
| H1 | 48px | 400 | 62.4px | 1.3 |
| H2 | 32px | 400 | 41.6px | 1.3 |
| H3 | 24px | 400 | 31.2px | 1.3 |
| H4 | 18px | 400 | 23.4px | 1.3 |

### Body — Satoshi

| Token | Size | Weight | Line Height | Ratio |
|-------|------|--------|-------------|-------|
| 18 Bold | 18px | 700 | 27px | 1.5 |
| 16 Bold | 16px | 700 | 24px | 1.5 |
| 14 Bold | 14px | 700 | 21px | 1.5 |
| 12 Bold | 12px | 700 | 18px | 1.5 |
| 18 Medium | 18px | 500 | 27px | 1.5 |
| 16 Medium | 16px | 500 | 24px | 1.5 |
| 14 Medium | 14px | 500 | 21px | 1.5 |
| 12 Medium | 12px | 500 | 18px | 1.5 |

### Font Families

| Family | Usage |
|--------|-------|
| Agrandir | Display and headings |
| Satoshi | Body, UI, labels |

---

## Spacing

Base unit: **4px**

| Token | Value | Usage |
|-------|-------|-------|
| space-1 | 4px | Micro — icon gaps, tight padding |
| space-2 | 8px | Small — inline padding |
| space-3 | 12px | Small-medium |
| space-4 | 16px | Base — default component padding |
| space-6 | 24px | Medium — section gaps |
| space-8 | 32px | Large — card padding, column gaps |
| space-12 | 48px | XL — section spacing |
| space-16 | 64px | 2XL — hero padding |
| space-25 | 100px | 3XL — section margins |
| space-30 | 120px | 4XL — page-level spacing |

---

## Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| radius-sm | 4px | Inner elements (modal content, logo frames) |
| radius-md | 5px | Default — cards, nav, banners, buttons, fields |
| radius-full | 200px | Pills — icon buttons, labels, badges |

---

## Shadows

One shadow style used consistently across all elevated components:

| Token | Value |
|-------|-------|
| shadow-card | `0px 4px 10px 0px rgba(0, 0, 0, 0.10)` |

**Used on:** Cards, modals, logo frames.

CSS:
```css
box-shadow: 0px 4px 10px 0px rgba(0, 0, 0, 0.10);
```

---

## Component Inventory

Components found in the Brand Design System:

### Organisms
- Nav
- Banner
- Card / Courses
- Card / Freebie
- Card / Review
- Stat
- Modal
- Block / Subscribe

### Atomic
- Logo
- Button
- Icon Button
- Nav Link
- Label
- Field
- Divider
- Text Link
- Device Header (Mobile + Desktop)
- Pagination Dots

### Templates
- Footer
