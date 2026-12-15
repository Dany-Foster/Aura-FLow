import { useThemeManagementStore } from "@/hooks/ThemeManagement"
import type { ThemeFont } from "@/lib/color-theme"
import { CircleOff, Palette, Shuffle } from "lucide-react"
import { useEffect, useState } from "react"
import { useTheme } from "../theme-provider"
import { Button } from "../ui/button"
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "../ui/drawer"
import SelectTheme from "../ui/select-theme"
import { Slider } from "../ui/slider"
import CustomisationPallette from "./customisation-pallette"
import { Select } from "../ui/select"

export default function PalletteDrawer() {
  const [open, setOpen] = useState(false)
  const { themeMode, setTheme } = useTheme()
  const resetThemeColors = useThemeManagementStore(
    (state) => state.ResetThemeCustom
  )
  const themeCustom = useThemeManagementStore((state) => state.ThemeColors)
  const setThemeGlobal = useThemeManagementStore(
    (state) => state.setThemeGlobal
  )
  // const TimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const [valueRadius, setValueRadius] = useState<number | undefined>(undefined)

  useEffect(() => {
    if (!themeCustom) return
    if (valueRadius != undefined) return
    const radius = themeCustom?.["--radius"] ?? "0rem"
    if (radius) {
      const value = parseFloat(radius.replace("rem", ""))
      setValueRadius(value)
    }
  }, [themeCustom, valueRadius])

  const resetTheme = () => {
    resetThemeColors()
    setValueRadius(undefined)
  }

  const handleChangeTheme = (
    theme: keyof typeof ThemeFont,
    type: "dark" | "light" | "system"
  ) => {
    setTheme(theme, type)
  }

  const OnValueRadiusChange = (value: number | readonly number[]) => {
    if (value instanceof Array) value = value[0]
    // La couleur est appliquée uniquement
    // après que le sélecteur est resté immobile
    document.documentElement.style.setProperty("--radius", `${value}rem`)
    setValueRadius(value)
    setThemeGlobal("--radius", `${value}rem`)
  }

  return (
    <Drawer
      open={open}
      modal="trap-focus"
      onOpenChange={setOpen}
      swipeDirection="right"
    >
      <DrawerTrigger render={<Button variant="outline" size="icon" />}>
        <Palette className="size-4" />
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Customisation</DrawerTitle>
          <DrawerDescription>
            Customiser votre couleur, font, selon vos goûts
          </DrawerDescription>
        </DrawerHeader>
        <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-4">
          <div className="flex flex-col gap-2">
            <label className="block text-xs leading-6 font-semibold">
              Couleur de theme
            </label>
            <div className="flex flex-1 items-center gap-2">
              <SelectTheme />
              <CustomisationPallette />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label className="block text-xs leading-6 font-semibold">
              Couleur de fond
            </label>
            <div className="flex justify-between gap-2">
              <Button
                onClick={() => handleChangeTheme(themeMode.theme, "light")}
                variant={themeMode.mode === "light" ? "default" : "outline"}
                className="flex-1"
              >
                Light
              </Button>
              <Button
                onClick={() => handleChangeTheme(themeMode.theme, "dark")}
                variant={themeMode.mode === "dark" ? "default" : "outline"}
                className="flex-1"
              >
                Dark
              </Button>
              <Button
                onClick={() => handleChangeTheme(themeMode.theme, "system")}
                variant={themeMode.mode === "system" ? "default" : "outline"}
                className="flex-1"
              >
                Système
              </Button>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <label className="block text-xs leading-6 font-semibold">
                Arrondissement des bords
              </label>
              <span className="text-sm font-medium text-muted-foreground">
                {valueRadius} rem
              </span>
            </div>
            <div className="flex-1">
              <Slider
                value={valueRadius ?? [0]}
                min={0}
                max={2}
                step={0.01}
                onValueChange={(value) => OnValueRadiusChange(value)}
              />
            </div>
            <div className="flex items-center justify-between gap-1">
              <Button
                className=""
                onClick={() => OnValueRadiusChange(0)}
                data-active={valueRadius === 0}
                variant="outline"
              >
                <CircleOff />
              </Button>
              <Button
                variant="outline"
                onClick={() => OnValueRadiusChange(0.25)}
                data-active={valueRadius === 0.25}
                className="flex-1"
              >
                XS
              </Button>
              <Button
                variant="outline"
                onClick={() => OnValueRadiusChange(0.375)}
                data-active={valueRadius === 0.375}
                className="flex-1"
              >
                SM
              </Button>
              <Button
                variant="outline"
                onClick={() => OnValueRadiusChange(0.5)}
                data-active={valueRadius === 0.5}
                className="flex-1"
              >
                MD
              </Button>
              <Button
                variant="outline"
                onClick={() => OnValueRadiusChange(0.625)}
                data-active={valueRadius === 0.625}
                className="flex-1"
              >
                LG
              </Button>
              <Button
                variant="outline"
                onClick={() => OnValueRadiusChange(0.75)}
                data-active={valueRadius === 0.75}
                className="flex-1"
              >
                XL
              </Button>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label className="block text-xs leading-6 font-semibold">
              Police de caractère
            </label>
            <Select></Select>
          </div>
        </div>
        <DrawerFooter>
          <div className="flex flex-row gap-2">
            <Button className="flex-1 items-center gap-4">
              <Shuffle className="size-4" />
              <span className="">Enregistrer</span>
            </Button>
            <Button
              variant="secondary"
              className="border-forgroound flex-1 border"
              onClick={resetTheme}
            >
              Réinitialiser par défaut
            </Button>
          </div>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
