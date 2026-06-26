# Design System Specification

| Metadata | Details |
|---|---|
| **System Name** | Airbnb-inspired Consumer Design Language |
| **Canvas Floor** | Pure White (`#ffffff`) |
| **Accent Voltage** | Rausch (`#ff385c`) |
| **Typography Family** | Airbnb Cereal VF (Substitute: *Inter*) |

---

## 1. Design Tokens

### Colors

Our color palette is split into semantic functional categories. We preserve a clean white background canvas, letting photography carry the visual weight.

| Category | Token | Value | Notes |
|---|---|---|---|
| **Brand Accent** | `{colors.primary}` | `#ff385c` | Rausch: CTA backgrounds, search orb, heart active state |
| | `{colors.primary-active}` | `#e00b41` | Press / pointer-down variant |
| | `{colors.primary-disabled}` | `#ffd1da` | Pale disabled Rausch state |
| **Sub-Brand Accents** | `{colors.luxe}` | `#460479` | Luxe Purple: Scoped to Luxe sub-product only |
| | `{colors.plus}` | `#92174d` | Plus Magenta: Scoped to Plus sub-product only |
| **Surfaces** | `{colors.canvas}` | `#ffffff` | Primary background. Public web has no dark mode. |
| | `{colors.surface-soft}` | `#f7f7f7` | Background fill for disabled states & sub-nav hovers |
| | `{colors.surface-strong}` | `#f2f2f2` | Core circle icon-button fill (e.g. back buttons) |
| **Hairlines & Borders** | `{colors.hairline}` | `#dddddd` | Core 1px borders, separators, tables |
| | `{colors.hairline-soft}` | `#ebebeb` | Muted horizontal line separations |
| | `{colors.border-strong}` | `#c1c1c1` | Stronger stroke for inputs and active outlines |
| **Text** | `{colors.ink}` | `#222222` | Primary headline and body color. Never pure black. |
| | `{colors.body}` | `#3f3f3f` | Secondary text for long-form description copy |
| | `{colors.muted}` | `#6a6a6a` | Sub-titles, labels, and footer links |
| | `{colors.muted-soft}` | `#929292` | Disabled text links |
| | `{colors.star-rating}` | `#222222` | Identical to ink. Airbnb stars are ink, not gold. |
| **Semantic** | `{colors.primary-error-text}` | `#c13515` | Form validation errors |
| | `{colors.legal-link}` | `#428bff` | Legal footer hyperlink color |
| | `{colors.scrim}` | `#000000` (50% opacity) | Global modal backdrop dimming |

### Typography

Our font scale is built around a single family: **Airbnb Cereal VF** (historical fallback is **Circular**, system fallback is `sans-serif`). 
*   *Substitution note*: If licensing prevents the use of Cereal, use **Inter** as the default fallback, adjusting display titles down by ~2% in line-height.

| Token | Font Size | Weight | Line Height | Letter Spacing | Usage |
|---|---|---|---|---|---|
| `{typography.rating-display}` | 64px | 700 | 1.1 | -1px | Listing details rating score |
| `{typography.display-xl}` | 28px | 700 | 1.43 | 0 | Homepage main H1 |
| `{typography.display-lg}` | 22px | 500 | 1.18 | -0.44px | Detail listing title H1 |
| `{typography.display-md}` | 21px | 700 | 1.43 | 0 | Section heads ("What this place offers") |
| `{typography.display-sm}` | 20px | 600 | 1.20 | -0.18px | Sub-section titles |
| `{typography.title-md}` | 16px | 600 | 1.25 | 0 | City block titles |
| `{typography.title-sm}` | 16px | 500 | 1.25 | 0 | Footer category headers |
| `{typography.body-md}` | 16px | 400 | 1.50 | 0 | Default running description text |
| `{typography.body-sm}` | 14px | 400 | 1.43 | 0 | Card metadata lines, date rows |
| `{typography.caption}` | 14px | 500 | 1.29 | 0 | Search segment labels ("Where", "When") |
| `{typography.caption-sm}` | 13px | 400 | 1.23 | 0 | Legal boilerplate and copyright |
| `{typography.badge}` | 11px | 600 | 1.18 | 0 | Floating badge text ("Guest Favorite") |
| `{typography.micro-label}` | 12px | 700 | 1.33 | 0 | Card amenity labels |
| `{typography.uppercase-tag}` | 8px | 700 | 1.25 | 0.32px | Uppercase tag ("NEW" labels) |
| `{typography.button-md}` | 16px | 500 | 1.25 | 0 | Primary CTA button label |
| `{typography.button-sm}` | 14px | 500 | 1.29 | 0 | Pill button labels |

