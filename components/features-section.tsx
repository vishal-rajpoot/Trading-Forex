import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChartBig as ChartBar, BarChart3, TrendingUp, Award, Users, Zap, Brain, Shield } from "lucide-react"

const features = [
  {
    icon: <ChartBar className="h-10 w-10 text-primary" />,
    title: "Advanced Charts",
    description: "Professional charting tools with 100+ technical indicators to analyze stocks, indices & commodities.",
  },
  {
    icon: <BarChart3 className="h-10 w-10 text-primary" />,
    title: "Real-time Market Data",
    description: "Live NSE & BSE data, market depth, and instant order updates to make informed investment decisions.",
  },
  {
    icon: <TrendingUp className="h-10 w-10 text-primary" />,
    title: "Portfolio Tracker",
    description: "Track all your investments in one place with detailed P&L analysis and performance insights.",
  },
  {
    icon: <Award className="h-10 w-10 text-primary" />,
    title: "IPO Investments",
    description: "Apply for upcoming IPOs directly from the app with simple steps and get instant allotment status.",
  },
  {
    icon: <Users className="h-10 w-10 text-primary" />,
    title: "Mutual Fund SIPs",
    description: "Start your SIP journey with as low as ₹100/month and build wealth systematically.",
  },
  {
    icon: <Zap className="h-10 w-10 text-primary" />,
    title: "Lightning Fast Execution",
    description: "Execute trades in milliseconds with our high-performance trading infrastructure.",
  },
  {
    icon: <Brain className="h-10 w-10 text-primary" />,
    title: "Smart Recommendations",
    description: "AI-powered stock recommendations based on your investment goals and risk appetite.",
  },
  {
    icon: <Shield className="h-10 w-10 text-primary" />,
    title: "Secure & Regulated",
    description: "SEBI registered broker with bank-grade security and insurance on your investments.",
  },
]

export default function FeaturesSection() {
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">Why Choose TradePro?</h2>
          <p className="text-sm sm:text-base text-foreground/70 max-w-2xl mx-auto px-4">
            Everything you need to invest and trade in Indian stock markets - all in one powerful platform.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {features.map((feature, i) => (
            <Card key={i} className="bg-card border border-border hover:border-primary/50 transition-all duration-300">
              <CardHeader className="pb-3">
                <div className="mb-3 sm:mb-4">{feature.icon}</div>
                <CardTitle className="text-lg sm:text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-xs sm:text-sm text-foreground/70">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
