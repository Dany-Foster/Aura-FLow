import { Button } from "@/Shared/components/button"
import { Input } from "@/Shared/components/input"
import { toHex } from "@/Shared/utils/utils"
import { RotateCcw } from "lucide-react"
import { useRef, useState } from "react"
import { useShallow } from "zustand/react/shallow"
import { ColorStateManagement } from "../Store/ColorManagement"
import type { ColorKey } from "../Types/Theme-type"

export function PalletteColorRow({
  colorKey,
  label,
}: {
  colorKey: ColorKey
  label: string
}) {
  const setThemeColor = ColorStateManagement((state) => state.ChangeColors)
  const actualColor = ColorStateManagement(
    useShallow((state) => state.CustomColors?.[colorKey])
  )

  const [hex, setHex] = useState<string>(() =>
    toHex(actualColor ? actualColor : "#000")
  )
  const resetColor = ColorStateManagement((state) => state.resetColor)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const applyHex = (value: string) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }

    if (!value) {
      return
    }
    timeoutRef.current = setTimeout(() => {
      // La couleur est appliquée uniquement
      // après que le sélecteur est resté immobile
      setHex(value.toUpperCase())
      if (/^#(?:[\da-f]{3}|[\da-f]{4}|[\da-f]{6}|[\da-f]{8})$/i.test(value))
        setThemeColor(colorKey, value)
    }, 300)
  }

  console.log(hex)

  if (!actualColor) return null

  return (
    <div className="flex items-center gap-2.5">
      <label
        className="relative size-8 shrink-0 overflow-hidden rounded-md border shadow-sm"
        style={{ backgroundColor: actualColor }}
        title={`Choisir la couleur : ${label}`}
      >
        <Input
          aria-label={`Choisir la couleur ${label}`}
          className="absolute inset-0 size-full cursor-pointer opacity-0"
          type="color"
          value={actualColor}
          onChange={(event) => applyHex(event.target.value)}
        />
      </label>
      <label
        className="min-w-0 flex-1 text-xs font-medium"
        htmlFor={`hex-${colorKey}`}
      >
        {label}
      </label>
      <Input
        id={`hex-${colorKey}`}
        aria-label={`Code HEX pour ${label}`}
        autoCapitalize="characters"
        className="h-8 w-1/2 font-mono text-xs uppercase"
        maxLength={9}
        value={hex}
        onChange={(event) => applyHex(event.target.value)}
        disabled
      />
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="size-8 shrink-0"
        aria-label={`Réinitialiser ${label}`}
        title={`Réinitialiser ${label}`}
        onClick={() => setHex(toHex(resetColor(colorKey)))}
      >
        <RotateCcw className="size-3.5" />
      </Button>
    </div>
  )
}
