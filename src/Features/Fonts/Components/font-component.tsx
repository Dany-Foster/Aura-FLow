import { Button } from "@/Shared/components/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/Shared/components/popover"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/Shared/components/tooltip"
import { CaseSensitive, ChevronDown } from "lucide-react"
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
