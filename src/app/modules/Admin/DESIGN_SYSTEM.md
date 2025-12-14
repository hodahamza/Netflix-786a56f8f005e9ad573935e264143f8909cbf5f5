# Premium Admin Design System Documentation

## Overview

This document describes the comprehensive, enterprise-grade design system for the El-Regala Admin Dashboard. All tokens are defined in CSS custom properties in `src/styles.css` and component-specific enhancements in `src/app/modules/Admin/admin-component/admin-component.css`.

---

## Color Palette

### Primary Colors

- **Primary Background**: `var(--color-bg-primary)` = `#0a0a0b` — Main page background
- **Secondary Background**: `var(--color-bg-secondary)` = `#141416` — Secondary surfaces
- **Tertiary Background**: `var(--color-bg-tertiary)` = `#1a1a1d` — Card backgrounds
- **Surface**: `var(--color-surface)` = `#202024` — Panels, modals, surfaces
- **Surface Hover**: `var(--color-surface-hover)` = `#2a2a2f` — Hover state for surfaces

### Text Colors

- **Primary Text**: `var(--color-text-primary)` = `#f5f5f7` — Main content text
- **Secondary Text**: `var(--color-text-secondary)` = `#b0b0b6` — Labels, descriptions
- **Tertiary Text**: `var(--color-text-tertiary)` = `#86868b` — Subtle text, hints
- **Muted Text**: `var(--color-text-muted)` = `#6f6f77` — Disabled, inactive text

### Accent Colors

- **Accent Primary**: `var(--color-accent-primary)` = `#e50914` — Netflix red, primary action
- **Accent Light**: `var(--color-accent-light)` = `#ff4d4d` — Lighter accent for hover states
- **Accent Dark**: `var(--color-accent-dark)` = `#c40812` — Darker accent for active states

### Semantic Colors

- **Success**: `var(--color-success)` = `#34c759` — Positive actions, success messages
- **Warning**: `var(--color-warning)` = `#ff9500` — Warnings, caution states
- **Error**: `var(--color-error)` = `#ff3b30` — Errors, destructive actions
- **Info**: `var(--color-info)` = `#0a84ff` — Informational messages

### Borders & Glass

- **Border**: `var(--color-border)` = `rgba(255, 255, 255, 0.08)` — Default border color
- **Border Light**: `var(--color-border-light)` = `rgba(255, 255, 255, 0.04)` — Subtle borders

---

## Typography Scale

### Font Family

- **Primary**: `var(--font-family)` — Apple system font stack (SF Pro Display → Segoe UI → Helvetica → sans-serif)
- **Monospace**: `var(--font-mono)` — For code and technical content

### Font Sizes

- **Extra Small**: `var(--font-size-xs)` = `0.75rem` — Labels, badges, helper text
- **Small**: `var(--font-size-sm)` = `0.875rem` — Captions, form hints
- **Base**: `var(--font-size-base)` = `1rem` — Body text, normal content
- **Large**: `var(--font-size-lg)` = `1.125rem` — Card titles, emphasis
- **X-Large**: `var(--font-size-xl)` = `1.25rem` — Section headers
- **2X-Large**: `var(--font-size-2xl)` = `1.5rem` — Page headers
- **3X-Large**: `var(--font-size-3xl)` = `1.875rem` — Major titles
- **4X-Large**: `var(--font-size-4xl)` = `2.25rem` — Hero titles

### Font Weights

- **Regular**: `var(--font-weight-regular)` = `400` — Body text
- **Medium**: `var(--font-weight-medium)` = `500` — Subtle emphasis
- **Semibold**: `var(--font-weight-semibold)` = `600` — Labels, strong emphasis
- **Bold**: `var(--font-weight-bold)` = `700` — Headings, titles

### Line Heights

- **Tight**: `var(--line-height-tight)` = `1.3` — Compact spacing (titles)
- **Normal**: `var(--line-height-normal)` = `1.5` — Standard body text
- **Relaxed**: `var(--line-height-relaxed)` = `1.75` — Generous spacing (descriptions)

---

## Spacing Scale (8px base unit)

