import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Clock, BarChart3 } from "lucide-react"

export default function AnalysisPage() {
  const analyses = [
    {
      title: "Reliance Industries - Strong Buy",
      category: "Stock Analysis",
      date: "2 hours ago",
      trend: "bullish",
      target: "₹2,850",
      current: "₹2,650",
      summary:
        "Reliance shows strong fundamentals with expansion in retail and digital services. Q4 results expected to beat estimates.",
    },
    {
      title: "HDFC Bank - Accumulate",
      category: "Banking Sector",
      date: "5 hours ago",
      trend: "bullish",
      target: "₹1,720",
      current: "₹1,650",
      summary: "Post-merger integration going well. Asset quality improving with declining NPAs.",
    },
    {
      title: "Nifty 50 Weekly Outlook",
      category: "Index Analysis",
      date: "1 day ago",
      trend: "neutral",
      target: "22,500 - 23,200",
      current: "22,850",
      summary: "Market consolidating near all-time highs. Watch for breakout above 23,000 for further upside.",
    },
    {
      title: "IT Sector Under Pressure",
      category: "Sector Analysis",
      date: "1 day ago",
      trend: "bearish",
      target: "Watch for reversal",
      current: "Correction mode",
      summary: "IT stocks facing headwinds due to recession fears in US. TCS and Infosys seeing margin pressure.",
    },
    {
      title: "Adani Group Stocks Recovery",
      category: "Group Analysis",
      date: "2 days ago",
      trend: "bullish",
      target: "15-20% upside",
      current: "Recovering",
      summary:
        "Adani stocks bouncing back after significant correction. Fundamentals remain strong across group companies.",
    },
    {
      title: "SBI - Value Pick",
      category: "Banking",
      date: "3 days ago",
      trend: "bullish",
      target: "₹680",
      current: "₹620",
      summary:
        "SBI trading at attractive valuations. Strong loan growth and improving asset quality make it a value buy.",
    },
  ]

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-24 md:pt-32 pb-12 md:pb-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8 md:mb-12">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4">Market Analysis</h1>
            <p className="text-base md:text-lg text-muted-foreground">
              Expert analysis and insights on Indian stock market, sectors, and individual stocks
            </p>
          </div>

          <div className="grid gap-4 md:gap-6 mb-8 md:mb-12">
            {analyses.map((analysis, index) => (
              <Card key={index} className="border-border/50 hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-2">
                    <div className="flex-1">
                      <CardTitle className="text-lg md:text-xl mb-2">{analysis.title}</CardTitle>
                      <div className="flex flex-wrap items-center gap-2 text-xs md:text-sm text-muted-foreground">
                        <Badge variant="outline" className="text-xs">
                          {analysis.category}
                        </Badge>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {analysis.date}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {analysis.trend === "bullish" && <TrendingUp className="w-5 h-5 md:w-6 md:h-6 text-green-500" />}
                      {analysis.trend === "bearish" && <TrendingDown className="w-5 h-5 md:w-6 md:h-6 text-red-500" />}
                      {analysis.trend === "neutral" && <BarChart3 className="w-5 h-5 md:w-6 md:h-6 text-orange-500" />}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-xs md:text-sm text-muted-foreground mb-1">Current Price</p>
                      <p className="text-base md:text-lg font-semibold">{analysis.current}</p>
                    </div>
                    <div>
                      <p className="text-xs md:text-sm text-muted-foreground mb-1">Target</p>
                      <p className="text-base md:text-lg font-semibold text-primary">{analysis.target}</p>
                    </div>
                  </div>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed">{analysis.summary}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="bg-muted/30 rounded-xl p-4 md:p-8 text-center">
            <h2 className="text-xl md:text-2xl font-bold mb-2 md:mb-4">Want Personalized Analysis?</h2>
            <p className="text-sm md:text-base text-muted-foreground mb-4 md:mb-6">
              Get expert research reports and stock recommendations tailored to your portfolio
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
