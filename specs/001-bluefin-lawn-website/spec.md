# Feature Specification: Bluefin Lawn and Outdoor Solutions Website

**Feature Branch**: `001-bluefin-lawn-website`
**Created**: 2026-07-10
**Status**: Draft
**Input**: User description: "Build a single-page marketing website for Bluefin Lawn and Outdoor Solutions — a local lawn care and landscaping business. The site must include a hero section, services section, reviews section, contact form, and footer. It must be mobile-first, support dark mode, use Motion for React for animations, and be deployable on free-tier hosting."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Find and Evaluate the Business (Priority: P1)

A homeowner in the local area discovers Bluefin Lawn and Outdoor Solutions through a search engine or referral. They visit the website on their phone to learn what services are offered, check the quality of work through customer reviews, and decide whether to reach out for a quote.

**Why this priority**: This is the primary conversion funnel. Without a compelling hero, clear services, and social proof via reviews, visitors leave and never contact the business. This story alone constitutes the MVP.

**Independent Test**: A visitor can land on the homepage, scroll through services and reviews, and find the contact form — all without needing to navigate to another page.

**Acceptance Scenarios**:

1. **Given** a visitor arrives on the homepage via mobile browser, **When** they view the hero section, **Then** they see a clear headline, a call-to-action button, and a visual that represents lawn care.
2. **Given** a visitor has read the hero, **When** they scroll down, **Then** they see a grid of service cards with names, descriptions, and placeholder pricing.
3. **Given** a visitor has reviewed services, **When** they continue scrolling, **Then** they see all 17 Google reviews displayed in a visually engaging layout (marquee or masonry grid).
4. **Given** a visitor is convinced, **When** they reach the contact form, **Then** they can fill in their details and submit — and see a confirmation message.

---

### User Story 2 - Contact the Business (Priority: P2)

A homeowner who is already interested wants to request a quote. They fill out the contact form with their name, email, phone number, the service they're interested in, and a brief message describing their project. They expect to receive a response within one business day.

**Why this priority**: This is the core business goal. Every element of the site serves this conversion point.

**Independent Test**: A visitor can fill out the contact form, see validation feedback for invalid fields, and receive a confirmation message on submit.

**Acceptance Scenarios**:

1. **Given** a visitor reaches the contact form, **When** they leave a required field empty and click submit, **Then** they see an inline error message next to that field.
2. **Given** a visitor enters an invalid email address, **When** they click submit, **Then** they see an inline error message explaining the format.
3. **Given** a visitor fills out all required fields correctly, **When** they click submit, **Then** they see a success confirmation message.

---

### User Story 3 - Navigate the Site Efficiently (Priority: P3)

A visitor who knows what they want (e.g., they already know Bluefin offers tree services and want to learn more) should be able to jump directly to that section using the navigation bar. On mobile, the navigation collapses into a drawer.

**Why this priority**: Navigation improves usability but is not required for the MVP. A visitor can still convert by scrolling through the full page.

**Independent Test**: A visitor can click any navigation link and scroll to the correct section. On a phone, the hamburger menu opens a drawer with the same links.

**Acceptance Scenarios**:

1. **Given** a visitor is on the homepage, **When** they click "Services" in the navbar, **Then** the page scrolls smoothly to the services section.
2. **Given** a visitor is on a mobile device, **When** they tap the hamburger icon, **Then** a drawer slides open with all navigation links.
3. **Given** a visitor is browsing, **When** they notice the dark/light toggle in the navbar, **Then** they can switch themes and the entire page updates immediately.

---

### Edge Cases

