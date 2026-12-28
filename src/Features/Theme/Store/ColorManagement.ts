import { create } from "zustand"
import type { ColorKey, ThemeColors } from "../Types/Theme-type"
import { COLOR_PATTERN } from "../utils/Theme-utils"
import { useThemeManagementStore } from "./ThemeManagement"

const COLOR_KEYS: Partial<ColorKey>[] = [
  "--background",
  "--foreground",
  "--card",
  "--card-foreground",
  "--popover",
  "--popover-foreground",
  "--primary",
  "--primary-foreground",
  "--secondary",
  "--secondary-foreground",
  "--muted",
  "--muted-foreground",
  "--accent",
  "--accent-foreground",
  "--destructive",
  "--destructive-foreground",
  "--sidebar",
  "--sidebar-accent",
  "--sidebar-accent-foreground",
  "--sidebar-border",
  "--sidebar-foreground",
  "--sidebar-primary",
  "--sidebar-primary-foreground",
  "--sidebar-ring",
  "--chart-1",
  "--chart-2",
  "--chart-3",
  "--chart-4",
  "--chart-5",
  "--chart-6",
  "--chart-7",
  "--chart-8",
  "--chart-highlight",
  "--sidebar-accent-foreground",
  "--sidebar-border",
  "--sidebar-foreground",
  "--sidebar-primary",
  "--sidebar-primary-foreground",
  "--sidebar-ring",
]

export const LoadColor = () => {
  const Theme = useThemeManagementStore.getState().ThemeColorCustom
  if (!Theme) return

  return Object.fromEntries(
    COLOR_KEYS.map((color) => [color, Theme[color]])
  ) as Partial<ThemeColors>
}

interface ColorState {
  InitialColors: Partial<ThemeColors> | null
  CustomColors: Partial<ThemeColors> | null
  setInitialColors: (colors: Partial<ThemeColors> | undefined) => void
  resetCustomColors: () => void
  resetColor: (key: ColorKey) => string
  ChangeColors: (key: ColorKey, value: string) => void
  DeleteAllColors: () => void
}

export const ColorStateManagement = create<ColorState>((set, get) => ({
  InitialColors: null,
  CustomColors: null,
  DeleteAllColors: () => {
    set({
      InitialColors: null,
      CustomColors: null,
    })
  },
  setInitialColors: (colors) => {
    if (colors) {
      set({
        InitialColors: colors,
        CustomColors: colors,
      })
    }
  },
  resetCustomColors: () => {
    set({
      CustomColors: get().InitialColors,
    })
  },

  resetColor: (key) => {
    set((state) =>
      state.CustomColors
        ? {
            CustomColors: {
              ...state.CustomColors,
              [key]: state.InitialColors?.[key],
            },
          }
        : {}
    )

    return get().InitialColors?.[key] as string
  },

  ChangeColors: (key, value) => {
    if (COLOR_PATTERN.test(value)) {
      set((state) =>
        state.CustomColors
          ? {
              CustomColors: {
                ...state.CustomColors,
                [key]: value,
              },
            }
          : {}
      )
    }
  },
}))

export const SetItemColorSelected = (name: string) => {
  useThemeManagementStore.setState({ ItemColorSelected: { name } })
}

export const CloseCustomColor = () => {
  ColorStateManagement.getState().DeleteAllColors()
}
