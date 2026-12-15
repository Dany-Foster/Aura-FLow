import { Search } from "lucide-react"
import { useState } from "react"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover"

export default function FontComponent() {
  const [fontselected, setFontSelected] = useState<string>(
    "Sélectionner une police"
  )
  return (
    <div className="flex flex-col gap-2">
      <label className="block text-xs leading-6 font-semibold">
        Police de caractère
      </label>
      <Popover>
        <PopoverTrigger
          render={
            <Button variant="outline">
              <span className="flex-1 text-left">{fontselected}</span>
            </Button>
          }
        />
        <PopoverContent align="start" className="flex-1 px-4 py-2">
          <div className="flex items-center justify-start gap-1">
            <Search className="size-4 text-accent-foreground" />
            <Input
              placeholder="Rechercher une police..."
              className="border-none focus-visible:border-none focus-visible:ring-0 focus-visible:ring-offset-0"
            />
          </div>
        </PopoverContent>
      </Popover>
    </div>
  )
}
