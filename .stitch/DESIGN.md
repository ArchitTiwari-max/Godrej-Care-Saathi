# Design System Documentation: Professional Care & Sophisticated Guidance

## 1. Overview & Creative North Star
### The Creative North Star: "The Empathetic Architect"
This design system moves beyond the cold, utilitarian nature of corporate healthcare apps to create a space that feels both authoritative and deeply human. We reject the "standard grid" in favor of an **Editorial Layering** approach. By treating the mobile screen as a high-end digital broadsheet, we balance the heritage of the brand with a forward-thinking, "mobile-first" elegance.

**Key Principles:**
*   **Intentional Asymmetry:** Break the vertical monotony by offsetting headlines or using varied card widths to guide the eye.
*   **Tonal Authority:** Trust is built through the depth of `#810055` (Deep Purple) against the breathable calm of `#faf9f4`.
*   **Breathing Room:** We use aggressive white space (Scale 8 to 16) to ensure the user never feels overwhelmed during care-focused interactions.

---

## 2. Colors & Surface Philosophy
The palette is rooted in a "Warm Professionalism." We use the Deep Purple to signify leadership and the Cool Grey to provide a clinical yet inviting canvas.

### Palette (HEX)
- `background`: #faf9f4
- `on_background`: #1b1c19
- `primary`: #590039
- `primary_container`: #810055
- `on_primary`: #ffffff
- `surface`: #faf9f4
- `surface_container_lowest`: #ffffff
- `on_surface_variant`: #554149
- `error`: #ba1a1a

### The "No-Line" Rule
**Strict Mandate:** Prohibit the use of 1px solid borders for sectioning. 
Boundaries must be defined solely through background color shifts or subtle tonal transitions.

### Surface Hierarchy & Nesting
- **Base:** `surface` (#faf9f4)
- **Interactive Cards:** `surface-container-lowest` (#ffffff)
- **Depth:** move from darker backgrounds to lighter foregrounds to "lift" content.

---

## 3. Typography
- **Headlines (Manrope):** Geometric authority. High-contrast scaling.
- **Body (Inter):** Focus on legibility and line-height.

---

## 4. Components
### Buttons
- **Primary:** Solid `primary` background, `on_primary` text. `xl` (1.5rem) roundedness.
### Input Fields
- **Style:** Minimalist. Background `surface_container_highest` with bottom-only focus bar.
### Cards
- Corner radius: `xl` (1.5rem). Bleed to edge or significant 1rem margin.

---

## 5. Do’s and Don’ts
- **DO** use asymmetrical margins for an editorial feel.
- **DON’T** use pure black (#000000) for text. Use `on_surface` (#1b1c19).
- **DON’T** use dividers; use white space instead.
