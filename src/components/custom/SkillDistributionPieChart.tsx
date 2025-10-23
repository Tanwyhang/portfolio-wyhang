"use client"

import { Cell, Pie, PieChart } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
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
  { skill: "JavaScript", percentage: 40, fill: "var(--color-javascript)" },
  { skill: "Python", percentage: 30, fill: "var(--color-python)" },
  { skill: "TypeScript", percentage: 20, fill: "var(--color-typescript)" },
  { skill: "Go", percentage: 10, fill: "var(--color-go)" },
]

const chartConfig = {
  percentage: {
    label: "Percentage",
  },
  javascript: {
    label: "JavaScript",
    color: "hsl(var(--chart-1))",
  },
  python: {
    label: "Python",
    color: "hsl(var(--chart-2))",
  },
  typescript: {
    label: "TypeScript",
    color: "hsl(var(--chart-3))",
  },
  go: {
    label: "Go",
    color: "hsl(var(--chart-4))",
  },
} satisfies ChartConfig

export function SkillDistributionPieChart() {
  return (
    <Card className="flex flex-col">
      <CardHeader className="items-center pb-0">
        <CardTitle>Programming Skill Distribution</CardTitle>
        <CardDescription>Based on personal assessment</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[250px]"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent nameKey="percentage" />}
            />
            <Pie
              data={chartData}
              dataKey="percentage"
              nameKey="skill"
              innerRadius={60}
              strokeWidth={5}
              activeIndex={0}
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
