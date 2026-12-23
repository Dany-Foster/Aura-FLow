import ButtonCalendar from "@/Features/Dashboard/Components/button-calendar"
import CardChiffreAffaire from "@/Features/Dashboard/Components/card-tab-component"
import ChartMarge from "@/Features/Dashboard/Components/chart-marge"
import GroupTableauBord from "@/Features/Dashboard/Components/group-tableau-bord"
import { Button } from "@/Shared/components/button"
import { Download } from "lucide-react"

export default function Dashboard() {
  return (
    <div className="mt-2 grid grid-cols-1">
      <div className="flex w-full items-center justify-between gap-2">
        <h1 className="text-2xl font-bold tracking-tight">Tableau de bord</h1>
        <div className="flex items-center gap-2">
          <ButtonCalendar />
          <Button variant="default">
            <Download />
            Exporter
          </Button>
        </div>
      </div>
      <div className="grid-cols mt-4 grid w-full gap-4 lg:grid-cols-6">
        <ChartMarge />
        <GroupTableauBord />
      </div>
      <div className="mt-4 flex w-full items-center justify-center">
        <CardChiffreAffaire />
      </div>
      <div className="mt-4 flex w-full items-center justify-between"></div>
    </div>
  )
}
