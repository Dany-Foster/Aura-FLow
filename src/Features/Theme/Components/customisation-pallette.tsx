import { Button } from "@/Shared/components/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/Shared/components/dialog"
import { CustomPalette } from "@/Shared/components/palette"
import { Palette } from "lucide-react"
import { useState } from "react"
import {
  CloseCustomColor,
  ColorStateManagement,
  LoadColor,
} from "../Store/ColorManagement"
import PersonnalisationTabs from "./personnlisation-tabs"

export default function CustomisationPallette() {
  const [open, setOpen] = useState(false)
  const setColorsState = ColorStateManagement((state) => state.setInitialColors)
  const handleOpenChange = (next: boolean) => {
    if (!next) {
      setOpen(next)
      CloseCustomColor()
    }
    setOpen(next)
    setColorsState(LoadColor())
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger render={<Button variant="outline" size="icon" />}>
        <Palette className="size-4" />
      </DialogTrigger>
      <DialogContent className="min-w-[calc(100%-2rem)] lg:max-w-300 lg:min-w-0">
        <DialogHeader>
          <DialogTitle>
            <div className="flex items-center gap-2">
              <CustomPalette className="size-4" />
              <span>Personnalisation du thème</span>
            </div>
          </DialogTitle>
          <DialogDescription>
            Les changements restent en aperçu jusqu’à validation. Annuler ou
            fermer conserve le thème actif ; un nouveau thème ne s’applique
            qu’après confirmation.
          </DialogDescription>
        </DialogHeader>
        <div className="justify-arround flex min-h-102 min-w-full items-start gap-2">
          <PersonnalisationTabs />
        </div>
        <DialogFooter className="">
          <div className="flex w-full justify-end gap-2">
            <Button type="button" variant="outline" className="w-auto">
              Enregistrer les couleurs
            </Button>
            <Button type="button" variant="destructive" className="w-auto">
              Reinitialiser
            </Button>
            {/* {!creating ? (
              <Button
                type="button"
                variant="outline"
                className="w-auto"
              >
                Enregistrer les couleurs
              </Button>
            ) : (
              <div className="flex w-full items-center gap-2">
                <Input
                  aria-label="Nom du nouveau thème"
                  autoFocus
                  className="w-full"
                  maxLength={40}
                  placeholder="Nom du thème"
                  value={themeName}
                  onChange={(event: ChangeEvent<HTMLInputElement>) =>
                    setThemeName(event.target.value)
                  }
                />
                <Button
                  type="button"
                  disabled={!themeName.trim()}
                  onClick={validate}
                >
                  Valider
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setCreating(false)
                    setThemeName("")
                  }}
                >
                  Annuler
                </Button>
              </div>
            )} */}
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
