import { BellRing, Plus, Search } from "lucide-react"
import { Outlet } from "react-router"
import PalletteDrawer from "../components/Custom/palette-drawer"
import PopoverProfil from "../components/Custom/popover-profil"
import AppSidebar from "../components/ui/app-sidebar"
import { Button } from "../components/ui/button"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "../components/ui/input-group"
import {
  SidebarInset,
  SidebarProvider,
  SidebarSeparator,
  SidebarTrigger,
} from "../components/ui/sidebar"

export function App() {
  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 62)",
          "--header-height": "calc(var(--spacing) * 14)",
        } as React.CSSProperties
      }
    >
      <AppSidebar variant="sidebar" collapsible="icon" />
      <SidebarInset className="h-screen scrollbar-thin scrollbar-thumb-primary scrollbar-track-background overflow-y-scroll">
        <header className="sticky top-0 z-50 flex h-(--header-height) shrink-0 items-center justify-between gap-2 border-b px-4 backdrop-blur-md transition-all duration-300 ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
          <SidebarTrigger className="ml-2" />
          <div className="flex items-center justify-between gap-2">
            <InputGroup className="w-xs">
              <InputGroupInput placeholder="Rechercher vos produits, commandes, ...." />
              <InputGroupAddon>
                <Search className="size-4" />
              </InputGroupAddon>
            </InputGroup>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon">
                <Plus className="size-4" />
              </Button>
              <Button variant="outline" size="icon">
                <BellRing className="size-4" />
              </Button>
              <PalletteDrawer />
            </div>
            <SidebarSeparator orientation="vertical" />
            <PopoverProfil />
          </div>
        </header>
        <div className="ml-2 px-4 py-2 lg:px-3">
          <Outlet />
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}

export default App
