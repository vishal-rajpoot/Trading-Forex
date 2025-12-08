"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Activity, BarChart3, Shield, Zap, TrendingUp, TrendingDown } from "lucide-react"
import { AuthModal } from "@/components/auth-modal"

export default function FuturesOptionsPage() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)

  const activeContracts = [
    {
      name: "NIFTY 50",
      type: "Futures",
      expiry: "Jan 25, 2025",
      price: "21,450.00",
      change: "+125.50",
      changePercent: "+0.59%",
      isUp: true,
    },
    {
      name: "BANKNIFTY",
      type: "Futures",
      expiry: "Jan 25, 2025",
      price: "45,780.00",
      change: "-234.00",
      changePercent: "-0.51%",
      isUp: false,
    },
    {
      name: "RELIANCE 2500 CE",
      type: "Call Option",
      expiry: "Jan 25, 2025",
      price: "45.50",
      change: "+8.20",
      changePercent: "+22.00%",
      isUp: true,
    },
    {
      name: "TCS 3800 PE",
      type: "Put Option",
      expiry: "Jan 25, 2025",
      price: "62.30",
      change: "+12.50",
      changePercent: "+25.08%",
      isUp: true,
    },
  ]

  const features = [
    {
      icon: Zap,
      title: "Low Cost Trading",
      description: "Just ₹20 per order for F&O trading",
    },
    {
      icon: BarChart3,
      title: "Advanced Option Chain",
      description: "Complete Greeks analysis and real-time data",
    },
    {
      icon: Shield,
      title: "Risk Management",
      description: "Built-in stop loss and target orders",
    },
    {
      icon: Activity,
      title: "Real-time Analytics",
      description: "Live market depth and OI analysis",
    },
  ]

  return (
    <div className="min-h-screen bg-background pt-16">
      {/* Hero Section */}
      <section className="py-8 md:py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-primary/5 to-background">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 mb-3 md:mb-4">
            <Badge variant="secondary" className="text-xs md:text-sm">
              Pro Trading
            </Badge>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 md:mb-4 text-balance">
            Futures & Options <span className="text-primary">Trading</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6 md:mb-8 max-w-3xl text-pretty">
            Trade F&O with advanced tools, real-time analytics, and just ₹20 per order
          </p>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
            <Button size="lg" className="text-base md:text-lg" onClick={() => setIsAuthModalOpen(true)}>
              Start F&O Trading
            </Button>
            <Button size="lg" variant="outline" className="text-base md:text-lg bg-transparent">
              Learn F&O Basics
            </Button>
          </div>
        </div>
      </section>

      {/* Active Contracts */}
      <section className="py-8 md:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 md:mb-6">Active Contracts</h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 md:gap-4">
            {activeContracts.map((contract, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4 md:p-6">
                  <div className="flex items-start justify-between mb-3 md:mb-4">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <h3 className="font-semibold text-base md:text-lg">{contract.name}</h3>
                        <Badge variant="outline" className="text-xs">
                          {contract.type}
                        </Badge>
                      </div>
                      <p className="text-xs md:text-sm text-muted-foreground">Expiry: {contract.expiry}</p>
                    </div>
                    {contract.isUp ? (
                      <TrendingUp className="h-5 w-5 md:h-6 md:w-6 text-green-500 flex-shrink-0" />
                    ) : (
                      <TrendingDown className="h-5 w-5 md:h-6 md:w-6 text-red-500 flex-shrink-0" />
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                    <div>
                      <p className="text-2xl md:text-3xl font-bold">₹{contract.price}</p>
                      <p
                        className={`text-sm md:text-base font-medium ${contract.isUp ? "text-green-500" : "text-red-500"}`}
                      >
                        {contract.change} ({contract.changePercent})
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1 sm:flex-none text-xs md:text-sm bg-transparent"
                        onClick={() => setIsAuthModalOpen(true)}
                      >
                        Buy
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1 sm:flex-none text-xs md:text-sm bg-transparent"
                        onClick={() => setIsAuthModalOpen(true)}
                      >
                        Sell
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-8 md:py-12 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 md:mb-8 text-center">
            Professional Trading Tools
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Card key={index} className="text-center">
                  <CardHeader>
                    <Icon className="h-10 w-10 md:h-12 md:w-12 text-primary mx-auto mb-3 md:mb-4" />
                    <CardTitle className="text-lg md:text-xl">{feature.title}</CardTitle>
                    <CardDescription className="text-sm md:text-base">{feature.description}</CardDescription>
                  </CardHeader>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Risk Warning */}
      <section className="py-8 md:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <Card className="border-yellow-500/50 bg-yellow-500/5">
            <CardContent className="p-4 md:p-6">
              <div className="flex gap-3 md:gap-4">
                <Shield className="h-6 w-6 md:h-8 md:w-8 text-yellow-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-base md:text-lg mb-2">Important Risk Disclosure</h3>
                  <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                    Futures and Options trading carries a high level of risk and may not be suitable for all investors.
                    You can lose more than your initial investment. Please ensure you fully understand the risks
                    involved and seek independent advice if necessary. Past performance is not indicative of future
                    results.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <AuthModal open={isAuthModalOpen} onOpenChange={setIsAuthModalOpen} />
    </div>
  )
}
