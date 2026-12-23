import {
  ListColor,
  ListItemColors,
  tabs,
} from "@/Features/App-sidebar/Utils/data.type"
import { Accordion } from "@/Shared/components/accordion"
import { ScrollArea } from "@/Shared/components/scroll-area"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/Shared/components/tabs"
import { useThemeManagementStore } from "../Store/ThemeManagement"
import ChartColorCustom from "./chart-color-custom"
import ColorCustom from "./color-custom-accordion"
import CustomRadiusShadow from "./custom-radius-shadow"
import PreviewTheme from "./preview-theme"

export default function PersonnalisationTabs() {
  const selectColor = useThemeManagementStore((state) => state.setColorSelected)
  const onValueChange = (value: string[]) => {
    if (!value[0]) {
      selectColor("")
      return
    }
    ListItemColors.forEach((item) => {
      if (value[0].includes(item.name)) selectColor(item.name)
    })
  }

  return (
    <Tabs defaultValue="Couleur" className="w-full lg:w-full">
      <TabsList>
        {tabs.map((tab) => (
          <TabsTrigger
            key={tab.value}
            value={tab.value}
            className="data-active:bg-primary data-active:text-primary-foreground hover:data-active:text-primary-foreground"
          >
            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>
      <TabsContent value="Couleur" className="w-full">
        <div className="flex w-full items-center justify-center gap-2">
          <div className="w-full lg:w-1/2">
            <ScrollArea className="h-101.5 w-full rounded-md border border-foreground/10">
              <div className="p-4">
                <Accordion onValueChange={onValueChange}>
                  {ListColor.map((item) => (
                    <ColorCustom
                      key={item.trigger}
                      Trigger={item.trigger}
                      Titre={item.title}
                      colors={item.color}
                    />
                  ))}
                </Accordion>
              </div>
            </ScrollArea>
          </div>
          <PreviewTheme />
        </div>
      </TabsContent>
      <TabsContent value="Chart" className="w-full">
        <ChartColorCustom />
      </TabsContent>
      <TabsContent value="Radius-shadow" className="w-full">
        <CustomRadiusShadow />
      </TabsContent>
    </Tabs>
  )
}
