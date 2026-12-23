import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  useSidebar,
} from "@/Shared/components/sidebar"
import EntrepriseMenu from "./Components/entreprise-menu"
import NavGestionCommercial from "./Components/nav-gestioncommercial"
import NavParam from "./Components/nav-param"
import NavRelation from "./Components/nav-relation"
import NavTravail from "./Components/nav-travail"
import { datadropMenu } from "./Utils/data.type"

export default function AppSidebar({
  ...props
}: React.ComponentProps<typeof Sidebar>) {
  const { open } = useSidebar()
  return (
    <Sidebar {...props}>
      <SidebarHeader className={`px-2 ${open ? "py-1" : "py-2"}`}>
        <EntrepriseMenu />
      </SidebarHeader>
      <SidebarContent className="scroll-fade-y">
        <NavTravail items={datadropMenu.navTrav} />
        <NavRelation items={datadropMenu.navRelation} />
        <NavGestionCommercial items={datadropMenu.navGesCom} />
        <NavParam items={datadropMenu.navParam} />
      </SidebarContent>
      <SidebarFooter></SidebarFooter>
    </Sidebar>
  )
}
