# agentic-brand

Shared brand system for the agentic app portfolio. Design tokens, typography, color, spacing, and shared component library consumed by all apps in the portfolio.

## What this is

A single source of truth for visual brand across all apps. When a color changes, a font updates, or a new component is added — it happens here and all apps get it.

## Structure (planned)

```
tokens/
  colors.ts          ← brand color palette + semantic tokens (primary, danger, etc.)
  typography.ts      ← font families, sizes, weights, line heights
  spacing.ts         ← spacing scale
  radius.ts          ← border radius values
  shadows.ts         ← elevation / shadow tokens
  animation.ts       ← duration and easing values

components/          ← shared UI components (Button, Input, Card, etc.)
  Button/
  Input/
  Card/
  ...

themes/
  health360/         ← Health360-specific theme overrides
  defaults/          ← base theme

dist/               ← built output (imported by apps as npm package)
```

## How apps consume it

Apps import the package directly:
```typescript
import { colors, spacing } from '@agentic/brand/tokens'
import { Button } from '@agentic/brand/components'
```

The package is published privately (or via local path during development).

## Portfolio

- `agentic-health360` — Health360 app (primary consumer)
- `agentic-sdlc` — SDLC platform (consumes tokens for any web portal)
- Future apps — all consume the same brand package
