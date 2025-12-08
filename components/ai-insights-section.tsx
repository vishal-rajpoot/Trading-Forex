"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Brain, TrendingUp, TrendingDown, BarChart2, LineChart } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const insightsData = {
  marketTrends: [
    {
      title: "NIFTY 50 Bullish Momentum",
      description:
        "Technical indicators suggest a strong bullish trend for NIFTY 50, with key resistance at 22,500. Banking sector showing strength.",
      sentiment: "bullish",
      confidence: 78,
      timeframe: "1 week",
    },
    {
      title: "Bank NIFTY Consolidation",
      description:
        "Bank NIFTY entering consolidation after recent rally. Range-bound trading expected between 47,000-48,500 levels.",
      sentiment: "neutral",
      confidence: 65,
      timeframe: "3 days",
    },
    {
      title: "IT Sector Under Pressure",
      description:
        "IT stocks facing headwinds due to global slowdown concerns. Support level at 31,000 for NIFTY IT is critical.",
      sentiment: "bearish",
      confidence: 72,
      timeframe: "2 weeks",
    },
  ],
  economicImpact: [
    {
      title: "RBI Policy Meeting Impact",
      description:
        "Upcoming RBI monetary policy meeting expected to maintain repo rate, but commentary on inflation will be key for market direction.",
      sentiment: "bullish",
      confidence: 81,
      timeframe: "immediate",
    },
    {
      title: "FII Investment Trends",
      description:
        "Foreign Institutional Investors showing increased interest in Indian equities. Positive sentiment for mid-cap stocks.",
      sentiment: "bullish",
      confidence: 69,
      timeframe: "1 month",
    },
    {
      title: "Inflation Data Watch",
      description:
        "Higher-than-expected inflation could prompt RBI to maintain hawkish stance, creating short-term volatility in markets.",
      sentiment: "bearish",
      confidence: 74,
      timeframe: "2 weeks",
    },
  ],
  tradingOpportunities: [
    {
      title: "Reliance Breakout Potential",
      description:
        "Reliance Industries forming a bullish flag pattern with potential breakout above ₹2,900, targeting ₹3,100 on strong volume.",
      sentiment: "bullish",
      confidence: 76,
      timeframe: "1-2 weeks",
    },
    {
      title: "HDFC Bank Support Level",
      description:
        "HDFC Bank showing strong support at ₹1,550. Good entry point for long-term investors with target at ₹1,750.",
      sentiment: "bullish",
      confidence: 68,
      timeframe: "2 weeks",
    },
    {
      title: "Pharma Sector Opportunity",
      description:
        "Pharma stocks showing relative strength. Diversified pharma portfolio recommended with focus on export-oriented companies.",
      sentiment: "bullish",
      confidence: 71,
      timeframe: "1 month",
    },
  ],
}

export default function AiInsightsSection() {
  return (
    <section className="py-16 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">AI-Powered Market Insights</h2>
          <p className="text-foreground/70 max-w-2xl mx-auto">
            Leverage advanced artificial intelligence to identify investment opportunities and market trends
          </p>
        </div>

        <Tabs defaultValue="marketTrends" className="w-full">
          <div className="flex justify-center mb-8">
            <TabsList className="grid grid-cols-3 w-full max-w-xl">
              <TabsTrigger value="marketTrends" className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4" />
                <span className="hidden sm:inline">Market Trends</span>
              </TabsTrigger>
              <TabsTrigger value="economicImpact" className="flex items-center gap-2">
                <BarChart2 className="h-4 w-4" />
                <span className="hidden sm:inline">Economic Impact</span>
              </TabsTrigger>
              <TabsTrigger value="tradingOpportunities" className="flex items-center gap-2">
                <LineChart className="h-4 w-4" />
                <span className="hidden sm:inline">Investment Opportunities</span>
              </TabsTrigger>
            </TabsList>
          </div>

          {Object.entries(insightsData).map(([key, insights]) => (
            <TabsContent key={key} value={key} className="m-0">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {insights.map((insight, i) => (
                  <Card key={i} className="bg-card border border-border">
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-start">
                        <CardTitle className="text-lg">{insight.title}</CardTitle>
                        <Badge
                          variant={
                            insight.sentiment === "bullish"
                              ? "default"
                              : insight.sentiment === "bearish"
                                ? "destructive"
                                : "outline"
                          }
                        >
                          {insight.sentiment === "bullish" ? (
                            <TrendingUp className="h-3 w-3 mr-1" />
                          ) : insight.sentiment === "bearish" ? (
                            <TrendingDown className="h-3 w-3 mr-1" />
                          ) : null}
                          {insight.sentiment}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-foreground/70 mb-4">{insight.description}</CardDescription>
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <div>Confidence: {insight.confidence}%</div>
                        <div>Timeframe: {insight.timeframe}</div>
                      </div>
                      <div className="mt-3 w-full bg-muted rounded-full h-1.5">
                        <div
                          className={`h-1.5 rounded-full ${
                            insight.sentiment === "bullish"
                              ? "bg-primary"
                              : insight.sentiment === "bearish"
                                ? "bg-destructive"
                                : "bg-primary/50"
                          }`}
                          style={{ width: `${insight.confidence}%` }}
                        ></div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="flex justify-center mt-8">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Brain className="h-4 w-4 text-primary" />
                  <span>AI analysis updated every 4 hours based on market conditions</span>
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  )
}
