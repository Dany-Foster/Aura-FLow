import usePeriode from "@/Features/Dashboard/Hooks/usePeriode"
import { ChartConfigMarge } from "@/Features/Dashboard/Utils/chart-config"
import { chartData } from "@/Features/Dashboard/Utils/chart-marge"
import { Button } from "@/Shared/Components/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/Shared/Components/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/Shared/Components/chart"
import { Download } from "lucide-react"
import { useMemo } from "react"
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"

export default function ChartMarge() {
  // const [selectPeriod, setSelectPeriod] = useState("Jour")
  const { range } = usePeriode()

  // const change = (value: string | null) => {
  //   if (!value) return
  //   setSelectPeriod(value)
  // }

  const FormatDataChart = useMemo(() => {
    if (range) {
      if (range.to === undefined || range.from === undefined) return []
      const startDate = new Date(range.from)
      startDate.setHours(0, 0, 0, 0)
      const endDate = new Date(range.to)
      endDate.setHours(23, 59, 59, 999)

      return chartData.filter((item) => {
        const date = new Date(item.date)
        return date >= startDate && date <= endDate
      })
    }

    return []
  }, [range])

  const formatDate = (value: string) => {
    const date = new Date(value)
    return date.toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "short",
    })
  }

  return (
    <div className="col-span-3 row-span-2 h-full">
      <Card className="h-full bg-muted/40 pb-0">
        <CardHeader>
          <CardTitle className="text-lg font-medium tracking-tight">
            Marge Brute & Marge Net
          </CardTitle>
          <CardDescription className="text-xs">
            Suivi de la rentabilité et des marges de l’entreprise.
          </CardDescription>
          <CardAction>
            <Button variant="outline">
              <Download />
              Exporter
            </Button>
          </CardAction>
          {/* <div className="flex flex-col items-center justify-between gap-2">
            <Select
              items={periode.options}
              value={selectPeriod}
              onValueChange={change}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder={periode.label} />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>{periode.label}</SelectLabel>
                  {periode.options.map((p, index) => (
                    <SelectItem key={index} value={p.value}>
                      {p.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Download />
              Exporter
            </Button>
          </div> */}
        </CardHeader>
        <CardContent className="h-full overflow-hidden rounded-t-2xl bg-card px-3 ring-1 ring-foreground/5">
          <ChartContainer config={ChartConfigMarge} className="h-55 w-full">
            <BarChart accessibilityLayer data={FormatDataChart} className="">
              <CartesianGrid vertical={false} horizontal={false} />
              <XAxis
                dataKey="date"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
                tickFormatter={(value) => formatDate(value)}
              />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="dashed" />}
              />
              <Bar
                dataKey="margeBrute"
                fill="var(--color-margeBrute)"
                radius={4}
              />
              <Bar dataKey="margeNet" fill="var(--color-margeNet)" radius={4} />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  )
}
