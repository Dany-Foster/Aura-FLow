import type { ChartColorKey, Mode, ThemeColors } from "../Types/Theme-type"

export const MODE_THEME_VALUES: Mode[] = ["dark", "light", "system"]

export function isMode(value: string | null): value is Mode {
  if (value === null) {
    return false
  }

  return MODE_THEME_VALUES.includes(value as Mode)
}

export const SERIES_KEYS: Partial<ChartColorKey>[] = [
  "--chart-1",
  "--chart-2",
  "--chart-3",
  "--chart-4",
  "--chart-5",
  "--chart-6",
  "--chart-7",
  "--chart-8",
]

export const COLOR_SETTINGS: { key: ChartColorKey; label: string }[] = [
  ...SERIES_KEYS.map((key, index) => ({ key, label: `Série ${index + 1}` })),
  { key: "--chart-highlight", label: "Mise en évidence" },
  { key: "--chart-positive", label: "Valeur positive" },
  { key: "--chart-negative", label: "Valeur négative" },
]

export const SEMANTIC_KEYS: Partial<ChartColorKey>[] = [
  "--chart-highlight",
  "--chart-positive",
  "--chart-negative",
]

export function colorFor(index: number, colors: ThemeColors): string {
  const key = index < 8 ? SERIES_KEYS[index] : SEMANTIC_KEYS[index - 8]
  return colors[key] ?? colors["--chart-1"]
}
