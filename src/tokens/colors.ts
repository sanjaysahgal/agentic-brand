/**
 * Color tokens for the agentic brand portfolio.
 *
 * Naming convention:
 *   brand.*    — core brand palette (used across all apps)
 *   semantic.* — purpose-driven colors (success, warning, danger)
 *   neutral.*  — grays for text, backgrounds, borders
 *
 * Apps extend these with domain-specific tokens (e.g. health metric colors).
 * Never use raw hex values outside this file.
 */

export const colors = {
  // Core brand — confident teal-blue
  brand: {
    50:  "#eefbf8",
    100: "#d5f5ef",
    200: "#aeeade",
    300: "#78d9c8",
    400: "#42c1ad",
    500: "#27a593",  // primary
    600: "#1e8577",
    700: "#1b6b61",
    800: "#1a554e",
    900: "#1a4641",
    950: "#092926",
  },

  // Neutrals — slate for clean, modern UI
  neutral: {
    50:  "#f8fafc",
    100: "#f1f5f9",
    200: "#e2e8f0",
    300: "#cbd5e1",
    400: "#94a3b8",
    500: "#64748b",
    600: "#475569",
    700: "#334155",
    800: "#1e293b",
    900: "#0f172a",
    950: "#020617",
  },

  // Semantic — shared meaning across all apps
  semantic: {
    success: {
      light: "#dcfce7",
      DEFAULT: "#16a34a",
      dark: "#14532d",
    },
    warning: {
      light: "#fef9c3",
      DEFAULT: "#ca8a04",
      dark: "#713f12",
    },
    danger: {
      light: "#fee2e2",
      DEFAULT: "#dc2626",
      dark: "#7f1d1d",
    },
    info: {
      light: "#dbeafe",
      DEFAULT: "#2563eb",
      dark: "#1e3a8a",
    },
  },
} as const

export type Colors = typeof colors
