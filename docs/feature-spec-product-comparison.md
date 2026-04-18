# Feature Spec: Product Comparison
**Version:** 1.0 | **Date:** 2026-04-18 | **Status:** Draft

---

## What This Feature Does

Product Comparison lets users select 2–3 products from anywhere in the app and view them side by side in a structured table. Each column is a product; each row is an attribute. The goal is to help users quickly answer: *"Which of these is cleaner?"* without switching between detail pages.

The feature has two distinct UI moments:
1. **Selection mode** — the user marks products to compare while browsing search results, library, or favourites
2. **Comparison view** — a dedicated page that shows selected products as columns with ingredient and assessment data in rows

---

## Entry Points

Users can add a product to comparison from:
- Search results (`/`) — via a new compare toggle on `ProductCard`
- Saved library (`/library`) — via a new compare toggle on `ProductCard`
- Favourites page (`/favourites`) — via a new compare toggle on `ProductCard`

---

## Reused Existing Components

| Component | File | How it's reused |
|---|---|---|
| `ProductCard` | `src/components/ProductCard.tsx` | Gains a new optional `onCompare` / `isInComparison` prop. Renders a compare toggle (checkbox or icon button) in the card bottom row alongside the save heart. No structural changes to the card. |
| `AssessmentBadge` | `src/components/AssessmentBadge.tsx` | Used `size="md"` in each comparison column header to show the product's clean/not-clean verdict prominently |
| `IngredientBadge` | `src/components/IngredientBadge.tsx` | Used in the ingredients row of each column to render per-ingredient pills with safety ratings |
| `Button` | `src/components/Button.tsx` | Used for: "Compare now" CTA in `CompareBar` (primary), "Clear all" (ghost), "Remove" per product in comparison view (ghost sm), "Close" / "Back" (secondary) |
| `PageLayout` | `src/components/PageLayout.tsx` | Wraps the `ComparisonView` screen as it does every other screen |
| `SectionHeader` | `src/components/SectionHeader.tsx` | Used above the ingredients row section within the comparison view |
| `EmptyState` | `src/components/EmptyState.tsx` | Shown at `/compare` if fewer than 2 products are selected when the user navigates there directly |
| `LoadingState` | `src/components/LoadingState.tsx` | `variant="card"` shown while ingredient data loads per column |
| `Toast` | `src/components/Toast.tsx` | Confirms when a product is added or removed from the comparison set |

---

## New Components

### 1. `CompareBar`
**File:** `src/components/CompareBar.tsx`

**What it does:** A persistent floating bar that appears at the bottom of the screen whenever 1 or more products are selected for comparison. Shows selected product names (or count) and a "Compare now" CTA. Animates in and out.

**Props:**
| Prop | Type | Required | Description |
|---|---|---|---|
| `selected` | `CompareProduct[]` | Yes | Array of currently selected products (max 3) |
| `onRemove` | `(id: string) => void` | Yes | Remove a product from the selection |
| `onCompare` | `() => void` | Yes | Navigate to comparison view |
| `onClear` | `() => void` | Yes | Clear all selected products |

**Anatomy:**
- Fixed position: `fixed bottom-0 left-0 right-0`, `z-50`
- Bar surface: `bg-surface-card border-t border-neutral-200 shadow-lg`
- Inner wrapper: `max-w-content mx-auto px-12 py-4` (matches `PageLayout`)
- Left: row of selected product pills (name + remove × button). Empty slots shown as dashed placeholders: `border border-dashed border-neutral-300 rounded-lg`
- Right: `Button` ghost "Clear all" + `Button` primary "Compare now" (disabled when `selected.length < 2`)
- Entrance: slides up from bottom (`translateY(100%) → translateY(0)`), `duration-normal ease-out`
- Exit: slides down, `duration-fast ease-in`
- Max 3 slots always visible — fills empty slots with placeholder to communicate the 3-product limit

**Design tokens:**
| Element | Token |
|---|---|
| Bar background | `bg-surface-card` |
| Top border | `border-neutral-200` |
| Shadow | `shadow-lg` |
| Padding | `px-12 py-4` |
| Selected pill background | `bg-primary-subtle` |
| Selected pill text | `text-primary-dark text-small font-medium` |
| Selected pill remove icon | `text-neutral-500 hover:text-error` |
| Empty slot border | `border-neutral-300` (dashed) |
| Empty slot text | `text-caption text-neutral-400` |
| Animation | `duration-normal` in, `duration-fast` out |

---

### 2. `ComparisonView`
**File:** `src/features/comparison/ComparisonView.tsx`

**What it does:** The full-page comparison screen at `/compare`. Displays 2–3 selected products as columns. Each row covers one attribute. Users can remove a product from the view or clear all and go back.

**Props:**
| Prop | Type | Required | Description |
|---|---|---|---|
| `products` | `CompareProduct[]` | Yes | 2–3 selected products with full ingredient data |
| `onRemove` | `(id: string) => void` | Yes | Remove one product from comparison |
| `onClear` | `() => void` | Yes | Clear all and navigate back |

**Comparison rows (in order):**
| Row label | Data shown |
|---|---|
| Assessment | `AssessmentBadge` size="md" |
| Category | Plain text |
| Brand | Plain text |
| Total ingredients | Number |
| Hazardous ingredients | Count + `bg-error/10 text-error` highlight if > 0 |
| Moderate concern | Count + `bg-warning/10 text-warning` highlight if > 0 |
| Top ingredients | First 5 `IngredientBadge` pills |