| Token        | Value                            | Use Case                      |
| ------------ | -------------------------------- | ----------------------------- |
| `--space-0`  | `0`                              | Collapsed margins, no gap     |
| `--space-1`  | `0.25rem` (2px)                  | Tiny gaps, borders            |
| `--space-2`  | `0.5rem` (4px)                   | Minimal padding, badges       |
| `--space-3`  | `0.75rem` (6px)                  | Compact spacing               |
| `--space-4`  | `1rem` (8px)                     | Standard padding, form fields |
| `--space-5`  | `1.25rem` (10px)                 | —                             |
| `--space-6`  | `1.5rem` (12px) — Button padding |
| `--space-8`  | `2rem` (16px)                    | Card padding, section gaps    |
| `--space-10` | `2.5rem` (20px)                  | —                             |
| `--space-12` | `3rem` (24px)                    | Large gaps, major sections    |
| `--space-16` | `4rem` (32px)                    | Page margins                  |
| `--space-20` | `5rem` (40px)                    | —                             |
| `--space-24` | `6rem` (48px)                    | Extra large spacing           |

---

## Border Radius

| Token           | Value    | Use Case                        |
| --------------- | -------- | ------------------------------- |
| `--radius-none` | `0`      | No rounding                     |
| `--radius-xs`   | `2px`    | Subtle corners                  |
| `--radius-sm`   | `4px`    | Small components                |
| `--radius-md`   | `8px`    | Standard cards, buttons, inputs |
| `--radius-lg`   | `12px`   | Large cards                     |
| `--radius-xl`   | `16px`   | Extra large components          |
| `--radius-2xl`  | `20px`   | Hero sections                   |
| `--radius-full` | `9999px` | Pills, badges, avatars          |

---

## Shadows (Elevation System)

| Token          | Value                          | Elevation           |
| -------------- | ------------------------------ | ------------------- |
| `--shadow-xs`  | `0 1px 2px rgba(0,0,0,0.24)`   | Subtle depth        |
| `--shadow-sm`  | `0 2px 4px rgba(0,0,0,0.28)`   | Low elevation       |
| `--shadow-md`  | `0 4px 12px rgba(0,0,0,0.32)`  | Standard elevation  |
| `--shadow-lg`  | `0 12px 32px rgba(0,0,0,0.36)` | High elevation      |
| `--shadow-xl`  | `0 20px 48px rgba(0,0,0,0.4)`  | Very high elevation |
| `--shadow-2xl` | `0 32px 64px rgba(0,0,0,0.44)` | Maximum elevation   |

**Use Cases:**

- `--shadow-xs`: Hover states, subtle lift
- `--shadow-sm`: Buttons, form inputs
- `--shadow-md`: Cards, panels, dropdowns
- `--shadow-lg`: Modals, popovers
- `--shadow-xl`: Dialogs, fullscreen overlays
- `--shadow-2xl`: Reserved for maximum emphasis

---

## Transitions & Animations

| Token               | Duration | Easing                         | Use Case                                 |
| ------------------- | -------- | ------------------------------ | ---------------------------------------- |
| `--transition-fast` | `150ms`  | `cubic-bezier(0.4, 0, 0.2, 1)` | Quick interactions (hover, focus)        |
| `--transition-base` | `200ms`  | `cubic-bezier(0.4, 0, 0.2, 1)` | Standard transitions (color, opacity)    |
| `--transition-slow` | `300ms`  | `cubic-bezier(0.4, 0, 0.2, 1)` | Smooth, visible animations (slide, fade) |

---

## Z-Index Scale

| Token                | Value | Use Case                                 |
| -------------------- | ----- | ---------------------------------------- |
| `--z-dropdown`       | `100` | Dropdowns, tooltips below fixed elements |
| `--z-sticky`         | `200` | Sticky headers, navigation               |
| `--z-fixed`          | `300` | Fixed sidebars, navigation bars          |
| `--z-modal-backdrop` | `400` | Modal backgrounds                        |
| `--z-modal`          | `500` | Modals, dialogs                          |
| `--z-popover`        | `600` | Popovers, tooltips (above modals)        |
| `--z-tooltip`        | `700` | Tooltips (topmost)                       |

---

## Component Styles

### Buttons

#### Primary Button (`.btn-primary`)

- **Background**: Linear gradient from `--color-accent-primary` to `#d31a1a`
- **Text Color**: `#ffffff`
- **Padding**: `0.6rem 1rem`
- **Border Radius**: `8px`
- **Shadow**: `var(--shadow-sm)` (default), `var(--shadow-lg)` (hover)
- **Hover**: Lifts with `transform: translateY(-3px)`, enhanced shadow
- **Focus**: `box-shadow: 0 0 0 4px rgba(229,9,20,0.08)`
- **Disabled**: `opacity: 0.6`, `cursor: not-allowed`, grayscale filter

