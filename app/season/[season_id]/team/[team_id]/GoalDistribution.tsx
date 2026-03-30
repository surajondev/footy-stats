"use client";

import { Bar, BarChart, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { useTheme } from "@/context/ThemeContext";

const GoalDistribution = ({ name, data, fill, label }: any) => {
  const { theme } = useTheme();
  const chartConfig = {
    value: {
      label: "Goal",
      color: fill,
    },
  } satisfies ChartConfig;

  const dataManipulation = Object.entries(data)?.map(([key, value]) => {
    return {
      name: key?.replace(/_/g, " "),
      value: value,
    };
  });

  return (
    <div className="space-y-6">
      <div className="border-l-4 border-primary">
        <h2 className="pl-2 font-mono text-xl">{name}</h2>
      </div>
      <ChartContainer
        config={chartConfig}
        className="h-[400px] w-full border-[1px] rounded-lg p-4"
      >
        <BarChart
          accessibilityLayer
          data={dataManipulation}
          layout="vertical"
          margin={{ left: 20 }}
        >
          <XAxis type="number" dataKey="value" axisLine={false} />
          <YAxis
            dataKey="name"
            type="category"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
            width={80}
            className="capitalize"
            tick={{ fill: theme === "dark" ? "white" : "black" }}
          />
          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent hideLabel />}
          />
          <Bar dataKey="value" fill={fill} radius={5} />
        </BarChart>
      </ChartContainer>
      <h2>
        More {label} scored in{" "}
        {
          dataManipulation?.reduce((acc: any, curr: any) =>
            curr.value > acc.value ? curr : acc,
          ).name
        }{" "}
        min.
      </h2>
    </div>
  );
};

export default GoalDistribution;