### Rounded Radii

*   `{rounded.none}`: `0px` (active tab underlines, grid baselines)
*   `{rounded.xs}`: `4px`
*   `{rounded.sm}`: `8px` (primary and secondary buttons, input fields)
*   `{rounded.md}`: `14px` (property cards, listing cards, reservation rail cards)
*   `{rounded.lg}`: `20px`
*   `{rounded.xl}`: `32px` (category strip rounded states)
*   `{rounded.full}`: `9999px` (search bar pill, search orb, badges, wishlist hearts)

### Spacing System

Our spatial layout operates on a base-4px grid. 
*   `{spacing.xxs}`: 2px
*   `{spacing.xs}`: 4px
*   `{spacing.sm}`: 8px (gutters)
*   `{spacing.md}`: 12px
*   `{spacing.base}`: 16px (card grid padding, default inline gutters)
*   `{spacing.lg}`: 24px (major cards internal padding)
*   `{spacing.xl}`: 32px
*   `{spacing.xxl}`: 48px
*   `{spacing.section}`: 64px (major section vertical division spacing)

---

## 2. Component Layouts

### Buttons

*   **`button-primary`**: Rausch background, white text, `{rounded.sm}` (8px) radius, 14px x 24px padding, 48px height. Text weight is 500.
*   **`button-secondary`**: Canvas background, ink text, 1px ink outline border, `{rounded.sm}` radius.
*   **`button-pill-rausch`**: Rausch background, white text, fully rounded (`{rounded.full}`), 10px x 20px padding. Used for prominent badges/sub-CTAs.

### Search Pill & Orb

*   **`search-bar-pill`**: Height 64px, `{rounded.full}` radius, white surface, 1px shadow/border. Segments are divided by 1px hairlines.
*   **`search-orb`**: Magnifier orb positioned flush-right in the search pill. 48px x 48px, Rausch background, white search SVG centered.

### Product Navigation

*   **`top-nav`**: Height 80px, Canvas surface, 1px hairline bottom divider.
*   **`product-tab-active`**: Ink text, 32px hand-drawn category icon, 2px ink underline below text.
*   **`new-tag`**: Red/Rausch dot or mini-badge positioned top-right of a nav tab with uppercase "NEW" text in `{typography.uppercase-tag}`.

---

## 3. Responsive Breakpoints

Our adaptive interface collapses components cleanly rather than reflowing row wraps:

| Breakpoint Name | Screen Width | Layout & UI Modifications |
|---|---|---|
| **Mobile** | `< 744px` | - Top nav collapses to simple logo and menu icon.<br>- Global search pill transforms to a single target triggering a full-screen search sheet.<br>- Property cards stack 1-up.<br>- Listing detail Reservation Card changes from a sticky right rail to a floating bottom overlay bar. |
| **Tablet** | `744px - 1128px` | - Top nav features active tabs, search pill narrows.<br>- Property cards grid displays 2-up.<br>- Reservation Card stays in the right column but occupies a smaller width percentage. |
| **Desktop** | `1128px - 1440px` | - Full top nav with tabs and search pill visible.<br>- Property cards display 4-up.<br>- Listing detail displays 2-column layout (64% / 32% split). |
| **Wide** | `> 1440px` | - Content maximum width bounds to 1440px (1280px for landing pages).<br>- Excess space is absorbed by left and right margin gutters. |

---

## 4. Accessibility (a11y) & Interactive States

*   **Elevation**: We limit our shadows to a single tier: `box-shadow: rgba(0,0,0,0.02) 0 0 0 1px, rgba(0,0,0,0.04) 0 2px 6px, rgba(0,0,0,0.1) 0 4px 8px`. Used only on active dropdown overlays and hovered property cards.
*   **Touch Targets**: Mobile targets must maintain a minimum height/width of 40px (ideally 48px). Day cells in the date picker must be at least 40px circular targets.
*   **Contrast States**: Focus indicators on input fields shift the border stroke from `{colors.hairline}` to 2px `{colors.border-strong}` without glowing rings.
