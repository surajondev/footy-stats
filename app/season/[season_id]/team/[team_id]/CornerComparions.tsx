"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

export const description = "A bar chart with an active bar";

const chartConfig = {
  corners: {
    label: "Corners",
    color: "#059669",
  },
} satisfies ChartConfig;

export function CornerComparions({ chartData }: any) {
  return (
    <div className="mt-6 border-[1px] rounded-md p-4">
      <ChartContainer config={chartConfig}>
        <BarChart accessibilityLayer data={chartData}>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="name"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
          />
          <YAxis
            dataKey="corners"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
          />
          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent hideLabel />}
          />
          <Bar dataKey="corners" strokeWidth={2} radius={8} fill="#059669" />
        </BarChart>
      </ChartContainer>
      <div className="flex-col mx-auto w-full">
        <p className="text-center">Corner goals won vs Top 4</p>
      </div>
    </div>
  );
}
