import { ThemeFont } from "@/Features/Theme/utils/color-theme"
import { create } from "zustand"
import type { SavedCustomTheme, ThemeState } from "../Types/Theme-type"
import {
  ACTIVE_THEME_KEY,
  CHART_COLOR_KEYS,
  colorKey,
  CUSTOM_THEMES_KEY,
  getSystemTheme,
  initialThemes,
  readActiveId,
  readThemeMode,
  resolveColors,
  resolveMode,
  sanitize,
} from "../utils/Theme-utils"

export const useThemeManagementStore = create<ThemeState>((set, get) => ({
  SystemTheme: getSystemTheme,
  AllTheme: Object.entries(ThemeFont).map(([theme, value]) => ({
    theme,
    color: value.base,
  })),
  CustomThemes: initialThemes,
  ActiveCustomThemeId: readActiveId(initialThemes),
  ThemeColors: null,
  ThemeColorCustom: null,
  ItemColorSelected: null,
  UpdateThemeCustom: (theme, mode) =>
    set((state) => ({
      ThemeColorCustom: resolveColors(theme, resolveMode(mode), state),
    })),
  UpdateTheme: (theme, mode) =>
    set((state) => ({ ThemeColors: resolveColors(theme, mode, state) })),
  Reset: () => set({ ThemeColorCustom: null, ItemColorSelected: null }),
  ResetThemeCustom: () => {
    const stored = readThemeMode(),
      theme = stored?.theme ?? "default",
      mode = resolveMode(stored?.mode ?? "system")
    localStorage.removeItem(colorKey(theme, mode))
    localStorage.removeItem(ACTIVE_THEME_KEY)
    set({
      ActiveCustomThemeId: null,
      ThemeColors: { ...ThemeFont[theme][mode] },
      ThemeColorCustom: { ...ThemeFont[theme][mode] },
      ItemColorSelected: null,
    })
  },
  SaveCustomTheme: (name, baseTheme, mode) =>
    set((state) => {
      const clean = name.trim().slice(0, 40)
      if (!clean || !state.ThemeColorCustom) return {}
      const colorsByMode = {
        light: resolveColors(baseTheme, "light", state),
        dark: resolveColors(baseTheme, "dark", state),
      }
      const selected = resolveMode(mode)
      colorsByMode[selected] = sanitize(
        state.ThemeColorCustom,
        ThemeFont[baseTheme][selected]
      )
      const custom: SavedCustomTheme = {
        id: globalThis.crypto?.randomUUID?.() ?? String(Date.now()),
        name: clean,
        baseTheme,
        colorsByMode,
      }
      const CustomThemes = [...state.CustomThemes, custom]
      localStorage.setItem(CUSTOM_THEMES_KEY, JSON.stringify(CustomThemes))
      localStorage.setItem(ACTIVE_THEME_KEY, custom.id)
      return {
        CustomThemes,
        ActiveCustomThemeId: custom.id,
        ThemeColors: { ...colorsByMode[selected] },
        ThemeColorCustom: { ...colorsByMode[selected] },
        ItemColorSelected: null,
      }
    }),

  SetActiveCustomTheme: (id) => {
    if (id === null) localStorage.removeItem(ACTIVE_THEME_KEY)
    else {
      if (!get().CustomThemes.some((item) => item.id === id)) return
      localStorage.setItem(ACTIVE_THEME_KEY, id)
    }
    set({ ActiveCustomThemeId: id })
  },
  setThemeGlobal: (index, value) =>
    set((state) =>
      state.ThemeColors
        ? { ThemeColors: { ...state.ThemeColors, [index]: value } }
        : {}
    ),
  setTheme: (index, color) =>
    set((state) =>
      state.ThemeColorCustom
        ? { ThemeColorCustom: { ...state.ThemeColorCustom, [index]: color } }
        : {}
    ),
  resetChartPalette: () => {
    const stored = readThemeMode(),
      theme = stored?.theme ?? "default",
      mode = resolveMode(stored?.mode ?? "system")
    set((state) => {
      if (!state.ThemeColorCustom) return {}
      const ThemeColorCustom = { ...state.ThemeColorCustom }
      for (const key of CHART_COLOR_KEYS)
        ThemeColorCustom[key] = ThemeFont[theme][mode][key]
      return { ThemeColorCustom }
    })
  },
}))
