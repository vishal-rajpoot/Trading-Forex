"\"use client"

import * as React from "react"
import {
  Area,
  AreaChart as RechartsAreaChart,
  Bar,
  BarChart as RechartsBarChart,
  CartesianGrid,
  Cell,
  ComposedChart as RechartsComposedChart,
  Legend,
  Line as RechartsLine,
  LineChart as RechartsLineChart,
  Pie,
  PieChart as RechartsPieChart,
  RadialBar,
  RadialBarChart as RechartsRadialBarChart,
  Rectangle,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  XAxis as RechartsXAxis,
  YAxis as RechartsYAxis,
} from "recharts"

import { cn } from "@/lib/utils"

const chartConfig = {
  xAxis: {
    axisLine: {
      stroke: "hsl(var(--border))",
    },
    tick: {
      fill: "hsl(var(--muted-foreground))",
    },
  },
  yAxis: {
    axisLine: {
      stroke: "hsl(var(--border))",
    },
    tick: {
      fill: "hsl(var(--muted-foreground))",
    },
  },
  cartesianGrid: {
    stroke: "hsl(var(--border))",
    strokeDasharray: "3 3",
    strokeOpacity: 0.3,
  },
  tooltip: {
    cursor: {
      fill: "hsl(var(--muted) / 0.2)",
    },
    contentStyle: {
      background: "hsl(var(--card))",
      border: "1px solid hsl(var(--border))",
      borderRadius: "calc(var(--radius) - 2px)",
      boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
    },
  },
  legend: {
    formatter: (value: string) => <span className="text-muted-foreground">{value}</span>,
  },
}

interface ChartConfig {
  width?: number
  height?: number
  margin?: {
    top?: number
    right?: number
    bottom?: number
    left?: number
  }
  className?: string
  children?: React.ReactNode
}

interface ChartContext {
  width?: number
  height?: number
  margin?: {
    top?: number
    right?: number
    bottom?: number
    left?: number
  }
}

const ChartContext = React.createContext<ChartContext>({})

function ChartContainer({
  width = 400,
  height = 400,
  margin = {
    top: 20,
    right: 20,
    bottom: 20,
    left: 20,
  },
  className,
  children,
}: ChartConfig) {
  return (
    <ChartContext.Provider
      value={{
        width,
        height,
        margin,
      }}
    >
      <div className={cn("recharts-wrapper", className)}>
        <ResponsiveContainer width="100%" height="100%">
          {children}
        </ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  )
}

interface LineChartProps {
  data: any[]
  className?: string
  children?: React.ReactNode
}

function LineChart({ data, className, children }: LineChartProps) {
  const { width, height, margin } = React.useContext(ChartContext)

  return (
    <RechartsLineChart
      width={width}
      height={height}
      data={data}
      margin={margin}
      className={cn("recharts-line-chart", className)}
    >
      {children}
    </RechartsLineChart>
  )
}

interface BarChartProps {
  data: any[]
  className?: string
  children?: React.ReactNode
}

function BarChart({ data, className, children }: BarChartProps) {
  const { width, height, margin } = React.useContext(ChartContext)

  return (
    <RechartsBarChart
      width={width}
      height={height}
      data={data}
      margin={margin}
      className={cn("recharts-bar-chart", className)}
    >
      {children}
    </RechartsBarChart>
  )
}

interface AreaChartProps {
  data: any[]
  className?: string
  children?: React.ReactNode
}

function AreaChart({ data, className, children }: AreaChartProps) {
  const { width, height, margin } = React.useContext(ChartContext)

  return (
    <RechartsAreaChart
      width={width}
      height={height}
      data={data}
      margin={margin}
      className={cn("recharts-area-chart", className)}
    >
      {children}
    </RechartsAreaChart>
  )
}

interface PieChartProps {
  data: any[]
  className?: string
  children?: React.ReactNode
}

function PieChart({ data, className, children }: PieChartProps) {
  const { width, height, margin } = React.useContext(ChartContext)

  return (
    <RechartsPieChart
      width={width}
      height={height}
      data={data}
      margin={margin}
      className={cn("recharts-pie-chart", className)}
    >
      {children}
    </RechartsPieChart>
  )
}

interface RadialBarChartProps {
  data: any[]
  className?: string
  children?: React.ReactNode
}

