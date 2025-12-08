"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Trophy, ArrowUp, ArrowDown, Medal, TrendingUp } from "lucide-react"

const leaderboardData = {
  weekly: [
    { rank: 1, name: "Rajesh Kumar", profit: 125400, change: "up", city: "Mumbai", trades: 28, winRate: 82 },
    { rank: 2, name: "Priya Sharma", profit: 98700, change: "up", city: "Bangalore", trades: 42, winRate: 78 },
    { rank: 3, name: "Amit Patel", profit: 83200, change: "down", city: "Ahmedabad", trades: 35, winRate: 75 },
    { rank: 4, name: "Neha Singh", profit: 76500, change: "up", city: "Delhi", trades: 31, winRate: 80 },
    { rank: 5, name: "Vikram Reddy", profit: 69800, change: "up", city: "Hyderabad", trades: 26, winRate: 84 },
    { rank: 6, name: "Sanjay Gupta", profit: 62300, change: "up", city: "Pune", trades: 38, winRate: 71 },
    { rank: 7, name: "Meera Shah", profit: 58900, change: "down", city: "Mumbai", trades: 29, winRate: 73 },
    { rank: 8, name: "Anil Verma", profit: 54200, change: "up", city: "Chennai", trades: 33, winRate: 76 },
    { rank: 9, name: "Pooja Desai", profit: 49800, change: "up", city: "Surat", trades: 24, winRate: 79 },
    { rank: 10, name: "Rahul Chopra", profit: 46500, change: "down", city: "Kolkata", trades: 27, winRate: 68 },
  ],
  monthly: [
    { rank: 1, name: "Arjun Mehta", profit: 387500, change: "up", city: "Mumbai", trades: 87, winRate: 85 },
    { rank: 2, name: "Divya Iyer", profit: 324000, change: "up", city: "Chennai", trades: 103, winRate: 81 },
    { rank: 3, name: "Rohan Kapoor", profit: 296500, change: "up", city: "Delhi", trades: 92, winRate: 79 },
    { rank: 4, name: "Anjali Desai", profit: 268000, change: "down", city: "Pune", trades: 78, winRate: 76 },
    { rank: 5, name: "Karan Malhotra", profit: 243000, change: "up", city: "Bangalore", trades: 84, winRate: 83 },
    { rank: 6, name: "Simran Kaur", profit: 229000, change: "up", city: "Chandigarh", trades: 71, winRate: 80 },
    { rank: 7, name: "Vishal Rao", profit: 215000, change: "down", city: "Hyderabad", trades: 89, winRate: 74 },
    { rank: 8, name: "Nidhi Bansal", profit: 198000, change: "up", city: "Delhi", trades: 66, winRate: 77 },
    { rank: 9, name: "Harish Nair", profit: 185000, change: "up", city: "Kochi", trades: 73, winRate: 82 },
    { rank: 10, name: "Tanvi Joshi", profit: 172000, change: "down", city: "Mumbai", trades: 81, winRate: 72 },
  ],
  allTime: [
    { rank: 1, name: "Suresh Raina", profit: 2875000, change: "up", city: "Mumbai", trades: 642, winRate: 87 },
    { rank: 2, name: "Kavita Nair", profit: 2436000, change: "up", city: "Bangalore", trades: 578, winRate: 84 },
    { rank: 3, name: "Rahul Joshi", profit: 2193000, change: "up", city: "Delhi", trades: 531, winRate: 82 },
    { rank: 4, name: "Sneha Verma", profit: 1987000, change: "up", city: "Kolkata", trades: 489, winRate: 80 },
    { rank: 5, name: "Aditya Gupta", profit: 1762000, change: "down", city: "Hyderabad", trades: 512, winRate: 78 },
    { rank: 6, name: "Ishaan Malik", profit: 1654000, change: "up", city: "Pune", trades: 467, winRate: 81 },
    { rank: 7, name: "Riya Patel", profit: 1589000, change: "up", city: "Ahmedabad", trades: 524, winRate: 79 },
    { rank: 8, name: "Vikas Reddy", profit: 1432000, change: "down", city: "Chennai", trades: 498, winRate: 75 },
    { rank: 9, name: "Aditi Singh", profit: 1367000, change: "up", city: "Jaipur", trades: 441, winRate: 83 },
    { rank: 10, name: "Manish Kumar", profit: 1298000, change: "up", city: "Lucknow", trades: 456, winRate: 77 },
  ],
}

