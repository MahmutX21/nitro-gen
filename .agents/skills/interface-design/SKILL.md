---
name: interface-design
description: Plan a distinctive, polished website interface before implementation. Use when choosing visual direction, layout, typography, color, imagery, content hierarchy, or reusable UI patterns.
---

# Interface design

Design with a clear point of view and the user's goal in mind. Do not default to a generic SaaS landing page, a pile of cards, or decorative gradients. Make the visual direction feel intentional and specific to the product.

## Before designing

- Identify the audience, primary task, key content, and one main action for each page.
- If essential context is missing, make a small set of sensible assumptions and state them; do not block on minor details.
- Choose a coherent visual concept (for example editorial, warm and tactile, technical, playful, or quiet luxury) and carry it through the whole page.
- Establish a compact design system: colors with semantic roles, a type scale, spacing rhythm, content widths, border/radius rules, and elevation. Prefer a restrained palette with strong contrast and a deliberate accent.

## Layout and content

- Put the most important message and action first. Use meaningful headings, concise copy, and realistic content rather than filler.
- Create hierarchy through scale, spacing, alignment, and contrast—not by making every section a different style.
- Use a strong composition with varied section layouts where appropriate. Avoid unnecessary containers, repeated identical cards, and oversized empty hero areas.
- Make navigation, calls to action, and the next step obvious. Keep page sections focused on a user need.
- Choose imagery that supports the product and composition. Preserve sensible crops and aspect ratios; do not use imagery as a substitute for content hierarchy.

## Responsive behavior

- Design for narrow screens as a first-class layout, not a desktop page squeezed smaller.
- Define how navigation, grids, type, spacing, and media adapt at practical breakpoints.
- Prevent horizontal overflow, clipped controls, and awkward line lengths. Keep primary actions easy to reach and tap.

## Motion and polish

- Use motion sparingly to clarify state or guide attention; respect reduced-motion preferences.
- Specify hover, focus, active, disabled, loading, empty, and error states for interactive elements where relevant.
- Polish the details: consistent alignment, balanced whitespace, legible line lengths, deliberate image treatment, and a coherent icon style. Avoid emoji as a substitute for interface icons.

## Handoff

Record the design direction and key decisions in the implementation or a short design note. Keep tokens and repeated patterns consistent; do not introduce one-off styles without a reason. Validate the finished page at both mobile and desktop sizes.