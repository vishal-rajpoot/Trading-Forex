"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Trophy, ArrowUp, ArrowDown } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Bar, BarChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Cell } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const leaderboardData = {
  weekly: [
    { rank: 1, name: "Rajesh Kumar", profit: 125400, change: "up", city: "Mumbai", trades: 28 },
    { rank: 2, name: "Priya Sharma", profit: 98700, change: "up", city: "Bangalore", trades: 42 },
    { rank: 3, name: "Amit Patel", profit: 83200, change: "down", city: "Ahmedabad", trades: 35 },
    { rank: 4, name: "Neha Singh", profit: 76500, change: "up", city: "Delhi", trades: 31 },
    { rank: 5, name: "Vikram Reddy", profit: 69800, change: "up", city: "Hyderabad", trades: 26 },
  ],
  monthly: [
    { rank: 1, name: "Arjun Mehta", profit: 387500, change: "up", city: "Mumbai", trades: 87 },
    { rank: 2, name: "Divya Iyer", profit: 324000, change: "up", city: "Chennai", trades: 103 },
    { rank: 3, name: "Rohan Kapoor", profit: 296500, change: "up", city: "Delhi", trades: 92 },
    { rank: 4, name: "Anjali Desai", profit: 268000, change: "down", city: "Pune", trades: 78 },
    { rank: 5, name: "Karan Malhotra", profit: 243000, change: "up", city: "Bangalore", trades: 84 },
  ],
  allTime: [
    { rank: 1, name: "Suresh Raina", profit: 2875000, change: "up", city: "Mumbai", trades: 642 },
    { rank: 2, name: "Kavita Nair", profit: 2436000, change: "up", city: "Bangalore", trades: 578 },
    { rank: 3, name: "Rahul Joshi", profit: 2193000, change: "up", city: "Delhi", trades: 531 },
    { rank: 4, name: "Sneha Verma", profit: 1987000, change: "up", city: "Kolkata", trades: 489 },
    { rank: 5, name: "Aditya Gupta", profit: 1762000, change: "down", city: "Hyderabad", trades: 512 },
  ],
}

export default function LeaderboardSection() {
  const [period, setPeriod] = useState("weekly")
  const [chartView, setChartView] = useState("profits")
  const router = useRouter()

  const currentTraders = leaderboardData[period as keyof typeof leaderboardData]

  const profitChartData = currentTraders.map((trader) => ({
    name: trader.name.split(" ")[0],
    profit: trader.profit / 1000, // Convert to thousands for better display
  }))

  const tradesChartData = currentTraders.map((trader) => ({
    name: trader.name.split(" ")[0],
    trades: trader.trades,
  }))

  const barColors = [
    "hsl(142, 76%, 36%)", // Green for rank 1
    "hsl(221, 83%, 53%)", // Blue for rank 2
    "hsl(262, 83%, 58%)", // Purple for rank 3
    "hsl(346, 77%, 50%)", // Red for rank 4
    "hsl(32, 98%, 56%)", // Orange for rank 5
  ]

  return (
    <Card className="bg-card border border-border h-full">
      <CardHeader className="pb-4">
        <div className="flex items-center gap-2 mb-2">
          <Trophy className="h-6 w-6 text-primary" />
          <CardTitle>Top Investors</CardTitle>
        </div>
        <CardDescription>See who's leading with the highest portfolio returns</CardDescription>
      </CardHeader>

      <CardContent>
        <Tabs defaultValue="weekly" className="mb-4">
          <TabsList className="grid grid-cols-3 mb-4">
            <TabsTrigger value="weekly" onClick={() => setPeriod("weekly")}>
              Weekly
            </TabsTrigger>
            <TabsTrigger value="monthly" onClick={() => setPeriod("monthly")}>
              Monthly
            </TabsTrigger>
            <TabsTrigger value="allTime" onClick={() => setPeriod("allTime")}>
              All Time
            </TabsTrigger>
          </TabsList>

          {Object.entries(leaderboardData).map(([key, traders]) => (
            <TabsContent key={key} value={key} className="space-y-4">
              <div className="space-y-3">
                {traders.map((trader, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted hover:bg-muted/80 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold ${
                          index === 0
                            ? "bg-yellow-500/20 text-yellow-600 dark:text-yellow-400"
                            : index === 1
                              ? "bg-gray-400/20 text-gray-600 dark:text-gray-300"
                              : index === 2
                                ? "bg-orange-500/20 text-orange-600 dark:text-orange-400"
                                : "bg-muted/50 text-muted-foreground"
                        }`}
                      >
                        {trader.rank}
                      </div>
                      <div>
                        <div className="font-medium">{trader.name}</div>
                        <div className="text-xs text-muted-foreground">
                          {trader.city} • {trader.trades} trades
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end">
                      <div className="font-bold text-primary">₹{trader.profit.toLocaleString("en-IN")}</div>
                      <div className="flex items-center text-xs">
                        {trader.change === "up" ? (
                          <>
                            <ArrowUp className="h-3 w-3 text-green-500 mr-1" />
                            <span className="text-green-500">Rising</span>
                          </>
                        ) : (
                          <>
                            <ArrowDown className="h-3 w-3 text-red-500 mr-1" />
                            <span className="text-red-500">Falling</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        <div className="mt-6 pt-6 border-t border-border">
          <Tabs defaultValue="profits" className="w-full">
            <TabsList className="grid grid-cols-2 mb-4">
              <TabsTrigger value="profits" onClick={() => setChartView("profits")}>
                Profit Comparison
              </TabsTrigger>
              <TabsTrigger value="trades" onClick={() => setChartView("trades")}>
                Trading Activity
              </TabsTrigger>
            </TabsList>

            <TabsContent value="profits" className="mt-4">
              <div className="h-[200px] w-full">
                <ChartContainer
                  config={{
                    profit: {
                      label: "Profit (₹K)",
                      color: "hsl(var(--primary))",
                    },
                  }}
                  className="h-full w-full"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={profitChartData}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                      <XAxis dataKey="name" className="text-xs" />
                      <YAxis className="text-xs" />
                      <ChartTooltip
                        content={<ChartTooltipContent />}
                        formatter={(value: number) => [`₹${value}K`, "Profit"]}
                      />
                      <Bar dataKey="profit" radius={[4, 4, 0, 0]}>
                        {profitChartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={barColors[index % barColors.length]} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </div>
            </TabsContent>

            <TabsContent value="trades" className="mt-4">
              <div className="h-[200px] w-full">
                <ChartContainer
                  config={{
                    trades: {
                      label: "Trades",
                      color: "hsl(var(--chart-2))",
                    },
                  }}
                  className="h-full w-full"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={tradesChartData}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                      <XAxis dataKey="name" className="text-xs" />
                      <YAxis className="text-xs" />
                      <ChartTooltip
                        content={<ChartTooltipContent />}
                        formatter={(value: number) => [value, "Trades"]}
                      />
                      <Bar dataKey="trades" radius={[4, 4, 0, 0]}>
                        {tradesChartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={barColors[index % barColors.length]} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        <div className="pt-4 text-center">
          <Badge
            variant="outline"
            className="text-muted-foreground hover:text-foreground cursor-pointer hover:bg-muted transition-colors"
            onClick={() => router.push("/leaderboard")}
          >
            View Full Leaderboard
          </Badge>
        </div>
      </CardContent>
    </Card>
  )
}