export default function LeaderboardPage() {
  const [period, setPeriod] = useState("weekly")

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-8 md:py-12">
        {/* Header Section */}
        <div className="text-center mb-8 md:mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Trophy className="h-8 w-8 md:h-10 md:w-10 text-primary" />
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold">Investor Leaderboard</h1>
          </div>
          <p className="text-muted-foreground text-sm md:text-base max-w-2xl mx-auto">
            Track the top-performing investors and learn from the best traders in our community
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-8">
          <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Medal className="h-5 w-5 text-primary" />
                <CardTitle className="text-base md:text-lg">Total Investors</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-2xl md:text-3xl font-bold">5,000+</p>
              <p className="text-xs md:text-sm text-muted-foreground mt-1">Active traders</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-500/10 to-green-500/5 border-green-500/20">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-green-600" />
                <CardTitle className="text-base md:text-lg">Total Profits</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-2xl md:text-3xl font-bold">₹2.5 Cr+</p>
              <p className="text-xs md:text-sm text-muted-foreground mt-1">Combined earnings</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-500/10 to-blue-500/5 border-blue-500/20">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-blue-600" />
                <CardTitle className="text-base md:text-lg">Avg Win Rate</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-2xl md:text-3xl font-bold">78%</p>
              <p className="text-xs md:text-sm text-muted-foreground mt-1">Success rate</p>
            </CardContent>
          </Card>
        </div>

        {/* Leaderboard */}
        <Card className="bg-card border border-border">
          <CardHeader className="pb-4">
            <CardTitle className="text-xl md:text-2xl">Rankings</CardTitle>
            <CardDescription>See who's leading the investment race</CardDescription>
          </CardHeader>

          <CardContent>
            <Tabs defaultValue="weekly" className="w-full">
              <TabsList className="grid grid-cols-3 mb-6 w-full md:w-auto">
                <TabsTrigger value="weekly" onClick={() => setPeriod("weekly")} className="text-sm md:text-base">
                  Weekly
                </TabsTrigger>
                <TabsTrigger value="monthly" onClick={() => setPeriod("monthly")} className="text-sm md:text-base">
                  Monthly
                </TabsTrigger>
                <TabsTrigger value="allTime" onClick={() => setPeriod("allTime")} className="text-sm md:text-base">
                  All Time
                </TabsTrigger>
              </TabsList>

              {Object.entries(leaderboardData).map(([key, traders]) => (
                <TabsContent key={key} value={key} className="space-y-3">
                  <div className="space-y-3">
                    {traders.map((trader, index) => (
                      <div
                        key={index}
                        className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-lg bg-muted hover:bg-muted/80 transition-colors gap-3"
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center font-bold text-base md:text-lg ${
                              index === 0
                                ? "bg-yellow-500/20 text-yellow-600 border-2 border-yellow-500"
                                : index === 1
                                  ? "bg-gray-400/20 text-gray-600 border-2 border-gray-400"
                                  : index === 2
                                    ? "bg-orange-500/20 text-orange-600 border-2 border-orange-500"
                                    : "bg-muted-foreground/10 text-muted-foreground"
                            }`}
                          >
                            {trader.rank}
                          </div>
                          <div>
                            <div className="font-semibold text-base md:text-lg">{trader.name}</div>
                            <div className="text-xs md:text-sm text-muted-foreground">
                              {trader.city} • {trader.trades} trades • {trader.winRate}% win rate
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between sm:justify-end gap-4 sm:gap-6">
                          <div className="flex flex-col items-start sm:items-end">
                            <div className="font-bold text-lg md:text-xl text-primary">
                              ₹{trader.profit.toLocaleString("en-IN")}
                            </div>
                            <div className="flex items-center text-xs md:text-sm">
                              {trader.change === "up" ? (
                                <>
                                  <ArrowUp className="h-3 w-3 md:h-4 md:w-4 text-green-500 mr-1" />
                                  <span className="text-green-500">Rising</span>
                                </>
                              ) : (
                                <>
                                  <ArrowDown className="h-3 w-3 md:h-4 md:w-4 text-red-500 mr-1" />
                                  <span className="text-red-500">Falling</span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
