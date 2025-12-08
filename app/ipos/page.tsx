"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, TrendingUp, Users, Clock } from "lucide-react"
import { AuthModal } from "@/components/auth-modal"

export default function IPOsPage() {
  const [showAuthModal, setShowAuthModal] = useState(false)

  const currentIPOs = [
    {
      name: "TechCorp Solutions Ltd",
      priceRange: "₹450 - ₹500",
      lotSize: 30,
      openDate: "Jan 15, 2025",
      closeDate: "Jan 18, 2025",
      status: "Open",
      subscription: "2.5x",
    },
    {
      name: "Green Energy Power",
      priceRange: "₹220 - ₹250",
      lotSize: 60,
      openDate: "Jan 16, 2025",
      closeDate: "Jan 19, 2025",
      status: "Open",
      subscription: "1.8x",
    },
    {
      name: "Digital Finance Bank",
      priceRange: "₹680 - ₹720",
      lotSize: 20,
      openDate: "Jan 20, 2025",
      closeDate: "Jan 23, 2025",
      status: "Upcoming",
      subscription: "-",
    },
  ]

  const upcomingIPOs = [
    { name: "Smart Logistics Ltd", sector: "Logistics", expectedDate: "Jan 25, 2025" },
    { name: "BioTech Pharma", sector: "Pharmaceuticals", expectedDate: "Jan 28, 2025" },
    { name: "Clean Water Solutions", sector: "Infrastructure", expectedDate: "Feb 1, 2025" },
  ]

  return (
    <div className="min-h-screen bg-background pt-16">
      {/* Hero Section */}
      <section className="py-8 md:py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-primary/5 to-background">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 md:mb-4 text-balance">
            Apply for <span className="text-primary">IPOs</span> Instantly
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6 md:mb-8 max-w-3xl mx-auto text-pretty">
            Get access to mainboard and SME IPOs with easy application process and instant updates
          </p>
        </div>
      </section>

      {/* Current IPOs */}
      <section className="py-8 md:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 md:mb-6">Current & Upcoming IPOs</h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
            {currentIPOs.map((ipo, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <CardTitle className="text-lg md:text-xl flex-1 pr-2">{ipo.name}</CardTitle>
                    <Badge variant={ipo.status === "Open" ? "default" : "secondary"} className="text-xs flex-shrink-0">
                      {ipo.status}
                    </Badge>
                  </div>
                  <CardDescription className="text-xl md:text-2xl font-bold text-foreground">
                    {ipo.priceRange}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 md:space-y-4">
                  <div className="space-y-2 text-sm md:text-base">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Lot Size</span>
                      <span className="font-medium">{ipo.lotSize} shares</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Subscription</span>
                      <span className="font-medium text-primary">{ipo.subscription}</span>
                    </div>
                  </div>

                  <div className="pt-2 md:pt-3 border-t">
                    <div className="flex items-center gap-2 text-xs md:text-sm text-muted-foreground mb-1">
                      <Calendar className="h-4 w-4" />
                      <span>Open: {ipo.openDate}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs md:text-sm text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>Close: {ipo.closeDate}</span>
                    </div>
                  </div>

                  <Button
                    className="w-full"
                    disabled={ipo.status === "Upcoming"}
                    onClick={() => setShowAuthModal(true)}
                  >
                    {ipo.status === "Open" ? "Apply Now" : "Notify Me"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming IPOs Timeline */}
      <section className="py-8 md:py-12 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 md:mb-6">Coming Soon</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
            {upcomingIPOs.map((ipo, index) => (
              <Card key={index}>
                <CardContent className="p-4 md:p-6">
                  <h3 className="font-semibold text-base md:text-lg mb-2">{ipo.name}</h3>
                  <Badge variant="outline" className="mb-3 text-xs">
                    {ipo.sector}
                  </Badge>
                  <p className="text-xs md:text-sm text-muted-foreground mb-3 md:mb-4">Expected: {ipo.expectedDate}</p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full text-xs md:text-sm bg-transparent"
                    onClick={() => setShowAuthModal(true)}
                  >
                    Set Reminder
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-8 md:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 md:mb-8 text-center">
            IPO Application Made Easy
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            <Card className="text-center">
              <CardHeader>
                <TrendingUp className="h-10 w-10 md:h-12 md:w-12 text-primary mx-auto mb-3 md:mb-4" />
                <CardTitle className="text-lg md:text-xl">Easy Application</CardTitle>
                <CardDescription className="text-sm md:text-base">Apply for IPOs in just a few clicks</CardDescription>
              </CardHeader>
            </Card>
            <Card className="text-center">
              <CardHeader>
                <Users className="h-10 w-10 md:h-12 md:w-12 text-primary mx-auto mb-3 md:mb-4" />
                <CardTitle className="text-lg md:text-xl">Track Status</CardTitle>
                <CardDescription className="text-sm md:text-base">
                  Real-time updates on your application
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="text-center">
              <CardHeader>
                <Calendar className="h-10 w-10 md:h-12 md:w-12 text-primary mx-auto mb-3 md:mb-4" />
                <CardTitle className="text-lg md:text-xl">Never Miss an IPO</CardTitle>
                <CardDescription className="text-sm md:text-base">
                  Get instant notifications for new IPOs
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      <AuthModal open={showAuthModal} onOpenChange={setShowAuthModal} />
    </div>
  )
}
