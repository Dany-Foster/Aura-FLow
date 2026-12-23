import usePeriode from "@/Features/Dashboard/Hooks/usePeriode"
import { RevenuData } from "@/Features/Dashboard/Utils/chart-data-chiffre-affaires"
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
  type ChartConfig,
} from "@/Shared/Components/chart"
import { ArrowUp, Download } from "lucide-react"
import { useMemo } from "react"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"

const chartConfig = {
  chiffreAffaires: {
    label: "Chiffre d'affaire",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig

export default function CardChiffreAffaire() {
  const { range } = usePeriode()
  const formatData = useMemo(() => {
    if (!range) return []
    if (range.to === undefined || range.from === undefined) return []
    const startDate = new Date(range.from)
    startDate.setHours(0, 0, 0, 0)
    const endDate = new Date(range.to)
    endDate.setHours(23, 59, 59, 999)

    return RevenuData.filter((item) => {
      const date = new Date(item.date)
      return date >= startDate && date <= endDate
    })
  }, [range])

  const formatDate = (value: string) => {
    const date = new Date(value)
    return date.toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "short",
    })
  }

  return (
    <Card className="w-full px-2">
      <CardHeader className="">
        <CardTitle className="text-2xl font-medium lg:text-2xl">
          Chiffre d'affaire
        </CardTitle>
        <CardDescription className="hidden lg:block">
          Suivez l'évolution de votre chiffre d'affaires et analysez vos
          performances financières.
        </CardDescription>
        <CardAction>
          <Button variant="outline">
            <Download />
            Exporter
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col justify-center gap-2 px-1">
        <div className="flex flex-col justify-start gap-1 px-3">
          <p className="text-4xl font-semibold tracking-tight lg:text-6xl">
            <span>2 587 682 000 Ar</span>
          </p>
          <div className="flex items-center gap-2 text-sm font-normal text-green-500">
            <ArrowUp size={15} />
            <span className="font-semibold">+ 2.5%</span>
            <span className="text-muted-foreground">
              par rapport au mois dernier
            </span>
          </div>
        </div>
        <ChartContainer config={chartConfig} className="h-80 w-full">
          <AreaChart
            accessibilityLayer
            data={formatData}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={formatDate}
            />
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <defs>
              <linearGradient
                id="fillchiffreAffaires"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="5%"
                  stopColor="var(--color-chiffreAffaires)"
                  stopOpacity={0.8}
                />
              </linearGradient>
            </defs>
            <Area
              dataKey="chiffreAffaires"
              type="natural"
              fill="url(#fillchiffreAffaires)"
              fillOpacity={0.4}
              stroke="var(--color-chiffreAffaires)"
              stackId="a"
            />
          </AreaChart>
        </ChartContainer>
        <div className="hidden items-center justify-around border-0 px-3 lg:flex">
          <div className="flex flex-col justify-around gap-2">
            <p className="text-xl font-medium text-muted-foreground">
              Marge brute
            </p>
            <p className="text-4xl font-semibold">82M Ar</p>
          </div>
          <div className="flex flex-col justify-around gap-2">
            <p className="text-xl font-medium text-muted-foreground">
              Bénéfice net
            </p>
            <p className="text-4xl font-semibold">22M Ar</p>
          </div>
          <div className="flex flex-col justify-around gap-2">
            <p className="text-xl font-medium text-muted-foreground">
              Commande
            </p>
            <p className="text-4xl font-semibold">52.000</p>
          </div>
          <div className="flex flex-col justify-around gap-2">
            <p className="text-xl font-medium text-muted-foreground">
              Articles vendus
            </p>
            <p className="text-4xl font-semibold">100.000</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
