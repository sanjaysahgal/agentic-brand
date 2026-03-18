/**
 * Spacing, border radius, shadow, and motion tokens.
 * All apps share this scale.
 */

export const spacing = {
  // 4px base grid
  0:    "0px",
  px:   "1px",
  0.5:  "2px",
  1:    "4px",
  1.5:  "6px",
  2:    "8px",
  2.5:  "10px",
  3:    "12px",
  3.5:  "14px",
  4:    "16px",
  5:    "20px",
  6:    "24px",
  7:    "28px",
  8:    "32px",
  9:    "36px",
  10:   "40px",
  12:   "48px",
  14:   "56px",
  16:   "64px",
  20:   "80px",
  24:   "96px",
  32:   "128px",
} as const

export const borderRadius = {
  none:  "0px",
  sm:    "4px",
  DEFAULT: "8px",
  md:    "8px",
  lg:    "12px",
  xl:    "16px",
  "2xl": "24px",
  full:  "9999px",
} as const

export const shadows = {
  sm:      "0 1px 2px 0 rgb(0 0 0 / 0.05)",
  DEFAULT: "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
  md:      "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
  lg:      "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
  xl:      "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
  none:    "none",
} as const

export const motion = {
  duration: {
    fast:    "100ms",
    normal:  "200ms",
    slow:    "300ms",
    slower:  "500ms",
  },
  easing: {
    DEFAULT: "cubic-bezier(0.4, 0, 0.2, 1)",
    in:      "cubic-bezier(0.4, 0, 1, 1)",
    out:     "cubic-bezier(0, 0, 0.2, 1)",
    linear:  "linear",
  },
} as const
