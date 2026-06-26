# Design System Specification

| Metadata | Details |
|---|---|
| **System Name** | New-Name Fashion Design System |
| **Canvas Floor** | Pure White (`#ffffff`) |
| **Accent Voltage** | Rausch (`#ff385c`) |
| **Typography Family** | Airbnb Cereal VF / Inter |

---

## 1. Design Tokens

Our color tokens, typography scales, spacing units, and rounded corners align with the clean visual structure of the Airbnb design system, adjusted to serve premium retail layouts.

### Colors

We utilize a stark canvas with high-contrast text and a single accent color for primary actions.

| Category | Token | Value | Notes |
|---|---|---|---|
| **Brand Accent** | `{colors.primary}` | `#ff385c` | Rausch: "Add to Bag" buttons, wishlist active heart state |
| | `{colors.primary-active}` | `#e00b41` | Press / pointer-down variant for primary button |
| | `{colors.primary-disabled}` | `#ffd1da` | Pale disabled state when item is out-of-stock |
| **Surfaces** | `{colors.canvas}` | `#ffffff` | Primary page canvas floor |
| | `{colors.surface-soft}` | `#f7f7f7` | Background fill for inactive inputs, size badges, and hovers |
| | `{colors.surface-strong}` | `#f2f2f2` | Core circle icon-button fill (e.g. back buttons) |
| **Hairlines & Borders** | `{colors.hairline}` | `#dddddd` | Core 1px borders, separators, tables |
| | `{colors.border-strong}` | `#c1c1c1` | Stronger stroke for active outlines and focused inputs |
| **Text** | `{colors.ink}` | `#222222` | Primary headline and body color. Never pure black. |
| | `{colors.body}` | `#3f3f3f` | Secondary text for long-form product details |
| | `{colors.muted}` | `#6a6a6a` | Sub-titles, labels, and footer links |
| **Semantic** | `{colors.primary-error-text}` | `#c13515` | Sizing validation alerts or error indicators |

### Typography

Our font scale is built around the **Inter** font family for developer portability, matching the proportions of variable typefaces.

| Token | Font Size | Weight | Line Height | Letter Spacing | Usage |
|---|---|---|---|---|---|
| `{typography.display-xl}` | 28px | 700 | 1.43 | 0 | Homepage main H1 / collection banner |
| `{typography.display-lg}` | 22px | 500 | 1.18 | -0.44px | Product detail title H1 |
| `{typography.display-md}` | 21px | 700 | 1.43 | 0 | Section heads ("Fabric & Details") |
| `{typography.display-sm}` | 20px | 600 | 1.20 | -0.18px | Sub-section titles |
| `{typography.title-md}` | 16px | 600 | 1.25 | 0 | Product card category rows |
| `{typography.title-sm}` | 16px | 500 | 1.25 | 0 | Footer category headers |
| `{typography.body-md}` | 16px | 400 | 1.50 | 0 | Product description copy |
| `{typography.body-sm}` | 14px | 400 | 1.43 | 0 | Card metadata lines, prices |
| `{typography.caption}` | 14px | 500 | 1.29 | 0 | Search segment labels |
| `{typography.badge}` | 11px | 600 | 1.18 | 0 | Floating badge text ("Bestseller") |
| `{typography.uppercase-tag}` | 8px | 700 | 1.25 | 0.32px | Uppercase tag ("NEW" labels) |
| `{typography.button-md}` | 16px | 500 | 1.25 | 0 | "Add to Bag" button label |
| `{typography.button-sm}` | 14px | 500 | 1.29 | 0 | Sizing and color selectors |

### Rounded Radii

*   `{rounded.none}`: `0px` (active tab underlines, grid baselines)
*   `{rounded.xs}`: `4px`
*   `{rounded.sm}`: `8px` (primary buttons, size option boxes)
*   `{rounded.md}`: `14px` (product cards, checkout rail cards)
*   `{rounded.full}`: `9999px` (search bar pill, search orb, badges, wishlist hearts)

### Spacing System

Our spatial layout operates on a base-4px grid. 
*   `{spacing.sm}`: 8px (gutters)
*   `{spacing.base}`: 16px (card grid padding, default inline gutters)
*   `{spacing.lg}`: 24px (major cards internal padding)
*   `{spacing.xl}`: 32px
*   `{spacing.section}`: 64px (major section vertical division spacing)

---

## 2. Component Design Spec

### Product Cards

*   **1:1 Image Canvas**: Products are display-framed as squares with `{rounded.md}` (14px) corner clipping.
*   **Wishlist Heart**: Positioned top-right in a circular trigger. Soft pink active state utilizing `{colors.primary}` fill.
*   **Overlay Badge**: Positioned top-left utilizing `{rounded.full}` white background with black text.
*   **Inline Carousel**: Swipe dots positioned bottom-center.

### Product Detail Modal

*   **Size Select Grid**: Large square button indicators (XS, S, M, L, XL), minimum size 40px x 40px to support touch targets. Active states outline in `{colors.ink}` with bold fonts.
*   **Checkout Panel**: Right-aligned container showcasing item price, shipping fees, automated tax estimations, and the primary "Add to Bag" button.

---

## 3. Responsive Breakpoints

| Breakpoint Name | Screen Width | Layout & UI Modifications |
|---|---|---|
| **Mobile** | `< 744px` | - Logo collapses to text logo.<br>- Search pill collapses to simple search bar.<br>- Product grid displays 1-up.<br>- Checkout Panel switches to a sticky bottom action footer. |
| **Tablet** | `744px - 1128px` | - Product cards display 2-up.<br>- Split layout details pane displays at narrower ratios. |
| **Desktop** | `1128px - 1440px` | - Product cards display 4-up.<br>- Detail view displays side-by-side (64% / 32% split). |