#### Secondary Button (`.btn-secondary`)

- **Background**: Transparent
- **Border**: `1px solid rgba(255,255,255,0.04)`
- **Text Color**: `var(--color-text-muted)` → `var(--color-text-primary)` on hover
- **Hover**: Background becomes `rgba(255,255,255,0.02)`

#### Edit Button (`.btn-edit`)

- **Background**: Linear gradient from `#00a0ff` to `#0076d6`
- **Text Color**: `#ffffff`
- **Use Case**: Editing operations, safe/positive actions

#### Delete Button (`.btn-delete`)

- **Background**: Linear gradient from `#ff6b6b` to `#ff4d4f`
- **Text Color**: `#ffffff`
- **Use Case**: Destructive operations, delete actions

#### Warning Button (`.btn-warning`)

- **Background**: Linear gradient from `#ffb86b` to `#ff9242`
- **Text Color**: `#ffffff`
- **Use Case**: Warnings, cancellations, alternative actions

#### Small Button (`.btn-sm`)

- **Padding**: `0.35rem 0.6rem`
- **Font Size**: `0.85rem`
- **Border Radius**: `6px`
- **Use Case**: Compact buttons, tables, inline actions

---

### Cards

#### Movie Card (`.movie-card`)

- **Background**: `linear-gradient(180deg, var(--color-bg-tertiary), rgba(255,255,255,0.02))`
- **Border**: `1px solid rgba(255,255,255,0.03)`
- **Border Radius**: `var(--radius-md)` (8px)
- **Transition**: `transform 220ms ease, box-shadow 220ms ease`
- **Hover**:
  - `transform: translateY(-6px)`
  - `box-shadow: var(--shadow-lg)`
  - `border-color: rgba(255,255,255,0.06)`

#### Card Poster (`.card-poster`)

- **Height**: `220px`
- **Background**: `linear-gradient(90deg, rgba(0,0,0,0.2), transparent)`
- **Overflow**: `hidden`
- **Position**: `relative` (for badge overlay)

#### Featured Badge (`.featured-badge`)

- **Position**: `absolute` (top-right)
- **Background**: `linear-gradient(90deg, var(--color-accent-primary), var(--color-accent-light))`
- **Color**: `#ffffff`
- **Padding**: `4px 10px`
- **Border Radius**: `999px` (pill shape)
- **Font Size**: `0.75rem`
- **Font Weight**: `700`
- **Shadow**: `0 4px 12px rgba(0,0,0,0.6)`

#### Card Content (`.card-content`)

- **Padding**: `var(--space-4)` (8px)

#### Card Title (`.card-title`)

- **Font Size**: `var(--font-size-lg)` (1.125rem)
- **Font Weight**: `700`
- **Color**: `var(--color-text-primary)`
- **White Space**: `nowrap` with `text-overflow: ellipsis` for truncation

#### Card Info (`.card-info`)

- **Font Size**: `var(--font-size-sm)` (0.875rem)
- **Color**: `var(--color-text-muted)`
- **Display**: `flex`, `gap: 8px`

#### Genre Tag (`.genre-tag`)

- **Background**: `rgba(255,255,255,0.03)`
- **Color**: `var(--color-text-muted)`
- **Padding**: `4px 8px`
- **Border Radius**: `999px` (pill)
- **Font Size**: `0.8rem`

---

### Forms

#### Form Container (`.form-container`)

- **Background**: `linear-gradient(180deg, var(--color-surface), rgba(255,255,255,0.015))`
- **Border**: `1px solid rgba(255,255,255,0.02)`
- **Border Radius**: `var(--radius-md)`
- **Padding**: `var(--space-6)` (12px)

#### Form Grid (`.form-grid`)

- **Display**: `grid`
- **Columns**: `repeat(auto-fit, minmax(320px, 1fr))`
- **Gap**: `var(--space-6)`

#### Form Group (`.form-group`)

- **Margin Bottom**: `var(--space-4)`

#### Form Label (`.form-label`)

- **Color**: `var(--color-text-muted)`
- **Font Weight**: `600`
- **Font Size**: `0.9rem`
- **Display**: `block`
- **Margin Bottom**: `0.5rem`

#### Form Control (`.form-control`)