function RadialBarChart({ data, className, children }: RadialBarChartProps) {
  const { width, height, margin } = React.useContext(ChartContext)

  return (
    <RechartsRadialBarChart
      width={width}
      height={height}
      data={data}
      margin={margin}
      className={cn("recharts-radial-bar-chart", className)}
    >
      {children}
    </RechartsRadialBarChart>
  )
}

interface ComposedChartProps {
  data: any[]
  className?: string
  children?: React.ReactNode
}

function ComposedChart({ data, className, children }: ComposedChartProps) {
  const { width, height, margin } = React.useContext(ChartContext)

  return (
    <RechartsComposedChart
      width={width}
      height={height}
      data={data}
      margin={margin}
      className={cn("recharts-composed-chart", className)}
    >
      {children}
    </RechartsComposedChart>
  )
}

interface XAxisProps extends React.ComponentProps<typeof RechartsXAxis> {}

function XAxis({ className, ...props }: XAxisProps) {
  return (
    <RechartsXAxis
      axisLine={chartConfig.xAxis.axisLine}
      tick={chartConfig.xAxis.tick}
      tickLine={false}
      {...props}
      className={cn("recharts-cartesian-axis", className)}
    />
  )
}

interface YAxisProps extends React.ComponentProps<typeof RechartsYAxis> {}

function YAxis({ className, ...props }: YAxisProps) {
  return (
    <RechartsYAxis
      axisLine={chartConfig.yAxis.axisLine}
      tick={chartConfig.yAxis.tick}
      tickLine={false}
      {...props}
      className={cn("recharts-cartesian-axis", className)}
    />
  )
}

interface CartesianGridProps extends React.ComponentProps<typeof CartesianGrid> {}

function Grid({ className, ...props }: CartesianGridProps) {
  return (
    <CartesianGrid
      stroke={chartConfig.cartesianGrid.stroke}
      strokeDasharray={chartConfig.cartesianGrid.strokeDasharray}
      strokeOpacity={chartConfig.cartesianGrid.strokeOpacity}
      {...props}
      className={cn("recharts-cartesian-grid", className)}
    />
  )
}

interface TooltipProps extends React.ComponentProps<typeof RechartsTooltip> {}

function Tooltip({ className, cursor, content, ...props }: TooltipProps) {
  return (
    <RechartsTooltip
      cursor={cursor || chartConfig.tooltip.cursor}
      content={content}
      {...props}
      className={cn("recharts-tooltip-wrapper", className)}
    />
  )
}

interface ChartTooltipProps extends React.HTMLAttributes<HTMLDivElement> {
  active?: boolean
  payload?: any[]
  label?: string
}

function ChartTooltip({ active, payload, label, className, children, ...props }: ChartTooltipProps) {
  if (active && payload?.length) {
    return (
      <div className={cn("rounded-lg border bg-background p-2 shadow-sm", className)} {...props}>
        <div className="grid gap-2">
          <div className="grid gap-1">
            {label && <div className="text-sm font-medium">{label}</div>}
            {children}
          </div>
          <div className="grid gap-1">
            {payload.map((item: any, index: number) => (
              <div key={index} className="flex items-center justify-between gap-2 text-sm">
                <div className="flex items-center gap-1">
                  <div className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-muted-foreground">{item.name}</span>
                </div>
                <div>{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return null
}

interface ChartTooltipContentProps extends React.HTMLAttributes<HTMLDivElement> {}

function ChartTooltipContent({ className, ...props }: ChartTooltipContentProps) {
  return <div className={cn("p-2", className)} {...props} />
}

interface LegendProps extends React.ComponentProps<typeof Legend> {}

function ChartLegend({ className, ...props }: LegendProps) {
  return (
    <Legend
      verticalAlign="top"
      height={36}
      formatter={chartConfig.legend.formatter}
      {...props}
      className={cn("recharts-legend", className)}
    />
  )
}

interface LineProps extends React.ComponentProps<typeof RechartsLine> {}

function Line({ className, ...props }: LineProps) {
  return <RechartsLine activeDot={{ strokeWidth: 0, r: 4 }} {...props} className={cn("recharts-line", className)} />
}

export {
  ChartContainer,
  LineChart,
  BarChart,
  AreaChart,
  PieChart,
  RadialBarChart,
  ComposedChart,
  XAxis,
  YAxis,
  Grid,
  Tooltip,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  Line,
  Area,
  Bar,
  Pie,
  RadialBar,
  Cell,
  Rectangle,
  ReferenceLine,
}
