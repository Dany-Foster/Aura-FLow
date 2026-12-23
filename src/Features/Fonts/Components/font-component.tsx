import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { CaseSensitive, Check, ChevronDown } from "lucide-react"
import { useState } from "react"
import FontScrollData from "./font-scroll-data"

export default function FontComponent() {
  const [fontselected, setFontSelected] = useState<string>(
    "Sélectionner une police"
  )
  return (
    <div className="relative flex flex-col gap-2">
      <label className="block text-xs leading-6 font-semibold">
        Police de caractère
      </label>
      <Popover>
        <div className="flex w-full items-center justify-between gap-2">
          <PopoverTrigger
            render={
              <Button variant="outline" className="flex flex-1 justify-between">
                <span className="flex-1 text-left">{fontselected}</span>
                <ChevronDown />
              </Button>
            }
          />
          <Tooltip>
            <TooltipTrigger
              render={
                <Button variant="outline" size="icon">
                  <CaseSensitive />
                </Button>
              }
            />
            <TooltipContent>
              <p>Personnaliser le police choisie</p>
            </TooltipContent>
          </Tooltip>
        </div>
        <PopoverContent
          className="absolute mt-1 w-87.75 flex-1 gap-0 overflow-hidden"
          align="start"
          side="bottom"
        >
          <FontScrollData
            setFontSelected={setFontSelected}
            fontselected={fontselected}
          />
        </PopoverContent>
      </Popover>
    </div>
  )
}

const FontCard = ({
  title,
  categories,
  onChange,
  selection,
}: {
  title: string
  categories: string
  onChange: (title: string) => void
  selection?: string
}) => {
  return (
    <div
      className="relative flex w-full cursor-pointer flex-col gap-1 rounded-md px-4 py-2 hover:bg-muted"
      onClick={() => onChange(title)}
    >
      <h1 className="text-md font-semibold">{title}</h1>
      <p className="text-xs text-muted-foreground">{categories}</p>
      {selection === title && (
        <div className="absolute top-2 right-2">
          <Check className="size-4" />
        </div>
      )}
    </div>
  )
}
