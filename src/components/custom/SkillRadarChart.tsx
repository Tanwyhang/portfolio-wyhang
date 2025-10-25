"use client"

import { TrendingUp } from "lucide-react"
import { PolarAngleAxis, PolarGrid, Radar, RadarChart } from "recharts"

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
  { skill: "JavaScript", level: 90, fill: "black" },
  { skill: "Python", level: 80, fill: "black" },
  { skill: "TypeScript", level: 75, fill: "black" },
  { skill: "Go", level: 60, fill: "black" },
  { skill: "SQL", level: 85, fill: "black" },
  { skill: "Cloud", level: 70, fill: "black" },
]

const chartConfig = {
  level: {
    label: "Skill Level",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig

export function SkillRadarChart() {
  return (
    <Card>
      <CardHeader className="items-center pb-4">
        <CardTitle>Programming Skill Distribution</CardTitle>
        <CardDescription>
          Based on personal assessment
        </CardDescription>
      </CardHeader>
      <CardContent className="pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[250px]"
        >
          <RadarChart data={chartData}>
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <PolarAngleAxis dataKey="skill" />
            <PolarGrid />
            <Radar
              dataKey="level"
              fill="var(--color-level)"
              fillOpacity={0.6}
            />
          </RadarChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col gap-2 text-sm">
        <div className="flex items-center gap-2 leading-none font-medium">
          Overall skill trend <TrendingUp className="h-4 w-4" />
        </div>
        <div className="text-muted-foreground flex items-center gap-2 leading-none">
          Last 6 months
        </div>
      </CardFooter>
    </Card>
  )
}
