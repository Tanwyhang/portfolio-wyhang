"use client"

import { PolarAngleAxis, PolarGrid, Radar, RadarChart, Tooltip } from "recharts"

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

interface LanguageRadarChartProps {
  data: { language: string; index: number; }[];
}

export function LanguageRadarChart({ data }: LanguageRadarChartProps) {
  const chartConfig = data.reduce((acc, item) => {
    acc[item.language] = {
      label: item.language,
    };
    return acc;
  }, {} as ChartConfig);

  return (
    <Card>
      <CardHeader className="items-center pb-4">
        <CardTitle>Language Distribution</CardTitle>
        <CardDescription>
          Based on repository data (index strength calculated as: (item.index / maxIndex) * 100 + (50 - item.index**2/maxIndex))
        </CardDescription>
      </CardHeader>
      <CardContent className="p-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto max-w-[650Web Share API not supported in this browser or element not found.px]"
        >
          <RadarChart data={data}>
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <PolarAngleAxis dataKey="language" />
            <PolarGrid />
            <Radar
              dataKey="index"
              fill="var(--color-language)"
              fillOpacity={0.5}

            />
          </RadarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
