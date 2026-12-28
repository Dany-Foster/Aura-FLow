import type {
  ChartColorKey,
  ColorKey,
  Mode,
  SavedCustomTheme,
  Theme,
  ThemeColors,
  ThemeMode,
  ThemeState,
} from "../Types/Theme-type"
import { ThemeFont } from "./color-theme"
import { FONT_CATALOG } from "./font-catalog"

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

export const THEME_KEY = "Theme"

export const COLOR_PREFIX = "aura-flow:custom-colors:"
export const CUSTOM_THEMES_KEY = "aura-flow:custom-themes"
export const ACTIVE_THEME_KEY = "aura-flow:active-custom-theme"
export const THEME_EXISTANT = Object.keys(ThemeFont)
export const CHART_COLOR_KEYS: ColorKey[] = [
  "--chart-1",
  "--chart-2",
  "--chart-3",
  "--chart-4",
  "--chart-5",
  "--chart-6",
  "--chart-7",
  "--chart-8",
  "--chart-highlight",
  "--chart-positive",
  "--chart-negative",
]
export const COLOR_PATTERN =
  /^(#[0-9a-f]{3,8}|(?:oklch|hsl|hsla|rgb|rgba)\([0-9a-z.%\s,+/()-]+\))$/i
export const SAFE_PATTERN = /^[0-9a-z.%#(),/ +*-]+$/i
export const COLOR_PROPERTIES = new Set(
  Object.keys(ThemeFont.default.light).filter(
    (key) =>
      !key.startsWith("--font-") &&
      !key.startsWith("--shadow") &&
      key !== "--radius" &&
      key !== "--tracking-normal" &&
      key !== "--spacing"
  )
)
export const SAFE_FONTS = new Set([
  ...Object.values(ThemeFont).flatMap((theme) => [
    theme.light["--font-sans"],
    theme.light["--font-serif"],
    theme.light["--font-mono"],
    theme.dark["--font-sans"],
    theme.dark["--font-serif"],
    theme.dark["--font-mono"],
  ]),
  ...Object.values(FONT_CATALOG)
    .flat()
    .map((font) => font.cssValue),
])

export function getSystemTheme(): "dark" | "light" {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light"
}
export function resolveMode(mode: Mode): "dark" | "light" {
  return mode === "system" ? getSystemTheme() : mode
}
export function isTheme(value: unknown): value is Theme {
  if (typeof value !== "string") return false
  if (!THEME_EXISTANT.includes(value)) return false
  return THEME_EXISTANT.includes(value)
}
export function readThemeMode(): ThemeMode {
  try {
    const raw = JSON.parse(
      localStorage.getItem(THEME_KEY) ?? "{'theme':'default','mode':'system'}"
    ) as {
      theme?: string
      mode?: string
    }
    if (
      raw &&
      isTheme(raw.theme) &&
      (raw.mode === "dark" || raw.mode === "light" || raw.mode === "system")
    )
      return { theme: raw.theme, mode: raw.mode }
  } catch {
    return { theme: "default", mode: "system" }
  }
  return { theme: "default", mode: "system" }
}
export function colorKey(theme: Theme, mode: "dark" | "light") {
  return COLOR_PREFIX + theme + ":" + mode
}
export function isSafeValue(property: string, value: unknown): value is string {
  if (typeof value !== "string" || value.length > 180) return false
  const token = value.trim()
  if (/[;{}:<>\\]/.test(token)) return false
  if (property.startsWith("--font-")) return SAFE_FONTS.has(token)
  if (property.startsWith("--shadow") && property !== "--shadow-color")
    return SAFE_PATTERN.test(token)
  if (
    property === "--radius" ||
    property === "--tracking-normal" ||
    property === "--spacing"
  )
    return SAFE_PATTERN.test(token)
  return COLOR_PROPERTIES.has(property) && COLOR_PATTERN.test(token)
}
export function sanitize(candidate: unknown, base: ThemeColors): ThemeColors {
  const safe = { ...base }
  if (typeof candidate !== "object" || candidate === null) return safe
  for (const [key, value] of Object.entries(candidate)) {
    if (key in base && isSafeValue(key, value))
      (safe as unknown as Record<string, string>)[key] = value.trim()
  }
  return safe
}
export function readCustomColors(
  theme: Theme,
  mode: "dark" | "light"
): Partial<ThemeColors> {
  try {
    const raw = JSON.parse(
      localStorage.getItem(colorKey(theme, mode)) ?? "{}"
    ) as unknown
    const safe = sanitize(raw, ThemeFont[theme][mode]),
      base = ThemeFont[theme][mode]
    return Object.fromEntries(
      Object.entries(safe).filter(
        ([key, value]) => value !== base[key as keyof typeof base]
      )
    ) as Partial<ThemeColors>
  } catch {
    return {}
  }
}
function readCustomThemes(): SavedCustomTheme[] {
  try {
    const raw = JSON.parse(
      localStorage.getItem(CUSTOM_THEMES_KEY) ?? "[]"
    ) as unknown
    if (!Array.isArray(raw)) return []
    return raw.flatMap((item): SavedCustomTheme[] => {
      if (typeof item !== "object" || item === null) return []
      const value = item as Record<string, unknown>
      if (
        typeof value.id !== "string" ||
        typeof value.name !== "string" ||
        !value.name.trim() ||
        value.name.length > 40 ||
        !isTheme(value.baseTheme) ||
        typeof value.colorsByMode !== "object" ||
        value.colorsByMode === null
      )
        return []
      const colors = value.colorsByMode as Record<string, unknown>
      return [
        {
          id: value.id,
          name: value.name.trim(),
          baseTheme: value.baseTheme,
          colorsByMode: {
            light: sanitize(colors.light, ThemeFont[value.baseTheme].light),
            dark: sanitize(colors.dark, ThemeFont[value.baseTheme].dark),
          },
        },
      ]
    })
  } catch {
    return []
  }
}
export function readActiveId(themes: SavedCustomTheme[]) {
  const id = localStorage.getItem(ACTIVE_THEME_KEY)
  return id && themes.some((item) => item.id === id) ? id : null
}
export function resolveColors(
  theme: Theme,
  mode: "dark" | "light",
  state?: Pick<ThemeState, "CustomThemes" | "ActiveCustomThemeId">
): ThemeColors {
  const active = state?.CustomThemes.find(
    (item) => item.id === state.ActiveCustomThemeId
  )
  return active
    ? { ...active.colorsByMode[mode] }
    : { ...ThemeFont[theme][mode], ...readCustomColors(theme, mode) }
}

export const initialThemes = readCustomThemes()
