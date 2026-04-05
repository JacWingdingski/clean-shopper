# Design System: Clean Shopper
**Date:** 2026-04-05  |  **Version:** 1.0  |  **Platform:** Web

---

## Design Direction

Clean Shopper is a product that earns trust through restraint. The visual identity is grounded in warmth and quiet credibility — the feeling of a knowledgeable friend who already did the research and is giving you the honest answer. Nothing is oversold. Nothing performs. The interface steps back so the information can step forward.

The Aesop reference is the north star: earthy, minimal, unhurried. Soft moss and sage greens anchor the palette against warm off-white surfaces. Typography leads the hierarchy — clean, modern, and legible at every size. Whitespace is generous because breathing room communicates calm, not emptiness. The product says: you can trust this.

The anti-reference is Nike — no urgency, no bold diagonals, no motivational energy. Clean Shopper is not pushing you to do anything. It is simply here, reliable and clear, when you need it.

---

## Design Principles

**1. Restraint is the message.**
The product's credibility comes from what it doesn't do. Avoid decorative elements, high-contrast urgency cues, and anything that competes with the content for attention. Let the information be the loudest thing on the screen.

**2. Surface for scanning, depth on demand.**
Most screens are card-based and quickly scannable. Dense information — ingredient details, assessments, reasoning — only appears when the user chooses to go deeper. Never front-load complexity.

**3. Warmth through tone, not decoration.**
Warmth in this system comes from color temperature (earthy, not cold), type choice (humanist, not geometric), and spacing rhythm (generous, not tight) — not from illustration, icons, or ornament.

**4. Accessibility is not a checklist.**
WCAG AAA is the target, not the ceiling. Contrast ratios, focus states, touch targets, and type sizing are all treated as first-class decisions, not compliance afterthoughts.

**5. Motion earns its place.**
Every transition should feel crafted and purposeful. Smooth and polished, never expressive for its own sake. If removing an animation doesn't change the experience, it shouldn't exist.

---

## Color System

### Palette Philosophy
The palette is built from the apothecary light description — bright and airy but not stark — and the earthy/moss green direction. The primaries are warm greens rooted in nature rather than technology. Surfaces are warm off-whites, never pure white. The overall effect is a product that feels like it came from a well-curated shop, not a software company.

### Primary Colors
| Token | Name | Hex | Usage |
|-------|------|-----|-------|
| --color-primary | Moss | #4A7C59 | Primary actions, active states, key UI elements |
| --color-primary-light | Sage | #7BA892 | Hover states, secondary accents, highlights |
| --color-primary-dark | Forest | #2D5C3E | Pressed states, strong emphasis |
| --color-primary-subtle | Mist | #EAF2EC | Tinted backgrounds, selected states, badges |

### Semantic Colors
| Role | Hex | Usage |
|------|-----|-------|
| Success | #4A7C59 | Clean/safe ingredient ratings (shares primary) |
| Warning | #B07D3A | Moderate concern ratings |
| Error | #A63D2F | High hazard ingredient flags |
| Info | #4A6FA5 | Informational notes, data source attribution |

### Neutral Scale
| Token | Hex | Usage |
|-------|-----|-------|
| --neutral-50 | #FAFAF7 | Page background (warm off-white, not pure white) |
| --neutral-100 | #F2F1EC | Secondary surface, subtle dividers |
| --neutral-200 | #E5E3DB | Borders, card edges |
| --neutral-300 | #CCC9BC | Disabled states, placeholder text |
| --neutral-400 | #B0AC9E | Secondary icons, de-emphasized labels |
| --neutral-500 | #8C8779 | Supporting text, metadata |
| --neutral-600 | #6B6659 | Secondary body text |
| --neutral-700 | #4A4640 | Primary body text |
| --neutral-800 | #2E2B26 | Headings, high-emphasis text |
| --neutral-900 | #1A1814 | Maximum contrast, display text |