- What happens when the page is viewed at 375px width (smallest supported)? All content must remain readable and usable without horizontal scroll.
- How does the site behave when JavaScript is disabled? The page should still display all text content; navigation links degrade to anchor-based scrolling.
- What happens when the contact form is submitted on a slow or unstable connection? The form shows a loading state and retries once before displaying an error.
- How does the site handle `prefers-reduced-motion`? All animations are disabled for users who have enabled this OS-level setting.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The site MUST display a hero section with a headline, supporting text, and a call-to-action button that scrolls to the contact form.
- **FR-002**: The site MUST display all 6 service offerings as cards in a responsive grid.
- **FR-003**: The site MUST display all 17 Google reviews in a visually engaging layout.
- **FR-004**: The site MUST include a contact form with fields for name, email, phone number, service interest, and message.
- **FR-005**: The contact form MUST validate all required fields client-side before submission.
- **FR-006**: The site MUST include a fixed navbar with links to all sections and a dark/light mode toggle.
- **FR-007**: The site MUST support dark mode across all pages and components.
- **FR-008**: The site MUST be fully responsive and tested at 375px, 768px, 1024px, and 1440px breakpoints.
- **FR-009**: The site MUST use Motion for React for all scroll-triggered animations with `whileInView`, initial state of opacity 0 and y 30, animated state of opacity 1 and y 0, and `viewport={{ once: true }}`.
- **FR-010**: The site MUST achieve a Lighthouse performance score of 90 or above on both mobile and desktop.
- **FR-011**: The site MUST include a footer with placeholder legal links (Privacy Policy, Terms of Service), copyright line, and placeholder social media links.
- **FR-012**: All business-facing content (reviews, service descriptions, service names, placeholder pricing, hero copy) MUST be stored in `/src/data/` TypeScript files and imported by components — never defined inline in JSX.
- **FR-013**: Every placeholder element MUST carry a `<!-- PLACEHOLDER — Awaiting owner input -->` comment in JSX or a `// PLACEHOLDER — Awaiting owner input` comment in TypeScript files.
- **FR-014**: Every unfinished backend connection MUST carry a `<!-- TODO — Connect after owner provides input: [description] -->` comment in JSX or a `// TODO — Connect after owner provides input: [description]` comment in TypeScript files.
- **FR-015**: The site MUST NOT contain any hardcoded passwords, API keys, or credentials.
- **FR-016**: The site MUST use the constitution-confirmed color palette (primary `#1A3C2A`, secondary `#2D6A4F`, accent `#D4A017`, background `#FFF7ED`) defined in Tailwind's theme configuration.
- **FR-017**: The site MUST use Poppins for headings and Open Sans for body text, loaded via Google Fonts.
- **FR-018**: The site MUST use shadcn/ui primitives for all interactive components (buttons, cards, inputs, navigation menus, drawers).
- **FR-019**: The contact form backend connection MUST remain a TODO placeholder until the owner provides an email address or form endpoint.
- **FR-020**: All animations MUST have a maximum duration of 0.6 seconds. Grid card layouts MUST use a stagger delay of 0.1 seconds per card.

### Key Entities

- **Review**: Represents a single Google review. Attributes: reviewer name, star rating (1-5), review text, date (optional), source ("Google").
- **Service**: Represents a service card. Attributes: service name, description, icon, placeholder pricing text, category (optional grouping).
- **NavSection**: Represents a navigation link. Attributes: label text, target section ID.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A first-time visitor can understand what Bluefin Lawn does, see all services, read customer reviews, and find the contact form within 60 seconds of landing on the homepage.
- **SC-002**: The site achieves a Lighthouse performance score of 90 or above on both mobile and desktop audits.
- **SC-003**: A visitor can complete the contact form from start to confirmation in under 2 minutes.
- **SC-004**: All 17 Google reviews are visible on the page without requiring the visitor to leave the site.
- **SC-005**: A non-technical owner (Jonathan) can update all placeholder content by editing files in `/src/data/` without modifying any component logic.
- **SC-006**: The site renders correctly and is fully usable at 375px viewport width with no horizontal scroll.
- **SC-007**: Dark mode is functional across all sections with no hardcoded color values in component files.
- **SC-008**: A global search for "PLACEHOLDER" in the codebase returns every unfinished content item, and a search for "TODO" returns every unfinished integration point.

## Assumptions

- The site is a single-page application with anchor-linked sections (no multi-page routing).
- Jonathan will provide real photos, real pricing, a logo, and social media links at a later date; placeholder content is acceptable for launch.
- The contact form does not send emails at launch; it displays a success message on the frontend only.
- The site will be deployed to a custom domain that Jonathan will connect at launch; for now, the free-tier hosting URL is acceptable.
- Google Fonts are loaded via preconnect hints and CSS import in index.html, not via Vite asset import. The Google Fonts URL is the only permitted external CDN dependency.
- The business operates during standard business hours; no after-hours booking or chat functionality is needed.
- The site does not require analytics tracking at launch.
- All content is in English; no internationalization is needed.
- The site does not require user authentication, accounts, or any form of login.
- The 17 Google reviews are available as text; exact reviewer names and dates will be provided by Jonathan.
- The business name "Bluefin Lawn and Outdoor Solutions" is final and does not require a logo for launch.
- The site is intended for a summer-only build window; all code must be simple enough for a non-technical owner to maintain.
