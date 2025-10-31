"use client"

import { TrendingUp } from "lucide-react"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"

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

const currentYear = new Date().getFullYear();
const lastYear = currentYear - 1;

const chartConfig = {
  [currentYear]: {
    label: currentYear.toString(),
    color: "var(--chart-1)",
  },
  [lastYear]: {
    label: lastYear.toString(),
    color: "var(--chart-2)",
  },
} satisfies ChartConfig

interface PerformanceAreaChartProps {
  data: { month: string; [key: number]: number }[];
  title: string;
  description: string;
}

export function PerformanceAreaChart({ data, title, description }: PerformanceAreaChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <AreaChart
            accessibilityLayer
            data={data}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <defs>
              <linearGradient id={`fill${currentYear}`} x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor={`var(--color-${currentYear})`}
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor={`var(--color-${currentYear})`}
                  stopOpacity={0.1}
                />
              </linearGradient>
              <linearGradient id={`fill${lastYear}`} x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor={`var(--color-${lastYear})`}
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor={`var(--color-${lastYear})`}
                  stopOpacity={0.1}
                />
              </linearGradient>
            </defs>
            <Area
              dataKey={lastYear.toString()}
              type="natural"
              fill={`url(#fill${lastYear})`}
              fillOpacity={0.4}
              stroke={`var(--color-${lastYear})`}
              stackId="a"
            />
            <Area
              dataKey={currentYear.toString()}
              type="natural"
              fill={`url(#fill${currentYear})`}
              fillOpacity={0.4}
              stroke={`var(--color-${currentYear})`}
              stackId="a"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
