import { Button } from "@/Shared/components/button"
import { Slider } from "@/Shared/components/slider"
import { CircleOff } from "lucide-react"
import { useCallback, useEffect, useState } from "react"
import { useThemeManagementStore } from "../Store/ThemeManagement"

export default function CustomRadius() {
  const themeCustom = useThemeManagementStore((state) => state.ThemeColors)
  const setThemeGlobal = useThemeManagementStore(
    (state) => state.setThemeGlobal
  )
  // const TimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const ValueRadius = useCallback(() => {
    if (themeCustom === null || themeCustom === undefined) return [0]
    return parseFloat(themeCustom["--radius"].replace("rem", ""))
  }, [themeCustom])

  const [valueRadius, setValueRadius] = useState<number | number[]>(ValueRadius)

  useEffect(() => {
    const value = ValueRadius()
    if (valueRadius === value) return
    setValueRadius(value)
  }, [valueRadius, themeCustom, ValueRadius])

  const OnValueRadiusChange = (value: number | readonly number[]) => {
    if (value instanceof Array) value = value[0]
    // La couleur est appliquée uniquement
    // après que le sélecteur est resté immobile
    document.documentElement.style.setProperty("--radius", `${value}rem`)
    setValueRadius(value)
    setThemeGlobal("--radius", `${value}rem`)
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <label className="block text-xs leading-6 font-semibold">
          Arrondissement des bords
        </label>
        <span className="text-sm font-medium text-muted-foreground">
          {ValueRadius()} rem
        </span>
      </div>
      <div className="flex-1">
        <Slider
          value={ValueRadius()}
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
  )
}
