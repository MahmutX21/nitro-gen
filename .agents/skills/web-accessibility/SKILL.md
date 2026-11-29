---
name: web-accessibility
description: Apply practical accessibility requirements to web pages and interactive components. Use when creating or reviewing navigation, forms, dialogs, controls, media, color, keyboard behavior, or responsive UI.
---

# Web accessibility

Treat accessibility as part of implementation, not a final patch. Aim for WCAG 2.2 AA where applicable, while preserving simple, native browser behavior.

## Structure and semantics

- Use semantic landmarks (`header`, `nav`, `main`, `footer`) and a logical heading hierarchy. Give each page one clear primary heading.
- Use buttons for actions and links for navigation. Give controls accessible names that describe their purpose.
- Associate form controls with persistent labels; explain required fields and errors in text, not color alone.
- Provide useful alternative text for meaningful images; use empty alt text for decorative images. Avoid repeating nearby captions.

## Keyboard and focus

- Ensure every interactive element is reachable and operable with a keyboard, in a logical order.
- Keep a visible focus indicator; do not remove outlines without an equally clear replacement.
- Support Escape and sensible focus handling for dialogs, popovers, and menus. Do not trap focus unexpectedly.
- Do not rely on hover or pointer gestures alone. Provide equivalent keyboard and touch interactions.

## Visual access

- Maintain readable contrast for text, controls, and focus indicators; never communicate status by color alone.
- Support zoom and reflow without loss of content or functionality. Avoid fixed-width layouts that force horizontal scrolling on small screens.
- Keep text legible, line lengths comfortable, and tap targets comfortably usable.
- Respect `prefers-reduced-motion`; avoid flashing content and unnecessary motion.

## Dynamic feedback

- Make validation errors specific and associated with their fields. Preserve entered values after errors.
- Announce important asynchronous status changes appropriately (for example with a restrained live region), without making routine updates noisy.
- Ensure dialogs and expanded controls expose their state and relationships to assistive technology.

## Review checklist

- Navigate the entire experience with keyboard only and confirm visible, logical focus.
- Check accessible names, labels, alt text, heading order, contrast, zoom/reflow, and reduced-motion behavior.
- Prefer automated accessibility checks as a supplement; automated scans do not replace keyboard and screen-reader-oriented review.