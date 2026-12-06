# HollowSpace design contract

## Art direction
A restrained nocturnal storefront: near-black plum surfaces, soft violet/cyan spectral accents, editorial Manrope typography, and a small orbital motif. The atmosphere is intentional; the content remains the product. Avoid adding stock imagery, emoji decoration, excessive glass panels, generic dashboard widgets, or gradient-on-everything.

## Tokens
- Canvas: `#08070c`; elevated surface: `#100e16`; quiet surface: `#0b0a0f`
- Primary text: `#f7f5fb`; muted text: `#a39eaf`; divider: `#24212d`
- Accent: violet `#a855f7`, cyan `#29d7f2`; gradients are reserved for key emphasis/primary action.
- Typography: Manrope for UI and headings; DM Mono for compact metadata and labels.
- Radius: 6–10px; borders are subtle and structural, not decorative.

## Layout
- Content max-width 1100px, fluid gutters, mobile-first single-column cards.
- Hero is the visual anchor; secondary sections use generous vertical rhythm and concise copy.
- Navigation, price/action rows, and card internals align consistently.
- At mobile widths, prioritize readable text and reachable actions over decorative composition.

## Interaction and accessibility
- Every navigation affordance must be a real link; stateful actions are buttons.
- Inputs have programmatic labels, visible focus, and status feedback via live regions.
- Respect `prefers-reduced-motion`; animation is ambient and never required to understand content.
- Keep contrast legible and avoid relying on color alone to communicate status.

## Truthfulness
- Never imply a payment, fulfillment, authentication, or redemption flow is live unless its backend integration is implemented and tested.
- Do not publish invented testimonials, stock availability, trust claims, or security guarantees.
- Static Pages and server-side capabilities must be distinguished in UI and deployment documentation.

## Review checklist
- [ ] Desktop and narrow-mobile layout checked (including 320px)
- [ ] Keyboard-only navigation and visible focus
- [ ] Reduced-motion behavior
- [ ] Every visible CTA has a working destination/action
- [ ] Deep-link refresh and asset paths on GitHub Pages
- [ ] API failures and unconfigured integrations are clear
- [ ] Tests and production build pass
