export interface ColorShade {
  shade: string
  hex: string
}

export interface ColorFamily {
  name: string
  key: string
  shades: ColorShade[]
}

export const primaryColors: ColorFamily = {
  name: "CareNGen Red",
  key: "primary",
  shades: [
    { shade: "950", hex: "#4d120d" },
    { shade: "900", hex: "#7b1e13" },
    { shade: "800", hex: "#992213" },
    { shade: "700", hex: "#c0290e" },
    { shade: "600", hex: "#c0290e" },
    { shade: "500", hex: "#f75318" },
    { shade: "400", hex: "#f9773e" },
    { shade: "300", hex: "#fca775" },
    { shade: "200", hex: "#fdcbab" },
    { shade: "100", hex: "#ffe7d5" },
  ],
}

export const secondaryColors: ColorFamily = {
  name: "CareNGen Teal",
  key: "secondary",
  shades: [
    { shade: "950", hex: "#192933" },
    { shade: "900", hex: "#2b404e" },
    { shade: "800", hex: "#304c5a" },
    { shade: "700", hex: "#32596c" },
    { shade: "600", hex: "#34667b" },
    { shade: "500", hex: "#3f849b" },
    { shade: "400", hex: "#5ba0b5" },
    { shade: "300", hex: "#90c2d0" },
    { shade: "200", hex: "#bddce4" },
    { shade: "100", hex: "#dcedf1" },
  ],
}

export const neutralColors: ColorFamily = {
  name: "Neutral",
  key: "neutral",
  shades: [
    { shade: "950", hex: "#262626" },
    { shade: "900", hex: "#333333" },
    { shade: "800", hex: "#454545" },
    { shade: "700", hex: "#4f4f4f" },
    { shade: "600", hex: "#5d5d5d" },
    { shade: "500", hex: "#6d6d6d" },
    { shade: "400", hex: "#888888" },
    { shade: "300", hex: "#b0b0b0" },
    { shade: "200", hex: "#d1d1d1" },
    { shade: "100", hex: "#e7e7e7" },
  ],
}

export const statusColors: ColorFamily[] = [
  {
    name: "Danger",
    key: "danger",
    shades: [
      { shade: "700", hex: "#b91c1c" },
      { shade: "600", hex: "#dc2626" },
      { shade: "500", hex: "#ef4444" },
      { shade: "400", hex: "#f87171" },
      { shade: "300", hex: "#fca5a5" },
      { shade: "200", hex: "#fecaca" },
      { shade: "100", hex: "#fee2e2" },
      { shade: "50",  hex: "#fef2f2" },
    ],
  },
  {
    name: "Warning",
    key: "warning",
    shades: [
      { shade: "700", hex: "#b45309" },
      { shade: "600", hex: "#d97706" },
      { shade: "500", hex: "#f59e0b" },
      { shade: "400", hex: "#fbbf24" },
      { shade: "300", hex: "#fcd34d" },
      { shade: "200", hex: "#fde68a" },
      { shade: "100", hex: "#fef3c7" },
      { shade: "50",  hex: "#fffbeb" },
    ],
  },
  {
    name: "Success",
    key: "success",
    shades: [
      { shade: "700", hex: "#15803d" },
      { shade: "600", hex: "#16a34a" },
      { shade: "500", hex: "#22c55e" },
      { shade: "400", hex: "#4ade80" },
      { shade: "300", hex: "#86efac" },
      { shade: "200", hex: "#bbf7d0" },
      { shade: "100", hex: "#dcfce7" },
      { shade: "50",  hex: "#f0fdf4" },
    ],
  },
  {
    name: "Info",
    key: "info",
    shades: [
      { shade: "700", hex: "#1d4ed8" },
      { shade: "600", hex: "#2563eb" },
      { shade: "500", hex: "#3b82f6" },
      { shade: "400", hex: "#60a5fa" },
      { shade: "300", hex: "#93c5fd" },
      { shade: "200", hex: "#bfdbfe" },
      { shade: "100", hex: "#dbeafe" },
      { shade: "50",  hex: "#eff6ff" },
    ],
  },
]

export const allPalettes: ColorFamily[] = [
  primaryColors,
  secondaryColors,
  neutralColors,
  ...statusColors,
]