**Anatomy:**
- Page: `PageLayout` wrapper, `bg-surface-page`
- Header: `SectionHeader` title="Compare Products", action slot has `Button` ghost "Clear all"
- Table container: horizontal scroll on mobile, fixed columns on desktop
- Row labels column: fixed left, `text-small text-neutral-500`, `bg-surface-secondary`, `w-40 shrink-0`
- Product columns: `ComparisonColumn` (see below)
- Row dividers: `border-b border-neutral-100`
- Empty state: `EmptyState` title="Select at least 2 products to compare" with a `Button` "Back to search"

**Design tokens:**
| Element | Token |
|---|---|
| Page bg | `bg-surface-page` |
| Row label column bg | `bg-surface-secondary` |
| Row label text | `text-small text-neutral-500` |
| Row dividers | `border-neutral-100` |
| Hazardous count cell | `bg-error/10 text-error` |
| Moderate count cell | `bg-warning/10 text-warning` |
| Clean assessment highlight | `bg-primary-subtle` |
| Loading skeleton | `bg-neutral-100 animate-pulse rounded-lg` |

---

### 3. `ComparisonColumn`
**File:** `src/features/comparison/ComparisonColumn.tsx`

**What it does:** A single product column within `ComparisonView`. Contains the product header (name, brand, image, remove button) and the data cells that align with each row in the table.

**Props:**
| Prop | Type | Required | Description |
|---|---|---|---|
| `product` | `CompareProduct` | Yes | Full product data including ingredients |
| `onRemove` | `() => void` | Yes | Remove this product from comparison |
| `isLoading` | `boolean` | No | Show `LoadingState` skeleton for ingredient data |

**Anatomy:**
- Column wrapper: `bg-surface-card rounded-lg shadow-sm`, `min-w-[260px]`, `flex-1`
- Header: product image (`h-40 w-full object-cover`), product name (`text-h4 text-neutral-800`), brand (`text-small text-neutral-500`), `AssessmentBadge`, remove button (`Button` ghost sm "✕ Remove")
- Data cells: vertically aligned to match row labels in `ComparisonView`
- Each cell: `px-6 py-4 border-b border-neutral-100`

**Design tokens:**
| Element | Token |
|---|---|
| Column background | `bg-surface-card` |
| Column shadow | `shadow-sm` hover → `shadow-md` |
| Column border radius | `rounded-lg` |
| Header image | `h-40 w-full object-cover` |
| Product name | `text-h4 text-neutral-800` |
| Brand | `text-small text-neutral-500` |
| Cell padding | `px-6 py-4` |
| Cell dividers | `border-neutral-100` |
| Remove button | `Button` ghost sm |

---

## New Type

```ts
// src/lib/types.ts — add to existing types file
type CompareProduct = {
  id: string;
  name: string;
  brand: string;
  category: string;
  assessment: 'clean' | 'not-clean' | 'unknown';
  imageUrl?: string;
  ingredients: Ingredient[]; // full ingredient list with safety ratings
};
```

---

## State Management

Comparison state lives in `App.tsx` (same pattern as `saved` state):

```ts
const [compareList, setCompareList] = useState<CompareProduct[]>([]);
```

- Max 3 items — adding a 4th shows a `Toast` "You can compare up to 3 products at a time"
- State is not persisted — clears on page reload (V1 scope)
- `CompareBar` is rendered in `PageLayout` (or `App.tsx`) conditionally when `compareList.length > 0`

---

## Route

| Route | Component | Notes |
|---|---|---|
| `/compare` | `ComparisonView` | Accessible only when `compareList.length >= 2`. If navigated to with < 2 products, shows `EmptyState` |

---

## Acceptance Criteria

**Selection:**
- [ ] ProductCard renders a compare toggle (icon or checkbox) when `onCompare` prop is provided
- [ ] Compare toggle has two states: default (outline) and active (`text-primary bg-primary-subtle`)
- [ ] Selecting a 4th product shows a `Toast` error and does not add to the list
- [ ] `CompareBar` is hidden when 0 products are selected
- [ ] `CompareBar` appears (slides up) when 1+ products are selected
- [ ] `CompareBar` shows up to 3 product name pills; empty slots shown as dashed placeholders
- [ ] "Compare now" button in `CompareBar` is disabled (visually and functionally) with fewer than 2 products selected
- [ ] Removing a product from `CompareBar` removes its pill and updates slot count
- [ ] "Clear all" removes all selections and hides `CompareBar`

**Comparison view:**
- [ ] Navigating to `/compare` with 2–3 products renders `ComparisonView` with one `ComparisonColumn` per product
- [ ] Navigating to `/compare` with < 2 products renders `EmptyState`
- [ ] All 7 comparison rows render for each product column
- [ ] Hazardous ingredient count cell uses `bg-error/10 text-error` when count > 0
- [ ] Moderate concern count cell uses `bg-warning/10 text-warning` when count > 0
- [ ] `LoadingState` variant="card" is shown per column while ingredient data loads
- [ ] Removing a product from the view removes its column; if count drops to 1, shows `EmptyState`
- [ ] "Clear all" navigates back to the previous screen and clears `compareList`

**Design system compliance:**
- [ ] No hardcoded hex values, pixel sizes, or spacing in any new component
- [ ] All tokens used are from `tailwind.config.js` theme extensions
- [ ] All transitions respect `prefers-reduced-motion`
- [ ] Touch targets for compare toggle and remove buttons are minimum 44px (`min-h-11`)
- [ ] Focus states use `ring-2 ring-primary ring-offset-2` on interactive elements
