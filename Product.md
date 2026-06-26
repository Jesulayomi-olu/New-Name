# Product Requirements Document (PRD)

| Metadata | Details |
|---|---|
| **Project Name** | New-Name Marketplace |
| **Document Owner** | Senior Product Designer / Product Lead |
| **Status** | Draft |
| **Target Launch** | Weekend Prototype |

---

## 1. Product Vision & Value Proposition

New-Name is a consumer-facing, photography-driven accommodation and experience marketplace. It bridges the gap between hosts offering unique spaces/services and guests looking for high-quality, trustworthy local stays. 

The core value proposition focuses on:
- **Curation & Trust**: Leveraging design cues (like the "Guest Favorite" badge and detailed rating displays) to surface top-tier accommodation.
- **Ease of Discovery**: Providing a clean, search-first interface that gets users from home screen to booking with minimal friction.
- **Visual-First Experience**: Underlining properties with generous photography and whitespace, letting visual aesthetics drive purchase intent rather than dense feature grids.

---

## 2. Target Personas

We serve a two-sided marketplace:

### A. The Explorer (Guest/Demand)
*   **Characteristics**: Travel enthusiasts, remote workers, or weekend vacationers seeking unique, comfortable, and reliable stays.
*   **Pain Points**: Cheap/misleading listings, high hidden fees, complex checkout flows, and difficulty finding reviews that focus on trustworthiness.
*   **Core Need**: Clear visual evidence of quality, simple reservation flows, transparent price breakdowns, and trusted community reviews.

### B. The Curator (Host/Supply)
*   **Characteristics**: Property owners, boutique hoteliers, or local tour guides seeking to monetize their assets and skills.
*   **Pain Points**: Complex onboarding systems, difficulty setting flexible pricing, and lack of visual branding controls.
*   **Core Need**: High-conversion detail pages that showcase their listings in the best possible light with clean typography and layout structures.

---

## 3. Core Epics & Functional Requirements

The MVP prototype focuses on three primary functional areas:

### Epic 1: Search & Discovery (The Landing Page)
*   **Pill-Shaped Search**: A segmented search interface divided into *Where* (location), *When* (date range picker), and *Who* (guest counter).
*   **Category Strips**: Horizontal scrolling tabs featuring icons and text (e.g., Beachfront, Cabins, Iconic Cities) to filter properties quickly.
*   **Property Cards**:
    *   Responsive 1:1 image grid with rounded corners (`14px` radius).
    *   Overlay save state (heart button) and "Guest Favorite" indicator.
    *   Direct swipeable image carousel inside the card.
    *   3-4 lines of contextual metadata (Distance, Date ranges, Price per night).

### Epic 2: Listing Detail & Reservation (The Listing Page)
*   **Visual Banner Grid**: A responsive photo block displaying the property.
*   **Two-Column Detail Layout**:
    *   *Left Column (64% Width)*: Host details, detailed listing description, amenity row listing, and user reviews.
    *   *Right Column (32% Width)*: A sticky floating **Reservation Card** containing:
        *   Nightly rate.
        *   Interactive date-selection fields.
        *   Guest counter selection.
        *   "Reserve" Call-to-Action button.
        *   Clear itemized fee breakdown (Nightly cost x days, cleaning fee, service fee, total price).
*   **Laurel Rating Display**: A prominent rating card showcasing the score (e.g., `4.81` rating) between decorative laurels.

### Epic 3: Checkout & Security (Out of Scope for MVP)
*   *Note*: To optimize for the weekend build, actual payment gateways and login authentication will be mocked. The core focus is on interactive UX states.

---

## 4. Non-Functional Requirements (NFRs)

*   **Responsive Target**: Must adapt fluidly across Mobile (<744px), Tablet (744px - 1128px), and Desktop/Wide (>1128px) screen resolutions.
*   **Accessibility (a11y)**: All touch targets (e.g., buttons, category tabs, calendar cells) must be at least 40px (preferably 48px) to satisfy WCAG AAA standards.
*   **Performance**: Fast image loads are critical. Images should utilize modern formatting (`.webp` or optimized `.jpg`) and support progressive loading.

---

## 5. Success Metrics & Key Performance Indicators (KPIs)

*   **Search-to-Detail Click-Through Rate (CTR)**: Target > 25% of landing page visitors clicking on listing cards.
*   **Reservation Interaction Rate**: Target > 12% of listing detail page visitors clicking the "Reserve" button.
*   **Mobile Booking Share**: Ensuring >= 50% of mock bookings occur successfully on mobile screen dimensions without layout breaks.
