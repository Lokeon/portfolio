# lokeon. design system

Use **lokeon.** in lowercase, including the final period. Set Kevin López Cala’s motto on two lines when space permits.

> Security by design.  
> Automation by default.

## Palette

Edit shared values in `src/styles/tokens.css`. Use the semantic custom properties in component styles.

| Token | Value | Use |
| --- | --- | --- |
| --background | #141414 | Page canvas |
| --surface | #262626 | Raised areas and diffuse highlights |
| --text-muted | #888888 | Supporting text on the page canvas only |
| --text-secondary | #B3B3B3 | Secondary copy and captions |
| --text-primary | #E7E5DF | Headings, body copy and focus indicators |

Muted text on the surface falls below 4.5:1 contrast. Use secondary text over gradients or surfaces. Keep keyboard focus visible.

## Type and composition

Use the self-hosted Satoshi variable font with system fallbacks and swap loading. Set body copy at 1rem with 1.5 line height. Reserve the fluid display size and tight tracking for short headings. Use the lead size for the role and slightly enlarged primary text for the two-line motto.

Use fluid gutters and generous negative space. Offset secondary content from the main heading while preserving reading order in the DOM. Let text wrap and the page grow on small screens. Use soft radial gradients for a blurred backdrop without hard dividers.

## Motion

Use the shared duration and easing for short transitions. The introduction and navigation fade in together. Links brighten over a diffuse highlight on hover and keyboard focus. The elliptical backdrop drifts slowly. Reduced motion keeps the backdrop still, skips the entrance and makes feedback immediate. Keep content visible without animation and avoid delaying interaction.
