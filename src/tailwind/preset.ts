import type { Config } from "tailwindcss"
import { colors } from "../tokens/colors"
import { typography } from "../tokens/typography"
import { borderRadius, shadows } from "../tokens/spacing"

/**
 * Tailwind CSS preset for the agentic brand portfolio.
 * All apps extend this preset — they do not redefine brand tokens.
 *
 * Usage in tailwind.config.ts:
 *   import { tailwindPreset } from "agentic-brand/tailwind"
 *   export default { presets: [tailwindPreset], ... }
 */

export const tailwindPreset: Omit<Config, "content"> = {
  theme: {
    extend: {
      colors: {
        brand: colors.brand,
        neutral: colors.neutral,
        success: colors.semantic.success,
        warning: colors.semantic.warning,
        danger: colors.semantic.danger,
        info: colors.semantic.info,
      },
      fontFamily: {
        sans: typography.fontFamily.sans,
        mono: typography.fontFamily.mono,
      },
      fontSize: typography.fontSize as Config["theme"] extends object ? any : never,
      fontWeight: typography.fontWeight,
      letterSpacing: typography.letterSpacing,
      borderRadius,
      boxShadow: shadows,
    },
  },
}
