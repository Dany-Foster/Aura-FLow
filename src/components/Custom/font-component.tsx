import { CaseSensitive, Check, ChevronDown, Search } from "lucide-react"
import { useState } from "react"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover"
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip"

const key = "AIzaSyDi26XksU-0HS8VIEUvkQfNfpQFBzyu-40"

export default function FontComponent() {
  const [fontselected, setFontSelected] = useState<string>(
    "Sélectionner une police"
  )

  const [value, setValue] = useState<string>("")

  return (
    <div className="flex flex-col gap-2">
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
          align="start"
          className="mt-1 w-87.75 flex-1 gap-0 overflow-hidden"
        >
          <div className="flex items-center justify-between gap-1 px-4 py-1">
            <div className="flex items-center justify-start">
              <Search className="size-4 text-accent-foreground" />
              <Input
                placeholder="Rechercher une police..."
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className="border-none focus-visible:border-none focus-visible:ring-0 focus-visible:ring-offset-0"
              />
            </div>
          </div>

          <div className="border-t border-border p-0" />
          <div className="flex w-full flex-col items-center justify-center gap-2 p-2">
            <FontCard
              title="Police 1"
              categories="Catégorie 1"
              onChange={setFontSelected}
              selection={fontselected}
            />
            <FontCard
              title="Police 2"
              categories="Catégorie 2"
              onChange={setFontSelected}
              selection={fontselected}
            />
            <FontCard
              title="Police 3"
              categories="Catégorie 3"
              onChange={setFontSelected}
              selection={fontselected}
            />
          </div>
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
