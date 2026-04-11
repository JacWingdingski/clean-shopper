# Component Spec: Clean Shopper
**Version:** 1.0 | **Date:** 2026-04-05

All components use Tailwind theme classes only. No hardcoded hex values, pixel sizes, or spacing. Design tokens are defined in `tailwind.config.js` and documented in `docs/design-system.md`.

---

## Component Index

1. [ProductCard](#1-productcard)
2. [ProductCarousel](#2-productcarousel)
3. [IngredientBadge](#3-ingredientbadge)
4. [AssessmentBadge](#4-assessmentbadge)
5. [SearchBar](#5-searchbar)
6. [Button](#6-button)
7. [PageLayout](#7-pagelayout)
8. [SectionHeader](#8-sectionheader)
9. [LoadingState](#9-loadingstate)
10. [EmptyState](#10-emptystate)
11. [Toast](#11-toast)
12. [NavBar](#12-navbar)

---

## 1. ProductCard

**File:** `src/components/ProductCard.tsx`

**What it does:** Displays a product's name, brand, category, and overall clean/not-clean verdict. The primary unit of content in search results and the saved library.

**Used in:**
- Search results list
- Saved library grid

**Props:**
| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `name` | `string` | Yes | Product name |
| `brand` | `string` | Yes | Brand name |
| `category` | `string` | Yes | Product category (e.g. "Moisturizer") |
| `assessment` | `'clean' \| 'not-clean' \| 'unknown'` | Yes | Overall safety verdict |
| `onClick` | `() => void` | Yes | Handler for navigating to product detail |
| `onSave` | `() => void` | No | Handler for saving to library (shown in search results) |
| `isSaved` | `boolean` | No | Whether the product is already saved |
| `imageUrl` | `string` | No | Product image URL. If omitted, no image area is rendered |

**Anatomy:**
- Outer container: white card surface, `rounded-lg`, `shadow-sm`, hover → `shadow-md`, `overflow-hidden`, no padding (padding lives in card body)
- Image area: always rendered, full-width (`w-full`), fixed height (`h-40`), `shrink-0` so it never collapses, `object-cover` on real images, outline SVG placeholder when no `imageUrl`
- Card body: `p-6`, flex column, `gap-3`
- Product name: `text-h4`, `text-neutral-800`
- Brand: `text-small`, `text-neutral-500`
- Category label: `text-caption`, `text-neutral-400`
- Bottom row: assessment badge (left), heart save button (right, if `onSave` provided)

**States:**
- Default: `shadow-sm`, `bg-surface-card`
- Hover: `shadow-md`, slight lift (transition `duration-normal`)
- Saved: heart icon filled, `text-error` (red)
- Unsaved: heart icon outline, `text-error` (red)
- Loading: replaced by `LoadingState` skeleton at same dimensions

**Tailwind classes (key):**
```
bg-surface-card rounded-lg shadow-sm hover:shadow-md
overflow-hidden flex flex-col h-full transition-shadow duration-normal
```

**Rules:**
- Card width is always `w-card` (256px), defined as a token in `tailwind.config.js`. Never override with a different width.
- Card always uses `shrink-0` so it never compresses in flex or carousel contexts.
- Height is determined by content — all cards in a row match the tallest via flexbox or equal content. The badge row uses `mt-auto` to push to the bottom, filling any gap.
- Image area is always `w-full h-40 shrink-0` — never resize or override this in any context.
- In grids, use `flex flex-wrap gap-4` so cards wrap at natural `w-card` width. Do not use column-count grids that would stretch cards.

---

## 2. ProductCarousel

**File:** `src/components/ProductCarousel.tsx`

**What it does:** Displays a horizontal scrollable row of `ProductCard` components for a single category. Includes left/right scroll buttons and smooth snap scrolling.

**Used in:**
- Browse page (one carousel per category)

**Props:**
| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `title` | `string` | Yes | Category name shown as section header |
| `products` | `Product[]` | Yes | Array of products to display |
| `saved` | `Set<string>` | Yes | Set of saved product IDs — passed down from parent state |
| `onSave` | `(id: string) => void` | Yes | Toggle handler — passed down from parent |

**Anatomy:**
- Section header: `text-h3 font-medium text-neutral-800`, flex row with scroll buttons right-aligned
- Scroll buttons: `w-9 h-9`, `rounded-full`, `border border-neutral-200`, disabled when at track boundary
- Scroll track: `flex items-stretch overflow-x-auto gap-4 snap-x snap-mandatory`, no visible scrollbar
- Each item: `<li>` with `w-64 shrink-0 flex snap-start` — card fills it via `h-full w-full`

**Rules:**
- Gap between cards is always `gap-4` (16px token). Do not change this value.
- Card width is always `w-64` (256px) — set on `<li>`, not on `ProductCard`.
- Card height is determined by the tallest card in the row via `items-stretch` — do not set a fixed height on `<li>`.
- Scroll offset is derived from the DOM gap at runtime — no hardcoded pixel values.

**Tailwind classes (key):**
```
flex items-stretch overflow-x-auto gap-4 snap-x snap-mandatory
```

---

## 3. IngredientBadge

**File:** `src/components/IngredientBadge.tsx`

**What it does:** Displays a single ingredient name with a color-coded safety indicator based on its EWG hazard rating.

**Used in:**
- Product detail view (ingredient list)
- AI assessment breakdown

**Props:**
| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `name` | `string` | Yes | Ingredient name |
| `rating` | `'safe' \| 'moderate' \| 'hazardous' \| 'unknown'` | Yes | EWG-derived safety level |
| `score` | `number` | No | Numeric EWG score (1–10), displayed in monospace |

**Rating → color mapping:**
| Rating | Background | Text | Tailwind |
|--------|-----------|------|---------|
| `safe` | `bg-primary-subtle` | `text-primary-dark` | — |
| `moderate` | `bg-warning/10` | `text-warning` | — |
| `hazardous` | `bg-error/10` | `text-error` | — |
| `unknown` | `bg-neutral-100` | `text-neutral-600` | — |

**Anatomy:**
- Pill shape: `rounded-full`, `px-3 py-1`
- Ingredient name: `text-caption`, `font-medium`
- Score (if provided): `font-mono`, `text-caption`, separated by a subtle divider

**States:**
- Display only — no interactive states. Appearance is fully determined by `rating` prop.

---

## 3. AssessmentBadge

**File:** `src/components/AssessmentBadge.tsx`

**What it does:** Shows the overall clean/not-clean verdict for a product as a labeled status pill. The primary trust signal in the UI.

**Used in:**
- `ProductCard` (bottom row)
- Product detail header

**Props:**
| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `assessment` | `'clean' \| 'not-clean' \| 'unknown'` | Yes | Verdict to display |
| `size` | `'sm' \| 'md'` | No | `sm` for cards, `md` for detail header. Default: `sm` |

**Assessment → styles:**
| Value | Label | Background | Text |
|-------|-------|-----------|------|
| `clean` | Clean | `bg-primary-subtle` | `text-primary-dark` |
| `not-clean` | Not Clean | `bg-error/10` | `text-error` |
| `unknown` | Unassessed | `bg-neutral-100` | `text-neutral-500` |

**Anatomy:**
- `rounded-full` pill
- Label text: `text-caption font-medium` (sm) or `text-small font-medium` (md)
- Optional leading dot indicator matching text color

**States:**
- Display only — no interactive states. Appearance is fully determined by `assessment` prop.

---

## 4. SearchBar

**File:** `src/components/SearchBar.tsx`

**What it does:** A text input with a submit button for product lookup queries. Triggers the AI-powered product research flow.

**Used in:**
- Search / home screen (primary placement, large)
- Library screen (secondary placement, compact filter use)

**Props:**
| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `value` | `string` | Yes | Controlled input value |
| `onChange` | `(value: string) => void` | Yes | Input change handler |
| `onSubmit` | `() => void` | Yes | Search submission handler |
| `placeholder` | `string` | No | Input placeholder text |
| `isLoading` | `boolean` | No | Disables input and shows loading state on button |

**Anatomy:**
- Outer wrapper: flex row, `rounded-md`, `border border-neutral-200`, `bg-surface-card`
- Input: `text-body`, `text-neutral-700`, `placeholder:text-neutral-400`, no visible border (border on wrapper)
- Submit button: `Button` with primary variant, right-aligned inside wrapper
- Focus state: wrapper gets `ring-2 ring-primary ring-offset-2`

**States:**
- Default: `border-neutral-200 bg-surface-card`
- Focused: wrapper gets `ring-2 ring-primary ring-offset-2`, `border-transparent`
- Loading: input `opacity-50 cursor-not-allowed`, button shows inline spinner
- Disabled: full wrapper `opacity-50 pointer-events-none`

---

## 5. Button

**File:** `src/components/Button.tsx`

**What it does:** The standard interactive action element. Three variants cover all action hierarchy levels across the app.

**Used in:**
- Everywhere an action exists (search submit, save, add to list, etc.)

**Props:**
| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `variant` | `'primary' \| 'secondary' \| 'ghost'` | No | Visual style. Default: `primary` |
| `size` | `'sm' \| 'md' \| 'lg'` | No | Default: `md` |
| `isLoading` | `boolean` | No | Replaces label with spinner, disables interaction |
| `disabled` | `boolean` | No | Disabled state |
| `onClick` | `() => void` | No | Click handler |
| `type` | `'button' \| 'submit'` | No | Default: `button` |
| `children` | `ReactNode` | Yes | Button label or content |

**Variant styles:**
| Variant | Background | Text | Border | Hover |
|---------|-----------|------|--------|-------|
| `primary` | `bg-primary` | `text-white` | none | `bg-primary-dark` |
| `secondary` | `bg-surface-card` | `text-primary` | `border border-primary` | `bg-primary-subtle` |
| `ghost` | transparent | `text-neutral-600` | none | `bg-neutral-100` |

**Size styles:**
| Size | Padding | Text |
|------|---------|------|
| `sm` | `px-3 py-1` | `text-small` |
| `md` | `px-4 py-2` | `text-body` |
| `lg` | `px-6 py-3` | `text-body font-medium` |

**All sizes:** `rounded-md`, `min-h-11` for `md` and `lg` (44px touch target), `transition duration-fast`

**States:**
- Default: variant styles as above
- Hover: `primary` → `bg-primary-dark`; `secondary` → `bg-primary-subtle`; `ghost` → `bg-neutral-100`
- Disabled: `opacity-50 cursor-not-allowed pointer-events-none`
- Loading: `opacity-75 cursor-wait`, label replaced with inline spinner

---

## 6. PageLayout

**File:** `src/components/PageLayout.tsx`

**What it does:** Wraps every screen with consistent background, max-width, horizontal margins, and vertical rhythm. Ensures all pages feel part of the same system.

**Used in:**
- Every screen in the app (Search, Library, Shopping List, Product Detail)

**Props:**
| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `children` | `ReactNode` | Yes | Page content |

**Anatomy:**
- Outermost div: `min-h-screen bg-surface-page`
- Inner content wrapper: `max-w-content mx-auto px-12 py-10` (desktop), `px-4 py-6` (mobile)
- Renders `NavBar` at top
- Content area below nav

**States:**
- Layout wrapper only — no interactive states.

**Notes:**
- `max-w-content` = 1200px (defined in Tailwind config)
- Does not control scroll behavior — each screen manages its own

---

## 7. SectionHeader

**File:** `src/components/SectionHeader.tsx`

**What it does:** Displays a section title with an optional supporting subtitle. Creates consistent visual rhythm between major content areas on a screen.

**Used in:**
- Search results (above results list)
- Library screen (above category groups)
- Shopping list (above list items)
- Product detail (above ingredients section)

**Props:**
| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `title` | `string` | Yes | Section heading text |
| `subtitle` | `string` | No | Supporting description below heading |
| `action` | `ReactNode` | No | Optional element rendered right-aligned (e.g. a filter or sort button) |

**Anatomy:**
- Outer row: flex, space-between
- Title: `text-h3 font-medium text-neutral-800`
- Subtitle: `text-small text-neutral-500`, `mt-1`
- Action slot: right-aligned, vertically centered

**States:**
- Display only — no interactive states. Child components (e.g. a `Button` in the action slot) manage their own states.

---

## 8. LoadingState

**File:** `src/components/LoadingState.tsx`

**What it does:** Provides a skeleton placeholder or spinner for async operations so the layout doesn't shift when content loads.

**Used in:**
- Search results (while AI analysis runs)
- Library screen (while Supabase fetches saved products)
- Product detail (while fetching ingredient data)

**Props:**
| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `variant` | `'card' \| 'inline' \| 'page'` | No | Layout context. Default: `inline` |
| `count` | `number` | No | Number of skeleton cards to render (card variant only). Default: `3` |

**Variants:**
- `card` — renders N skeleton `ProductCard`-sized blocks with shimmer animation
- `inline` — small spinner, centered, for within-component loading
- `page` — full-area centered spinner for initial page loads

**Skeleton styles:**
- `bg-neutral-100 rounded-lg animate-pulse`
- Shimmer via Tailwind `animate-pulse` on placeholder blocks

**States:**
- Single state — always rendering. Variant prop determines layout. Removed from the tree when loading resolves.

---

## 9. EmptyState

**File:** `src/components/EmptyState.tsx`

**What it does:** Displays a message when a list or section has no content, with an optional call-to-action to help the user get started.

**Used in:**
- Library screen (no saved products yet)
- Shopping list (list is empty)
- Search results (no results returned)

**Props:**
| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `title` | `string` | Yes | Short heading (e.g. "Nothing saved yet") |
| `description` | `string` | No | One-sentence explanation or prompt |
| `action` | `ReactNode` | No | Optional `Button` to direct next step |

**Anatomy:**
- Centered column layout, `py-16`
- Title: `text-h4 text-neutral-700`
- Description: `text-body text-neutral-500 mt-2`
- Action: `mt-6`, renders any passed `ReactNode`

**States:**
- Display only — no interactive states. Content is fully determined by props.

**Notes:**
- No illustrations in V1 — typography-only empty states per design principle (warmth through tone, not decoration)

---

## 10. Toast

**File:** `src/components/Toast.tsx`

**What it does:** A transient notification that confirms an action (save, remove, add to list) without interrupting the user's flow. Auto-dismisses after a short duration.

**Used in:**
- After saving a product to the library
- After removing a product from the library
- After adding/removing an item from the shopping list

**Props:**
| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `message` | `string` | Yes | Confirmation message to display |
| `type` | `'success' \| 'error' \| 'info'` | No | Visual style. Default: `success` |
| `duration` | `number` | No | Auto-dismiss delay in ms. Default: `3000` |
| `onDismiss` | `() => void` | Yes | Callback when toast is dismissed (auto or manual) |

**Type → styles:**
| Type | Background | Text |
|------|-----------|------|
| `success` | `bg-primary-subtle` | `text-primary-dark` |
| `error` | `bg-error/10` | `text-error` |
| `info` | `bg-info/10` | `text-info` |

**Anatomy:**
- Fixed position: bottom-center, `mb-8`
- `rounded-md shadow-md px-6 py-3`
- Message: `text-small font-medium`
- Dismiss button: ghost `×` icon, right-aligned
- Entrance: fade + slide up (`duration-normal ease-out`)
- Exit: fade out (`duration-fast ease-in`)

**Notes:**
- Rendered via a single `ToastContainer` mounted in `App.tsx`, driven by a context or simple state in `PageLayout`
- Only one toast visible at a time in V1

---

## 11. NavBar

**File:** `src/components/NavBar.tsx`

**What it does:** Top-level navigation between the app's three main screens. Persistent across all views.

**Used in:**
- Every screen, rendered inside `PageLayout`

**Props:**
None — NavBar manages its own active state via the current route.

**Navigation items:**
| Label | Route | Icon (if used) |
|-------|-------|----------------|
| Search | `/` | — |
| Library | `/library` | — |
| Shopping List | `/list` | — |

**Anatomy:**
- Full-width top bar: `bg-surface-card border-b border-neutral-200`
- Inner wrapper: `max-w-content mx-auto px-12` (matches `PageLayout`)
- App name/logo: left-aligned, `text-h4 font-medium text-neutral-800`
- Nav links: right-aligned, flex row, `gap-8`
- Link style: `text-small text-neutral-500 hover:text-neutral-800`
- Active link: `text-primary font-medium`, with `border-b-2 border-primary` underline

**States:**
- Default link: `text-neutral-500`
- Hover: `text-neutral-800 transition-colors duration-fast`
- Active: `text-primary font-medium border-b-2 border-primary`

**Notes:**
- No mobile hamburger menu in V1 — mobile uses the same inline nav, links compress to shorter labels if needed
- Auth is now supported. Logo is `text-primary`. Right slot shows "Sign in" button (signed out) or "My account" dropdown (signed in) with "My favourites" and "Log out" options.

---

## 13. SignInPage

**File:** `src/features/auth/SignInPage.tsx`

**What it does:** Email + password sign-in form using Supabase Auth. Includes a link to sign up and an optional back link to the product page.

**Props:**
| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `onNavigateToSignUp` | `() => void` | Yes | Navigate to sign-up page |
| `onSignIn` | `() => void` | No | Called on successful sign-in |
| `onBack` | `() => void` | No | Navigate back to product page |

**Anatomy:**
- Centred card: `max-w-md`, `bg-surface-card`, `rounded-lg`, `shadow-sm`, `p-8`
- Back link above card with arrow icon
- Heading: `text-h3 font-medium text-neutral-800`
- Inputs: `border border-neutral-200 rounded-md`, focus → `ring-2 ring-primary`
- Error: `text-small text-error`
- Submit: `Button` primary lg, full width
- Sign up link: `text-small text-neutral-500`, link is `text-primary`

---

## 14. SignUpPage

**File:** `src/features/auth/SignUpPage.tsx`

**What it does:** Email + password account creation form using Supabase Auth. Shows a confirmation message on success.

**Props:**
| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `onNavigateToSignIn` | `() => void` | Yes | Navigate to sign-in page |
| `onBack` | `() => void` | No | Navigate back to product page |

**Anatomy:** Same card structure as `SignInPage`. On success, replaces form with a `bg-primary-subtle` confirmation banner.

---

## 15. FavouritesPage

**File:** `src/features/favourites/FavouritesPage.tsx`

**What it does:** Displays all products the user has saved (hearted). Shows an `EmptyState` if nothing is saved yet.

**Props:**
| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `user` | `User \| null` | Yes | Current auth user |
| `saved` | `Set<string>` | Yes | Set of saved product IDs |
| `onSave` | `(id: string) => void` | Yes | Toggle save handler |
| `onBack` | `() => void` | Yes | Navigate back to search page |
| `onSignOut` | `() => void` | Yes | Sign out handler |
| `onFavouritesClick` | `() => void` | Yes | Re-navigate to favourites (from dropdown) |

**Anatomy:** Same top bar pattern as `SearchPage`. Products in a responsive grid `grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4`.

---

## Session Persistence

**Behaviour:**
- Sessions persist across page reloads via Supabase localStorage
- Activity is tracked on `mousedown`, `keydown`, `scroll`, `touchstart`
- If 24 hours pass with no activity, user is silently signed out on next app load
- Manual sign-out clears the activity timestamp from localStorage
- Activity key: `cs_last_activity`
