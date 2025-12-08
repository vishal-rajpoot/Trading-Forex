"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, X } from "lucide-react"
import { AuthModal } from "@/components/auth-modal"

export default function PricingPage() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)

  const plans = [
    {
      name: "Basic",
      price: "₹0",
      period: "Forever Free",
      description: "Perfect for beginners starting their investment journey",
      features: [
        { text: "Zero brokerage on equity delivery", included: true },
        { text: "₹20 per intraday & F&O order", included: true },
        { text: "Zero commission on mutual funds", included: true },
        { text: "Basic charting tools", included: true },
        { text: "Email support", included: true },
        { text: "Advanced analytics", included: false },
        { text: "Priority support", included: false },
        { text: "API access", included: false },
      ],
      highlighted: false,
    },
    {
      name: "Pro",
      price: "₹999",
      period: "per month",
      description: "For active traders who need advanced tools",
      features: [
        { text: "Zero brokerage on equity delivery", included: true },
        { text: "Unlimited intraday & F&O trades", included: true },
        { text: "Zero commission on mutual funds", included: true },
        { text: "Advanced charting & indicators", included: true },
        { text: "Priority 24/7 support", included: true },
        { text: "Real-time analytics & insights", included: true },
        { text: "Option chain analysis", included: true },
        { text: "API access for algo trading", included: true },
      ],
      highlighted: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "Contact us",
      description: "Tailored solutions for institutions and professionals",
      features: [
        { text: "Everything in Pro", included: true },
        { text: "Dedicated account manager", included: true },
        { text: "Custom integrations", included: true },
        { text: "Bulk order execution", included: true },
        { text: "Advanced risk management", included: true },
        { text: "Custom reporting", included: true },
        { text: "White-label solutions", included: true },
        { text: "SLA guarantee", included: true },
      ],
      highlighted: false,
    },
  ]

  const charges = [
    { type: "Equity Delivery", charge: "₹0", note: "Free forever" },
    { type: "Equity Intraday", charge: "₹20 per order", note: "Or 0.03% (whichever is lower)" },
    { type: "Futures & Options", charge: "₹20 per order", note: "Flat fee" },
    { type: "Mutual Funds", charge: "₹0", note: "Zero commission" },
    { type: "IPO Application", charge: "₹0", note: "Free" },
    { type: "Account Opening", charge: "₹0", note: "Free" },
    { type: "Account Maintenance", charge: "₹0", note: "Free" },
  ]

  return (
    <div className="min-h-screen bg-background pt-16">
      {/* Hero Section */}
      <section className="py-8 md:py-16 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 md:mb-4 text-balance">
            Simple, <span className="text-primary">Transparent Pricing</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6 md:mb-8 text-pretty">
            No hidden charges. No surprises. Just straightforward pricing that works for you.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-8 md:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
            {plans.map((plan, index) => (
              <Card
                key={index}
                className={`relative ${plan.highlighted ? "border-primary shadow-lg scale-100 lg:scale-105" : ""}`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-3 md:-top-4 left-1/2 -translate-x-1/2">
                    <Badge className="text-xs md:text-sm px-3 md:px-4 py-1">Most Popular</Badge>
                  </div>
                )}
                <CardHeader className="text-center pb-4 md:pb-8">
                  <CardTitle className="text-xl md:text-2xl mb-2">{plan.name}</CardTitle>
                  <div className="mb-2">
                    <span className="text-3xl sm:text-4xl md:text-5xl font-bold">{plan.price}</span>
                    {plan.price !== "Custom" && (
                      <span className="text-sm md:text-base text-muted-foreground">/{plan.period}</span>
                    )}
                  </div>
                  <CardDescription className="text-xs md:text-sm">{plan.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 md:space-y-6">
                  <ul className="space-y-2 md:space-y-3">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 md:gap-3">
                        {feature.included ? (
                          <Check className="h-4 w-4 md:h-5 md:w-5 text-primary flex-shrink-0 mt-0.5" />
                        ) : (
                          <X className="h-4 w-4 md:h-5 md:w-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                        )}
                        <span
                          className={`text-sm md:text-base ${feature.included ? "text-foreground" : "text-muted-foreground"}`}
                        >
                          {feature.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    className="w-full"
                    size="lg"
                    variant={plan.highlighted ? "default" : "outline"}
                    onClick={() => {
                      if (plan.name === "Enterprise") {
                        // For enterprise, could open contact form or redirect
                        window.location.href = "/support"
                      } else {
                        setIsAuthModalOpen(true)
                      }
                    }}
                  >
                    {plan.name === "Enterprise" ? "Contact Sales" : "Get Started"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Charges */}
      <section className="py-8 md:py-12 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 md:mb-8 text-center">
            All Charges at a Glance
          </h2>
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted">
                    <tr>
                      <th className="text-left p-3 md:p-4 text-sm md:text-base font-semibold">Type</th>
                      <th className="text-left p-3 md:p-4 text-sm md:text-base font-semibold">Charge</th>
                      <th className="text-left p-3 md:p-4 text-sm md:text-base font-semibold">Note</th>
                    </tr>
                  </thead>
                  <tbody>
                    {charges.map((charge, index) => (
                      <tr key={index} className="border-t border-border">
                        <td className="p-3 md:p-4 text-sm md:text-base font-medium">{charge.type}</td>
                        <td className="p-3 md:p-4 text-sm md:text-base font-bold text-primary">{charge.charge}</td>
                        <td className="p-3 md:p-4 text-xs md:text-sm text-muted-foreground">{charge.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-4 text-balance">
            Ready to Start Investing?
          </h2>
          <p className="text-base md:text-lg text-muted-foreground mb-6 md:mb-8 text-pretty">
            Join thousands of investors who trust us with their investments
          </p>
          <Button size="lg" className="text-base md:text-lg px-6 md:px-8" onClick={() => setIsAuthModalOpen(true)}>
            Open Free Account
          </Button>
        </div>
      </section>

      <AuthModal open={isAuthModalOpen} onOpenChange={setIsAuthModalOpen} />
    </div>
  )
}
