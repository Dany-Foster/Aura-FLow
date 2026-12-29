import FontComponent from "@/Features/Fonts/Components/font-component"
import SelectTheme from "@/Features/Theme/Components/select-theme"
import { Button } from "@/Shared/components/button"
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/Shared/components/drawer"
import { ScrollArea } from "@/Shared/components/scroll-area"
import { Palette, Shuffle } from "lucide-react"
import { useState } from "react"
import { CloseCustomColor } from "../Store/ColorManagement"
import { useThemeManagementStore } from "../Store/ThemeManagement"
import { useTheme } from "../theme-provider"
import type { ThemeFont } from "../utils/color-theme"
import CustomRadius from "./custom-radius"
import CustomisationPallette from "./customisation-pallette"

export default function PalletteDrawer() {
  const [open, setOpen] = useState(false)
  const { themeMode, setTheme } = useTheme()
  const resetThemeColors = useThemeManagementStore(
    (state) => state.ResetThemeCustom
  )
  const load = useThemeManagementStore((state) => state.UpdateThemeCustom)
  const reset = useThemeManagementStore((state) => state.Reset)

  const handleOpenChange = (next: boolean) => {
    setOpen(next)
    if (!next) {
      reset()
      CloseCustomColor()
    } else load(themeMode.theme, themeMode.mode)
  }

  const resetTheme = () => {
    resetThemeColors()
  }

  const handleChangeTheme = (
    theme: keyof typeof ThemeFont,
    type: "dark" | "light" | "system"
  ) => {
    setTheme(theme, type)
  }

  return (
    <Drawer
      // disablePointerDismissal
      open={open}
      modal="trap-focus"
      onOpenChange={handleOpenChange}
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
        <ScrollArea className="h-[calc(100vh-8rem)] w-full">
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
            <CustomRadius />
            <FontComponent />
            <div>
              <label className="block text-xs leading-6 font-semibold">
                Barre latérale
              </label>
            </div>
          </div>
        </ScrollArea>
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