- **Width**: `100%`
- **Padding**: `0.75rem`
- **Background**: `transparent`
- **Border**: `1px solid rgba(255,255,255,0.04)`
- **Border Radius**: `8px`
- **Color**: `var(--color-text-primary)`
- **Font Size**: `var(--font-size-base)`
- **Transition**: `box-shadow 160ms, border-color 160ms`
- **Focus**:
  - `outline: none`
  - `box-shadow: 0 0 0 4px rgba(229,9,20,0.08)`
  - `border-color: var(--color-accent-primary)`

#### Checkbox (`.checkbox-wrapper` + `input[type="checkbox"]`)

- **Accent Color**: `var(--color-accent-primary)`
- **Width/Height**: `18px`
- **Cursor**: `pointer`

---

### Tables

#### Table Container (`.users-table-container`)

- **Background**: `linear-gradient(180deg, var(--color-surface), rgba(255,255,255,0.02))`
- **Border**: `1px solid rgba(255,255,255,0.03)`
- **Border Radius**: `var(--radius-md)`
- **Overflow**: `hidden`

#### Table Head (`.users-table thead`)

- **Background**: `#000000` (darker row)

#### Table Header Cell (`.users-table th`)

- **Padding**: `12px`
- **Font Weight**: `600`
- **Color**: `var(--color-text-muted)`
- **Border Bottom**: `1px solid rgba(255,255,255,0.03)`
- **Font Size**: `var(--font-size-sm)`
- **Text Align**: `left`

#### Table Cell (`.users-table td`)

- **Padding**: `12px`
- **Border Bottom**: `1px solid rgba(255,255,255,0.02)`
- **Color**: `var(--color-text-primary)`
- **Vertical Align**: `middle`

#### Table Row Hover (`.users-table tbody tr:hover`)

- **Background Color**: `#222222`

---

### Modals

#### Modal Overlay (`.modal-overlay`)

- **Position**: `fixed`
- **Inset**: `0` (full screen coverage)
- **Background**: `rgba(0,0,0,0.6)`
- **Display**: `flex` (centered content)
- **Align Items**: `center`
- **Justify Content**: `center`
- **Z-Index**: `var(--z-modal-backdrop)` (400)
- **Backdrop Filter**: `blur(3px)`

#### Modal Content (`.modal-content`)

- **Background**: `linear-gradient(180deg, var(--color-surface), rgba(255,255,255,0.02))`
- **Width**: `640px` (max-width: 96% on mobile)
- **Border**: `1px solid rgba(255,255,255,0.03)`
- **Border Radius**: `var(--radius-md)`
- **Box Shadow**: `var(--shadow-lg)`
- **Display**: `flex` (flex-direction: column)
- **Overflow**: `hidden`
- **Z-Index**: `var(--z-modal)` (500)

#### Modal Header (`.modal-header`)

- **Background**: `linear-gradient(90deg, var(--color-accent-primary), #b20710)`
- **Color**: `#ffffff`
- **Padding**: `var(--space-4)`
- **Display**: `flex`
- **Justify Content**: `space-between`
- **Align Items**: `center`

#### Modal Body (`.modal-body`)

- **Padding**: `var(--space-4)`

#### Modal Footer (`.modal-footer`)

- **Padding**: `var(--space-3) var(--space-4)`
- **Border Top**: `1px solid rgba(255,255,255,0.02)`
- **Display**: `flex`
- **Justify Content**: `flex-end`
- **Gap**: `8px`

---

### Empty States

#### Empty State Container (`.empty-state`)

- **Grid Column**: `1 / -1` (full width)
- **Text Align**: `center`
- **Padding**: `var(--space-6)` (12px)
- **Background**: `linear-gradient(180deg, var(--color-bg-tertiary), rgba(255,255,255,0.01))`
- **Border**: `1px dashed rgba(255,255,255,0.03)`
- **Border Radius**: `var(--radius-md)`

#### Empty Icon (`.empty-icon`)

- **Font Size**: `3.5rem`
- **Margin Bottom**: `0.75rem`
- **Color**: `var(--color-text-muted)`

#### Empty State Heading (`.empty-state h2`)

- **Font Size**: `1.25rem`
- **Margin Bottom**: `0.5rem`
- **Color**: `var(--color-text-primary)`

#### Empty State Paragraph (`.empty-state p`)

- **Color**: `var(--color-text-muted)`
- **Margin Bottom**: `var(--space-4)`

---

### Loading & Spinners

#### Spinner (`.spinner-small`)

