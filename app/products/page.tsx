"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, PieChart, Zap, Award, Check } from "lucide-react"
import { AuthModal } from "@/components/auth-modal"
import { useState } from "react"

export default function ProductsPage() {
  const [showAuthModal, setShowAuthModal] = useState(false)

  const products = [
    {
      title: "Stocks & ETFs",
      description: "Trade in 5000+ stocks listed on NSE & BSE with zero brokerage",
      icon: TrendingUp,
      features: [
        "Zero brokerage on delivery",
        "Advanced charting tools",
        "Real-time market data",
        "Instant order execution",
      ],
      badge: "Most Popular",
    },
    {
      title: "Mutual Funds",
      description: "Invest in 3000+ mutual funds with zero commission",
      icon: PieChart,
      features: ["Zero commission", "SIP from ₹100", "Expert recommendations", "Portfolio rebalancing"],
      badge: "Zero Fees",
    },
    {
      title: "IPOs",
      description: "Apply for IPOs directly from your account",
      icon: Zap,
      features: [
        "Easy application process",
        "No hidden charges",
        "Track application status",
        "Instant allotment updates",
      ],
      badge: "New",
    },
    {
      title: "F&O Trading",
      description: "Trade futures and options with advanced tools",
      icon: Award,
      features: ["₹20 per order", "Advanced option chain", "Risk management tools", "Real-time analytics"],
      badge: "Pro",
    },
  ]

  return (
    <div className="min-h-screen bg-background pt-16">
      {/* Hero Section */}
      <section className="py-12 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 text-balance">
            All-in-One <span className="text-primary">Investment Platform</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6 md:mb-8 max-w-3xl mx-auto text-pretty">
            Everything you need to grow your wealth. Stocks, mutual funds, IPOs, and F&O trading all in one place.
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-8 md:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 lg:gap-8">
            {products.map((product, index) => {
              const Icon = product.icon
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <div className="p-3 bg-primary/10 rounded-lg">
                        <Icon className="h-6 w-6 md:h-8 md:w-8 text-primary" />
                      </div>
                      {product.badge && (
                        <Badge variant="secondary" className="text-xs">
                          {product.badge}
                        </Badge>
                      )}
                    </div>
                    <CardTitle className="text-xl md:text-2xl">{product.title}</CardTitle>
                    <CardDescription className="text-sm md:text-base">{product.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 md:space-y-3 mb-4 md:mb-6">
                      {product.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm md:text-base">
                          <Check className="h-4 w-4 md:h-5 md:w-5 text-primary mt-0.5 flex-shrink-0" />
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button className="w-full" size="lg" onClick={() => setShowAuthModal(true)}>
                      Get Started
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <Card className="bg-primary text-primary-foreground">
            <CardContent className="py-8 md:py-12 px-4 md:px-6">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-4 text-balance">
                Ready to Start Investing?
              </h2>
              <p className="text-base md:text-lg mb-6 md:mb-8 opacity-90 text-pretty">
                Open your free account in minutes and start your investment journey today
              </p>
              <Button
                size="lg"
                variant="secondary"
                className="text-base md:text-lg px-6 md:px-8"
                onClick={() => setShowAuthModal(true)}
              >
                Open Free Account
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      <AuthModal open={showAuthModal} onOpenChange={setShowAuthModal} />
    </div>
  )
}
