import { colors } from "../tokens/colors"

/**
 * Health360 theme.
 * Extends the base brand tokens with health-domain-specific semantic colors.
 *
 * Health metric color system:
 *   good    → green  (on track, within healthy range)
 *   moderate → amber  (borderline, worth monitoring)
 *   concern  → red    (outside healthy range, action needed)
 *   neutral  → slate  (no status, informational)
 */

export const health360Theme = {
  // Re-export base palette for convenience
  colors: {
    ...colors,

    // Health-specific semantic colors
    health: {
      good: {
        light: "#dcfce7",
        DEFAULT: "#16a34a",
        dark: "#14532d",
      },
      moderate: {
        light: "#fef9c3",
        DEFAULT: "#d97706",
        dark: "#78350f",
      },
      concern: {
        light: "#fee2e2",
        DEFAULT: "#dc2626",
        dark: "#7f1d1d",
      },
      neutral: {
        light: colors.neutral[100],
        DEFAULT: colors.neutral[500],
        dark: colors.neutral[700],
      },
    },

    // Device/sync status colors
    sync: {
      connected: "#16a34a",
      syncing: "#2563eb",
      error: "#dc2626",
      disconnected: colors.neutral[400],
    },
  },
} as const

export type Health360Theme = typeof health360Theme