- **Width/Height**: `36px`
- **Border**: `4px solid rgba(255,255,255,0.04)`
- **Border Top**: `4px solid var(--color-accent-primary)`
- **Border Radius**: `50%`
- **Animation**: `spin 1s linear infinite`
- **Margin**: `0 auto 12px`

#### Keyframe Animation (`@keyframes spin`)

- Rotates 360° over 1 second (linear timing)

---

### Navigation & Layout

#### Sidebar (`.sidebar`)

- **Width**: `260px`
- **Background**: `linear-gradient(180deg, var(--color-surface), rgba(255,255,255,0.02))`
- **Border Right**: `1px solid rgba(255,255,255,0.03)`
- **Position**: `fixed`
- **Height**: `100vh`
- **Overflow Y**: `auto`
- **Z-Index**: `120`
- **Padding**: `var(--space-6) 0`

#### Sidebar Logo (`.sidebar .logo`)

- **Padding**: `0 var(--space-4)`
- **Border Bottom**: `1px solid rgba(255,255,255,0.03)`
- **Display**: `flex`
- **Align Items**: `center`
- **Gap**: `var(--space-4)`

#### Logo Heading (`.sidebar .logo h2`)

- **Color**: `var(--color-accent-primary)`
- **Font Size**: `1.25rem`
- **Font Weight**: `700`
- **Letter Spacing**: `0.8px`

#### Navigation Menu (`.nav-menu`)

- **List Style**: `none`
- **Padding**: `1rem 0`

#### Menu Link (`.nav-menu li a`)

- **Display**: `flex`
- **Align Items**: `center`
- **Padding**: `0.85rem var(--space-4)`
- **Color**: `var(--color-text-muted)`
- **Text Decoration**: `none`
- **Border Radius**: `8px`
- **Margin**: `0 var(--space-4)`
- **Transition**: `background 160ms ease, transform 160ms ease`
- **Cursor**: `pointer`
- **Hover**:
  - `background: rgba(255,255,255,0.03)`
  - `color: var(--color-text-primary)`
  - `transform: translateX(4px)`

#### Active Link (`.nav-menu li a.active`)

- **Background**: `linear-gradient(90deg, var(--color-accent-primary), var(--color-accent-light))`
- **Color**: `#ffffff`
- **Border Left**: `4px solid rgba(255,255,255,0.06)`

#### Menu Icon (`.nav-menu .icon`)

- **Font Size**: `1.5rem`
- **Margin Right**: `12px`

#### Main Content (`.main-content`)

- **Margin Left**: `260px`
- **Flex**: `1`
- **Padding**: `var(--space-6) var(--space-8)`
- **Min Height**: `100vh`

#### Topbar (`.topbar`)

- **Display**: `flex`
- **Justify Content**: `space-between`
- **Align Items**: `center`
- **Padding**: `12px`
- **Border Radius**: `8px`
- **Margin Bottom**: `var(--space-4)`
- **Background**: `linear-gradient(90deg, rgba(255,255,255,0.01), transparent)`
- **Border**: `1px solid rgba(255,255,255,0.02)`

#### Search Input (`.search-input`)

- **Background**: `transparent`
- **Border**: `1px solid rgba(255,255,255,0.04)`
- **Padding**: `8px 12px`
- **Border Radius**: `8px`
- **Color**: `var(--color-text-muted)`
- **Min Width**: `340px`
- **Transition**: All properties on `150ms`

#### Profile Avatar (`.avatar`)

- **Width/Height**: `36px`
- **Border Radius**: `999px` (circular)
- **Background**: `linear-gradient(90deg, var(--color-accent-primary), var(--color-accent-light))`
- **Display**: `flex` (center)
- **Align Items**: `center`
- **Justify Content**: `center`
- **Color**: `#ffffff`
- **Font Weight**: `700`

---

## Utility Classes

### Flexbox

- `.flex` — `display: flex`
- `.flex-col` — `flex-direction: column`
- `.flex-wrap` — `flex-wrap: wrap`
- `.flex-center` — `display: flex; align-items: center; justify-content: center`
- `.flex-between` — `display: flex; align-items: center; justify-content: space-between`
- `.flex-end` — `display: flex; align-items: center; justify-content: flex-end`
- `.items-center` — `align-items: center`
- `.justify-center` — `justify-content: center`
- `.justify-between` — `justify-content: space-between`

### Gap & Spacing

