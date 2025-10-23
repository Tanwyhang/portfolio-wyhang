"use client"

import { TrendingUp } from "lucide-react"
import { CartesianGrid, Dot, Line, LineChart } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

const chartData = [
  { month: "January", performance: 70, fill: "var(--color-performance)" },
  { month: "February", performance: 75, fill: "var(--color-performance)" },
  { month: "March", performance: 80, fill: "var(--color-performance)" },
  { month: "April", performance: 85, fill: "var(--color-performance)" },
  { month: "May", performance: 90, fill: "var(--color-performance)" },
  { month: "June", performance: 95, fill: "var(--color-performance)" },
]

const chartConfig = {
  performance: {
    label: "Performance",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig

export function PerformanceLineChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Monthly Performance</CardTitle>
        <CardDescription>January - June 2024</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <LineChart
            accessibilityLayer
            data={chartData}
            margin={{
              top: 24,
              left: 24,
              right: 24,
            }}
          >
            <CartesianGrid vertical={false} />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  indicator="line"
                  nameKey="performance"
                  hideLabel
                />
              }
            />
            <Line
              dataKey="performance"
              type="natural"
              stroke="var(--color-performance)"
              strokeWidth={2}
              dot={({ payload, ...props }) => {
                return (
                  <Dot
                    key={payload.month}
                    r={5}
                    cx={props.cx}
                    cy={props.cy}
                    fill={payload.fill}
                    stroke={payload.fill}
                  />
                )
              }}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col items-start gap-2 text-sm">
        <div className="flex gap-2 leading-none font-medium">
          Trending up by 5.2% this month <TrendingUp className="h-4 w-4" />
        </div>
        <div className="text-muted-foreground leading-none">
          Showing total performance for the last 6 months
        </div>
      </CardFooter>
    </Card>
  )
}
