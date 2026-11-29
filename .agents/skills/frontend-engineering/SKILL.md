---
name: frontend-engineering
description: Build and refine production-quality, responsive web interfaces with the repository's existing stack. Use when implementing pages, components, interactions, or visual refinements.
---

# Frontend engineering

Implement the intended experience, not just a static screenshot. First inspect the repository and follow its existing framework, package manager, naming, and styling conventions. Do not replace working project structure or add dependencies without a clear need.

## Implementation workflow

1. Inspect the app entry points, existing components, styles, assets, scripts, and available checks.
2. Break the page into appropriately sized reusable components. Keep content, presentation, and interaction logic easy to understand.
3. Build the core layout and visual hierarchy first, then add responsive behavior, states, and fine visual polish.
4. Reuse design tokens and component patterns. Avoid scattered magic values and unnecessary abstractions.
5. Use the project's existing icon or image assets when available. Do not invent nonexistent asset paths. If external imagery is needed, use an appropriate available asset source and preserve a graceful fallback.
6. Make every visible control meaningful: links navigate, buttons act, forms validate and give feedback, and menus work with keyboard and touch.
7. Run the available lint, typecheck, test, or build commands. Fix issues introduced by the change and report checks that could not be run.

## Quality bar

- Use semantic HTML and native controls before custom widgets.
- Keep components responsive, readable, and robust to longer text, missing data, and narrow viewports.
- Provide clear focus, hover, active, disabled, loading, success, and error states where appropriate.
- Avoid placeholder links, dead buttons, fake functionality, console errors, and content that overflows its container.
- Keep visual styles cohesive. Prefer deliberate spacing and typography over adding more borders, shadows, or decoration.
- Do not introduce a heavy library for a small interaction that can be implemented cleanly with the current stack.

## Verification

Check the actual changed page in the available test or preview workflow when possible. Review at least a mobile and desktop viewport, keyboard focus visibility, interaction states, and browser console output. Treat visual polish and functional correctness as equally important.