"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calculator, TrendingUp, Percent, Calendar } from "lucide-react"
import { ChartContainer, ChartTooltip } from "@/components/ui/chart"
import { Line, LineChart, XAxis, YAxis, CartesianGrid, Area, AreaChart, Bar, BarChart, Legend } from "recharts"

const investmentPrograms = [
  { name: "Conservative", initialAmount: 50000, expectedReturn: 12, timeframe: 12 },
  { name: "Moderate", initialAmount: 100000, expectedReturn: 18, timeframe: 12 },
  { name: "Aggressive", initialAmount: 200000, expectedReturn: 25, timeframe: 12 },
  { name: "Expert", initialAmount: 500000, expectedReturn: 35, timeframe: 12 },
]

export default function ProfitCalculator() {
  const [program, setProgram] = useState(investmentPrograms[0])
  const [monthlyInvestment, setMonthlyInvestment] = useState(5000)
  const [expectedReturn, setExpectedReturn] = useState(program.expectedReturn)
  const [timeframe, setTimeframe] = useState(12)

  const [projectedResults, setProjectedResults] = useState({
    totalInvested: 0,
    totalValue: 0,
    totalReturns: 0,
    monthlyData: [] as { month: number; value: number; invested: number; returns: number }[],
  })

  useEffect(() => {
    calculateProjectedResults()
  }, [program, monthlyInvestment, expectedReturn, timeframe])

  const calculateProjectedResults = () => {
    let currentValue = program.initialAmount
    const monthlyData = [
      {
        month: 0,
        value: currentValue,
        invested: program.initialAmount,
        returns: 0,
      },
    ]
    const monthlyReturnRate = expectedReturn / 100 / 12

    for (let month = 1; month <= timeframe; month++) {
      currentValue = currentValue * (1 + monthlyReturnRate) + monthlyInvestment
      const totalInvestedSoFar = program.initialAmount + monthlyInvestment * month
      const returnsSoFar = currentValue - totalInvestedSoFar

      monthlyData.push({
        month,
        value: currentValue,
        invested: totalInvestedSoFar,
        returns: returnsSoFar,
      })
    }

    const totalInvested = program.initialAmount + monthlyInvestment * timeframe
    const totalReturns = currentValue - totalInvested

    setProjectedResults({
      totalInvested,
      totalValue: currentValue,
      totalReturns,
      monthlyData,
    })
  }

  const comparisonData = [
    {
      name: "Invested",
      amount: projectedResults.totalInvested,
      fill: "hsl(var(--muted-foreground))",
    },
    {
      name: "Returns",
      amount: projectedResults.totalReturns,
      fill: "hsl(var(--primary))",
    },
    {
      name: "Total",
      amount: projectedResults.totalValue,
      fill: "hsl(var(--chart-1))",
    },
  ]

  return (
    <Card className="bg-card border border-border">
      <CardHeader className="pb-4 px-4 sm:px-6">
        <div className="flex items-center gap-2 mb-2">
          <Calculator className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
          <CardTitle className="text-lg sm:text-xl">Investment Calculator</CardTitle>
        </div>
        <CardDescription className="text-sm">
          Calculate your potential returns with SIP or lumpsum investments
        </CardDescription>
      </CardHeader>

      <CardContent className="px-4 sm:px-6">
        <Tabs defaultValue="conservative" className="mb-6">
          <TabsList className="grid grid-cols-2 sm:grid-cols-4 gap-1 mb-4 w-full h-auto">
            {investmentPrograms.map((p) => (
              <TabsTrigger
                key={p.name}
                value={p.name.toLowerCase()}
                onClick={() => setProgram(p)}
                className="text-[10px] xs:text-xs sm:text-sm px-2 py-2 sm:px-3 sm:py-2.5 whitespace-nowrap"
              >
                {p.name}
              </TabsTrigger>
            ))}
          </TabsList>

          {investmentPrograms.map((p) => (
            <TabsContent key={p.name} value={p.name.toLowerCase()} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 text-xs sm:text-sm">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground flex-shrink-0" />
                  <span className="text-muted-foreground">Initial Amount:</span>
                  <span className="font-medium">₹{p.initialAmount.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Percent className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground flex-shrink-0" />
                  <span className="text-muted-foreground">Expected Return:</span>
                  <span className="font-medium">{p.expectedReturn}% p.a.</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground flex-shrink-0" />
                  <span className="text-muted-foreground">Timeframe:</span>
                  <span className="font-medium">{p.timeframe} months</span>
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>

        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex justify-between">
              <label className="text-xs sm:text-sm font-medium">
                Monthly Investment: ₹{monthlyInvestment.toLocaleString("en-IN")}
              </label>
            </div>
            <Slider
              value={[monthlyInvestment]}
              min={1000}
              max={50000}
              step={1000}
              onValueChange={(value) => setMonthlyInvestment(value[0])}
              className="py-2"
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between">
              <label className="text-xs sm:text-sm font-medium">Expected Annual Return: {expectedReturn}%</label>
            </div>
            <Slider
              value={[expectedReturn]}
              min={8}
              max={40}
              step={1}
              onValueChange={(value) => setExpectedReturn(value[0])}
              className="py-2"
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between">
              <label className="text-xs sm:text-sm font-medium">Investment Period: {timeframe} months</label>
            </div>
            <Slider
              value={[timeframe]}
              min={6}
              max={60}
              step={6}
              onValueChange={(value) => setTimeframe(value[0])}
              className="py-2"
            />
          </div>
        </div>

        <div className="mt-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
            <div className="bg-muted p-3 sm:p-4 rounded-lg">
              <div className="text-xs sm:text-sm text-muted-foreground mb-1">Total Invested</div>
              <div className="text-lg sm:text-xl font-bold text-foreground break-words">
                ₹{Math.round(projectedResults.totalInvested).toLocaleString("en-IN")}
              </div>
            </div>
            <div className="bg-muted p-3 sm:p-4 rounded-lg">
              <div className="text-xs sm:text-sm text-muted-foreground mb-1">Returns</div>
              <div className="text-lg sm:text-xl font-bold text-primary break-words">
                ₹{Math.round(projectedResults.totalReturns).toLocaleString("en-IN")}
              </div>
            </div>
            <div className="bg-muted p-3 sm:p-4 rounded-lg">
              <div className="text-xs sm:text-sm text-muted-foreground mb-1">Total Value</div>
              <div className="text-lg sm:text-xl font-bold text-primary break-words">
                ₹{Math.round(projectedResults.totalValue).toLocaleString("en-IN")}
              </div>
            </div>
          </div>

          <Tabs defaultValue="growth" className="w-full">
            <TabsList className="grid w-full grid-cols-3 gap-1 mb-4 h-auto">
              <TabsTrigger value="growth" className="text-[10px] xs:text-xs sm:text-sm px-2 py-2">
                Growth
              </TabsTrigger>
              <TabsTrigger value="breakdown" className="text-[10px] xs:text-xs sm:text-sm px-2 py-2">
                Breakdown
              </TabsTrigger>
              <TabsTrigger value="comparison" className="text-[10px] xs:text-xs sm:text-sm px-2 py-2">
                Comparison
              </TabsTrigger>
            </TabsList>

            {/* Growth Over Time Chart */}
            <TabsContent value="growth" className="mt-0">
              <div className="h-[250px] sm:h-[300px] w-full">
                <ChartContainer
                  config={{
                    value: {
                      label: "Portfolio Value",
                      color: "hsl(var(--primary))",
                    },
                  }}
                  className="h-full w-full"
                >
                  <LineChart data={projectedResults.monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis
                      dataKey="month"
                      tick={{ fontSize: 12 }}
                      label={{ value: "Months", position: "insideBottom", offset: -5, fontSize: 12 }}
                    />
                    <YAxis
                      tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}k`}
                      width={60}
                      tick={{ fontSize: 12 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="value"
                      stroke="hsl(var(--primary))"
                      strokeWidth={3}
                      dot={false}
                      activeDot={{ r: 6, fill: "hsl(var(--primary))" }}
                    />
                    <ChartTooltip content={<GrowthTooltip />} />
                  </LineChart>
                </ChartContainer>
              </div>
            </TabsContent>

            {/* Invested vs Returns Chart */}
            <TabsContent value="breakdown" className="mt-0">
              <div className="h-[250px] sm:h-[300px] w-full">
                <ChartContainer
                  config={{
                    invested: {
                      label: "Invested Amount",
                      color: "hsl(var(--muted-foreground))",
                    },
                    returns: {
                      label: "Returns",
                      color: "hsl(var(--primary))",
                    },
                  }}
                  className="h-full w-full"
                >
                  <AreaChart data={projectedResults.monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis
                      dataKey="month"
                      tick={{ fontSize: 12 }}
                      label={{ value: "Months", position: "insideBottom", offset: -5, fontSize: 12 }}
                    />
                    <YAxis
                      tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}k`}
                      width={60}
                      tick={{ fontSize: 12 }}
                    />
                    <Area
                      type="monotone"
                      dataKey="invested"
                      stackId="1"
                      stroke="hsl(var(--muted-foreground))"
                      fill="hsl(var(--muted-foreground))"
                      fillOpacity={0.6}
                    />
                    <Area
                      type="monotone"
                      dataKey="returns"
                      stackId="1"
                      stroke="hsl(var(--primary))"
                      fill="hsl(var(--primary))"
                      fillOpacity={0.8}
                    />
                    <ChartTooltip content={<BreakdownTooltip />} />
                    <Legend wrapperStyle={{ fontSize: "12px", paddingTop: "10px" }} iconType="square" />
                  </AreaChart>
                </ChartContainer>
              </div>
            </TabsContent>

            {/* Final Comparison Chart */}
            <TabsContent value="comparison" className="mt-0">
              <div className="h-[250px] sm:h-[300px] w-full">
                <ChartContainer
                  config={{
                    amount: {
                      label: "Amount",
                      color: "hsl(var(--primary))",
                    },
                  }}
                  className="h-full w-full"
                >
                  <BarChart data={comparisonData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                    <YAxis
                      tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}k`}
                      width={60}
                      tick={{ fontSize: 12 }}
                    />
                    <Bar dataKey="amount" radius={[8, 8, 0, 0]} />
                    <ChartTooltip content={<ComparisonTooltip />} />
                  </BarChart>
                </ChartContainer>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </CardContent>
    </Card>
  )
}

function GrowthTooltip({ active, payload }: any) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-background border border-border rounded-lg p-2 shadow-lg">
        <div className="text-xs font-medium mb-1">Month {payload[0].payload.month}</div>
        <div className="text-xs text-primary font-semibold">
          ₹{Math.round(payload[0].value).toLocaleString("en-IN")}
        </div>
      </div>
    )
  }
  return null
}

function BreakdownTooltip({ active, payload }: any) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-background border border-border rounded-lg p-2 shadow-lg">
        <div className="text-xs font-medium mb-1">Month {payload[0].payload.month}</div>
        <div className="text-xs text-muted-foreground">
          Invested: ₹{Math.round(payload[0].payload.invested).toLocaleString("en-IN")}
        </div>
        <div className="text-xs text-primary font-semibold">
          Returns: ₹{Math.round(payload[0].payload.returns).toLocaleString("en-IN")}
        </div>
        <div className="text-xs font-semibold border-t border-border mt-1 pt-1">
          Total: ₹{Math.round(payload[0].payload.value).toLocaleString("en-IN")}
        </div>
      </div>
    )
  }
  return null
}

function ComparisonTooltip({ active, payload }: any) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-background border border-border rounded-lg p-2 shadow-lg">
        <div className="text-xs font-medium mb-1">{payload[0].payload.name}</div>
        <div className="text-xs font-semibold text-primary">
          ₹{Math.round(payload[0].value).toLocaleString("en-IN")}
        </div>
      </div>
    )
  }
  return null
}