### Surface Colors
| Surface | Hex | Usage |
|---------|-----|-------|
| Page background | #FAFAF7 | Base layer — warm off-white |
| Card / elevated | #FFFFFF | Product cards, modals, popovers |
| Sidebar / secondary | #F2F1EC | Secondary panels, filter areas |
| Overlay backdrop | rgba(26, 24, 20, 0.4) | Modal overlays |

### Accessibility
Target: WCAG AAA where possible, WCAG AA as minimum floor. Primary text (`--neutral-700` #4A4640) on page background (#FAFAF7) achieves 7.2:1 — AAA compliant. Primary green (#4A7C59) on white achieves 4.8:1 — AA compliant; use white text on primary for interactive elements. All focus rings must be clearly visible: 2px solid `--color-primary` with 2px offset, minimum 3:1 contrast against adjacent surfaces.

---

## Typography

### Type Philosophy
The type system is crisp and modern — clean enough to communicate precision, humanist enough to feel approachable. DM Sans was chosen for its geometric-meets-humanist character: technically clean but with warmth in the letterforms. It reads well at small sizes across card-heavy interfaces. The type scale is unhurried — generous line heights, adequate sizing. Nothing squints.

### Font Stack
| Role | Font | Fallback | Rationale |
|------|------|----------|-----------|
| Primary | DM Sans | -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif | Humanist geometric — clean, modern, warm. Excellent legibility at small sizes. |
| Monospace | DM Mono | 'Courier New', Courier, monospace | Used for ingredient codes, EWG scores, technical data |

### Type Scale
Scale ratio: 1.25 (Major Third)

| Token | Size | Weight | Line Height | Usage |
|-------|------|--------|-------------|-------|
| --text-display | 2.986rem (47.8px) | 300 | 1.1 | Product name in hero contexts |
| --text-h1 | 2.389rem (38.2px) | 400 | 1.15 | Page titles |
| --text-h2 | 1.953rem (31.3px) | 400 | 1.2 | Section headings |
| --text-h3 | 1.563rem (25px) | 500 | 1.25 | Card headings, panel titles |
| --text-h4 | 1.25rem (20px) | 500 | 1.3 | Sub-section labels |
| --text-body | 1rem (16px) | 400 | 1.6 | Body copy, ingredient descriptions |
| --text-small | 0.875rem (14px) | 400 | 1.5 | Supporting text, metadata |
| --text-caption | 0.75rem (12px) | 400 | 1.4 | Labels, timestamps, attribution |

### Letter Spacing
- Display and h1: `-0.02em` — tighten large text for visual cohesion
- h2–h4: `-0.01em` — slight optical tightening
- Body and below: `0` — normal tracking for readability
- All-caps labels (if used): `0.08em` — open up for legibility

---

## Spacing System

### Spacing Philosophy
Generous. The apothecary-light description points toward an interface with room to breathe — surfaces that don't crowd the eye. Whitespace is not wasted space; it is the primary carrier of calm. Base unit is 4px. Most layout decisions live at the 4–6 step range (16–24px). Tighter spacing is reserved for within-component relationships; looser spacing for between-section separation.

### Base Unit
4px — aligns with Tailwind's default spacing scale and standard 8pt grid.

### Scale
| Token | Value | Usage |
|-------|-------|-------|
| --space-1 | 4px | Icon padding, tight internal gaps |
| --space-2 | 8px | Within-component gaps (label to input) |
| --space-3 | 12px | Compact component padding |
| --space-4 | 16px | Standard component padding, list item gaps |
| --space-6 | 24px | Card padding, section-internal spacing |
| --space-8 | 32px | Between cards in a grid |
| --space-10 | 40px | Between major UI sections |
| --space-12 | 48px | Section top/bottom padding |
| --space-16 | 64px | Large section separators, hero padding |

### Layout Metrics
| Property | Value |
|----------|-------|
| Content max-width | 1200px |
| Page margin (desktop) | 48px |
| Page margin (mobile) | 16px |
| Section spacing | 64px |

---

## Shape and Borders

### Shape Philosophy
Soft and rounded — consistent with warm and organic. Nothing sharp or clinical. Corner radii are generous enough to feel friendly without becoming pill-shaped. Cards and containers have a gentle rounding that echoes the organic direction without looking decorative. The system avoids hard corners entirely at the component level.

### Border Radius
| Token | Value | Usage |
|-------|-------|-------|
| --radius-sm | 6px | Badges, chips, small tags |
| --radius-md | 10px | Buttons, inputs, small cards |
| --radius-lg | 16px | Product cards, panels, modals |
| --radius-full | 9999px | Pills, avatar circles, toggle tracks |

### Borders
| Type | Value |
|------|-------|
| Default | 1px solid var(--neutral-200) |
| Subtle | 1px solid var(--neutral-100) |
| Focus ring | 2px solid var(--color-primary), offset 2px |

### Shadows
| Level | Value | Usage |
|-------|-------|-------|
| --shadow-sm | 0 1px 3px rgba(26, 24, 20, 0.06), 0 1px 2px rgba(26, 24, 20, 0.04) | Cards at rest |
| --shadow-md | 0 4px 12px rgba(26, 24, 20, 0.08), 0 2px 4px rgba(26, 24, 20, 0.04) | Hovered cards, dropdowns |
| --shadow-lg | 0 12px 32px rgba(26, 24, 20, 0.12), 0 4px 8px rgba(26, 24, 20, 0.06) | Modals, popovers |

---

## Motion

### Motion Philosophy
Smooth and polished — motion should feel crafted, not automatic. Transitions exist to orient the user (something appeared, something changed) not to entertain. Duration is short: most interactions at 150–200ms. Nothing lingers. Easing is always natural — ease-out for things appearing, ease-in for things disappearing, ease-in-out for state changes.

### Duration Tokens
| Token | Value | Usage |
|-------|-------|-------|
| --duration-fast | 120ms | Micro-interactions: hover states, button presses |
| --duration-normal | 200ms | Component transitions: cards expanding, panels sliding |
| --duration-slow | 320ms | Page-level transitions, modals entering |

### Easing
| Token | Value | Usage |
|-------|-------|-------|
| --ease-default | cubic-bezier(0.4, 0, 0.2, 1) | General state changes |
| --ease-in | cubic-bezier(0.4, 0, 1, 1) | Elements leaving the screen |
| --ease-out | cubic-bezier(0, 0, 0.2, 1) | Elements entering the screen |

### Reduced Motion
All transitions and animations must respect `prefers-reduced-motion: reduce`. When reduced motion is preferred, set all durations to `0ms` or use opacity-only transitions with no movement.

---

## Dark Mode

Dark mode adapts the surface hierarchy while preserving warmth. The palette shifts to dark warm neutrals — not pure black, never cool grey. Moss green primary remains constant; it reads well on dark surfaces and maintains brand continuity.

Key adaptations:
- Page background: `#1A1814` (warm near-black)
- Card / elevated: `#242018` (slightly lifted warm dark)
- Sidebar / secondary: `#211F1A`
- Primary text: `#F2F1EC`
- Neutral scale inverts — neutral-50 becomes darkest, neutral-900 becomes lightest
- Shadows become lighter overlays rather than dark drop shadows

Implement via `@media (prefers-color-scheme: dark)` overriding CSS custom properties at `:root`.

---

## Responsive Breakpoints
| Name | Value | Behavior |
|------|-------|----------|
| sm | 640px | Single column, stacked cards, full-width inputs |
| md | 768px | Two-column card grid unlocks |
| lg | 1024px | Sidebar layout available, three-column grid |
| xl | 1280px | Max content width reached, margins expand |

---

## Design Tokens (CSS Custom Properties)

```css
:root {
  /* Primary Colors */
  --color-primary: #4A7C59;
  --color-primary-light: #7BA892;
  --color-primary-dark: #2D5C3E;
  --color-primary-subtle: #EAF2EC;

  /* Semantic Colors */
  --color-success: #4A7C59;
  --color-warning: #B07D3A;
  --color-error: #A63D2F;
  --color-info: #4A6FA5;

  /* Neutral Scale */
  --neutral-50: #FAFAF7;
  --neutral-100: #F2F1EC;
  --neutral-200: #E5E3DB;
  --neutral-300: #CCC9BC;
  --neutral-400: #B0AC9E;
  --neutral-500: #8C8779;
  --neutral-600: #6B6659;
  --neutral-700: #4A4640;
  --neutral-800: #2E2B26;
  --neutral-900: #1A1814;

  /* Surface Colors */
  --surface-page: #FAFAF7;
  --surface-card: #FFFFFF;
  --surface-secondary: #F2F1EC;
  --surface-overlay: rgba(26, 24, 20, 0.4);

  /* Typography */
  --font-primary: 'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --font-mono: 'DM Mono', 'Courier New', Courier, monospace;

  --text-display: 2.986rem;
  --text-h1: 2.389rem;
  --text-h2: 1.953rem;
  --text-h3: 1.563rem;
  --text-h4: 1.25rem;
  --text-body: 1rem;
  --text-small: 0.875rem;
  --text-caption: 0.75rem;

  /* Spacing */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
  --space-12: 48px;
  --space-16: 64px;

  /* Border Radius */
  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 16px;
  --radius-full: 9999px;

  /* Shadows */
  --shadow-sm: 0 1px 3px rgba(26, 24, 20, 0.06), 0 1px 2px rgba(26, 24, 20, 0.04);
  --shadow-md: 0 4px 12px rgba(26, 24, 20, 0.08), 0 2px 4px rgba(26, 24, 20, 0.04);
  --shadow-lg: 0 12px 32px rgba(26, 24, 20, 0.12), 0 4px 8px rgba(26, 24, 20, 0.06);

  /* Motion */
  --duration-fast: 120ms;
  --duration-normal: 200ms;
  --duration-slow: 320ms;
  --ease-default: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-in: cubic-bezier(0.4, 0, 1, 1);
  --ease-out: cubic-bezier(0, 0, 0.2, 1);
}

@media (prefers-color-scheme: dark) {
  :root {
    --surface-page: #1A1814;
    --surface-card: #242018;
    --surface-secondary: #211F1A;
    --neutral-50: #1A1814;
    --neutral-100: #211F1A;
    --neutral-200: #2E2B26;
    --neutral-300: #4A4640;
    --neutral-400: #6B6659;
    --neutral-500: #8C8779;
    --neutral-600: #B0AC9E;
    --neutral-700: #CCC9BC;
    --neutral-800: #E5E3DB;
    --neutral-900: #F2F1EC;
  }
}

@media (prefers-reduced-motion: reduce) {
  :root {
    --duration-fast: 0ms;
    --duration-normal: 0ms;
    --duration-slow: 0ms;
  }
}
```

---

## Open Decisions

1. **Ingredient rating visual language** — The warning/error semantic colors are defined, but the specific UI pattern for clean/not-clean assessments (badge, icon, color band, score) is not yet decided. [Assumed — confirm or override]
2. **Dark mode surface for primary action buttons** — Green on dark warm neutrals reads well, but needs visual testing at actual contrast ratios.
3. **DM Sans licensing** — Available on Google Fonts (free, open source). Confirm acceptable for project use.
4. **Illustration or iconography** — No icon system defined. If product cards use icons (e.g., for certifications like EWG Verified, USDA Organic), a consistent icon set needs to be chosen.
5. **Motion for AI response streaming** — If the Claude API response streams into the UI, a loading/typing state needs motion treatment not yet defined.
