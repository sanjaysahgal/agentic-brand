# agentic-brand — Product Vision

## What it is

agentic-brand is the shared visual identity system for the agentic app portfolio. It defines colors, typography, spacing, and reusable UI components once — and every app in the portfolio inherits them automatically.

## The problem it solves

Without a shared brand system, every app builds its own buttons, its own color palette, its own spacing conventions. They drift apart. A brand refresh requires changes in every app. A new app starts from scratch.

agentic-brand makes the brand a single versioned package. When it changes, every app gets the update. When a new app is built, it inherits the full brand system immediately.

## Design principles

**Tokens first.** Colors, spacing, and typography are defined as tokens — named values with semantic meaning (`color.primary`, `spacing.md`, not `#3B82F6`, `16px`). Components are built from tokens. Apps can theme by overriding tokens, not by forking components.

**Per-app themes.** Each app in the portfolio can have its own visual identity while sharing the same component foundation. Health360 has its own color palette and personality. A future productivity app would have its own. The component behavior and structure are shared; the visual expression is per-app.

**Design and code in sync.** The token definitions in this repo are the source of truth for both Figma (via the Tokens Studio plugin or similar) and code. There is no manual hand-off between design and code for brand values.

## Who uses it

| Role | How |
|---|---|
| Designers | Figma library fed from these tokens |
| Frontend engineers | Import tokens and components directly in app code |
| New app teams | Add the package, apply a theme — brand is ready |