- `.gap-1` through `.gap-8` — Various gap sizes
- `.p-0` through `.p-6` — Padding
- `.px-4`, `.px-6` — Horizontal padding
- `.py-3`, `.py-4` — Vertical padding
- `.m-0` through `.m-4` — Margins
- `.mx-auto` — Horizontal centering
- `.mt-4`, `.mb-4`, `.mb-6` — Directional margins

### Text

- `.text-xs` through `.text-3xl` — Font sizes
- `.font-regular` through `.font-bold` — Font weights
- `.text-primary` through `.text-accent` — Text colors
- `.text-center` — Text alignment

### Colors & Backgrounds

- `.bg-primary` through `.bg-error` — Background colors
- `.border`, `.border-bottom`, `.border-top`, `.border-light` — Border utilities
- `.rounded-sm` through `.rounded-full` — Border radius utilities
- `.shadow-sm` through `.shadow-xl` — Shadow utilities

### Display & Visibility

- `.block`, `.inline`, `.inline-block`, `.hidden`, `.invisible` — Display properties
- `.w-full`, `.h-full`, `.max-w-full`, `.w-screen` — Size utilities
- `.cursor-pointer`, `.cursor-default` — Cursor utilities

### Effects

- `.opacity-50`, `.opacity-75` — Opacity utilities
- `.transition-all`, `.transition-colors` — Transition utilities
- `.hover-lift:hover` — Transform utilities

### Badges

- `.badge` — Base badge style
- `.badge-accent` — Accent-colored badge
- `.badge-success` — Success-colored badge
- `.badge-warning` — Warning-colored badge

---

## Responsive Design

### Breakpoints

- **Default** (Mobile-first): All styles apply by default
- **Tablet & Above** (`min-width: 768px`): Sidebar adjusts from collapsed to full width
- **Desktop Compact** (`max-width: 900px`): Sidebar collapses to icon-only mode (72px width)

### Responsive Classes

- Sidebar collapses on smaller screens: `.sidebar { width: 72px }` on `max-width: 900px`
- Main content adjusts margin and padding
- Navigation labels hide on smaller screens

---

## Accessibility Features

### Focus States

- All interactive elements have visible focus outlines
- Buttons: `outline: 2px solid var(--color-accent-primary); outline-offset: 2px`
- Form controls: `box-shadow: 0 0 0 4px rgba(229,9,20,0.08)`

### Color Contrast

- Text colors meet WCAG AA standards (contrast ratio ≥ 4.5:1 for normal text)
- All accent colors verified for sufficient contrast against backgrounds

### Keyboard Navigation

- All buttons and links are keyboard accessible
- Focus order follows visual hierarchy
- No keyboard traps

### Semantic HTML

- Proper heading hierarchy (h1 → h4)
- Landmark regions (header, nav, main, footer)
- ARIA labels where appropriate for icon-only buttons

---

## Gradients

### Accent Gradient

```css
--gradient-accent: linear-gradient(
  135deg,
  var(--color-accent-primary) 0%,
  var(--color-accent-light) 100%
);
```

### Success Gradient

```css
--gradient-success: linear-gradient(135deg, #34c759 0%, #30b950 100%);
```

### Card Gradient

```css
--gradient-card: linear-gradient(180deg, var(--color-surface) 0%, rgba(32, 32, 36, 0.5) 100%);
```

---

## Implementation Examples

### Creating a New Component

```css
.my-component {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-4);
  transition: all var(--transition-base);
}

.my-component:hover {
  background: var(--color-surface-hover);
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
}
```

### Using Utility Classes

```html
<div class="flex gap-4 p-4 rounded-md bg-surface">
  <button class="btn btn-primary">Action</button>
  <button class="btn btn-secondary">Cancel</button>
</div>
```

---

## Future Enhancements

1. **Dark Mode Support** — Alternate color tokens for dark theme
2. **Light Mode** — High-contrast light theme for daytime use
3. **High Contrast Mode** — Accessibility mode with increased contrast
4. **Component Library** — Extract reusable components (Card, Button, Modal, etc.)
5. **SCSS/SASS Support** — Convert to SCSS for better maintainability and nesting
6. **Design Tokens Export** — JSON/YAML export for design tools (Figma, Adobe XD)

---

## References

- **Global Tokens**: `src/styles.css` (CSS custom properties)
- **Component Styles**: `src/app/modules/Admin/admin-component/admin-component.css`
- **Per-Component CSS**: `src/app/modules/Admin/*/[component].css`
- **WCAG 2.1 AA Compliance**: All colors verified for accessibility

---

_Last Updated: 2024_
_Design System Version: 1.0_
