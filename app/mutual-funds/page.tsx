"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { PieChart, TrendingUp, Shield, Zap, Search } from "lucide-react"
import { AuthModal } from "@/components/auth-modal"

export default function MutualFundsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)

  const topFunds = [
    { name: "Axis Bluechip Fund", category: "Equity", returns: "15.23%", risk: "Moderate", rating: 5 },
    { name: "Mirae Asset Emerging Fund", category: "Equity", returns: "18.45%", risk: "High", rating: 4 },
    { name: "HDFC Balanced Advantage", category: "Hybrid", returns: "12.67%", risk: "Low", rating: 5 },
    { name: "SBI Small Cap Fund", category: "Equity", returns: "22.34%", risk: "Very High", rating: 4 },
    { name: "ICICI Prudential Bluechip", category: "Equity", returns: "14.89%", risk: "Moderate", rating: 5 },
    { name: "Parag Parikh Flexi Cap", category: "Equity", returns: "17.56%", risk: "Moderate", rating: 5 },
    { name: "HDFC Corporate Bond", category: "Debt", returns: "7.23%", risk: "Low", rating: 4 },
    { name: "ICICI Prudential Liquid", category: "Liquid Funds", returns: "5.67%", risk: "Very Low", rating: 4 },
    { name: "Axis Long Term Equity", category: "ELSS", returns: "16.89%", risk: "High", rating: 5 },
    { name: "UTI Nifty Index", category: "Index Funds", returns: "12.45%", risk: "Moderate", rating: 4 },
  ]

  const categories = ["Equity", "Debt", "Hybrid", "ELSS", "Index Funds", "Liquid Funds"]

  const filteredFunds = topFunds.filter((fund) => {
    const matchesCategory = !selectedCategory || fund.category === selectedCategory
    const matchesSearch =
      !searchQuery ||
      fund.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      fund.category.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const handleCategoryClick = (category: string) => {
    if (selectedCategory === category) {
      setSelectedCategory(null)
    } else {
      setSelectedCategory(category)
      // Smooth scroll to funds section
      setTimeout(() => {
        document.getElementById("funds-section")?.scrollIntoView({ behavior: "smooth", block: "start" })
      }, 100)
    }
  }

  return (
    <div className="min-h-screen bg-background pt-16">
      {/* Hero Section */}
      <section className="py-8 md:py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-primary/5 to-background">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 md:mb-4 text-balance">
            Invest in <span className="text-primary">3000+ Mutual Funds</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6 md:mb-8 max-w-3xl text-pretty">
            Zero commission on all mutual funds. Start SIP from just ₹100
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search mutual funds by name or category"
                className="pl-10 h-12 md:h-14 text-base md:text-lg"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4 md:mb-6">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">Browse by Category</h2>
            {selectedCategory && (
              <Button variant="ghost" size="sm" onClick={() => setSelectedCategory(null)} className="w-fit text-sm">
                Clear Filter
              </Button>
            )}
          </div>
          <div className="flex flex-wrap gap-2 md:gap-3">
            {categories.map((category, index) => (
              <Button
                key={index}
                variant={selectedCategory === category ? "default" : "outline"}
                size="lg"
                onClick={() => handleCategoryClick(category)}
                className="text-xs sm:text-sm md:text-base h-auto py-2 px-3 sm:py-3 sm:px-4 md:py-4 md:px-6 hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      <section id="funds-section" className="py-8 md:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 md:mb-6">
            {selectedCategory ? `${selectedCategory} Funds` : "Top Performing Funds"}
            {filteredFunds.length > 0 && (
              <span className="text-muted-foreground text-lg md:text-2xl ml-2">({filteredFunds.length})</span>
            )}
          </h2>

          {filteredFunds.length === 0 ? (
            <Card className="p-8 md:p-12 text-center">
              <CardContent>
                <p className="text-base md:text-lg text-muted-foreground">
                  No mutual funds found matching your criteria
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 md:gap-4">
              {filteredFunds.map((fund, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4 md:p-6">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3 md:mb-4">
                      <div className="flex-1">
                        <h3 className="font-semibold text-base md:text-lg mb-1">{fund.name}</h3>
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant="secondary" className="text-xs">
                            {fund.category}
                          </Badge>
                          <span className="text-xs md:text-sm text-muted-foreground">{fund.risk} Risk</span>
                        </div>
                      </div>
                      <div className="text-left sm:text-right">
                        <p className="text-xl md:text-2xl font-bold text-primary">{fund.returns}</p>
                        <p className="text-xs md:text-sm text-muted-foreground">3Y Returns</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <span key={i} className={`text-lg ${i < fund.rating ? "text-yellow-500" : "text-gray-300"}`}>
                            ★
                          </span>
                        ))}
                      </div>
                      <Button size="sm" className="text-xs md:text-sm" onClick={() => setIsAuthModalOpen(true)}>
                        Invest Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Features */}
      <section className="py-8 md:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 md:mb-8 text-center">Why Choose Us</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            <Card className="text-center">
              <CardHeader>
                <PieChart className="h-10 w-10 md:h-12 md:w-12 text-primary mx-auto mb-3 md:mb-4" />
                <CardTitle className="text-lg md:text-xl">Zero Commission</CardTitle>
                <CardDescription className="text-sm md:text-base">
                  No fees on any mutual fund investment
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="text-center">
              <CardHeader>
                <Zap className="h-10 w-10 md:h-12 md:w-12 text-primary mx-auto mb-3 md:mb-4" />
                <CardTitle className="text-lg md:text-xl">Start with ₹100</CardTitle>
                <CardDescription className="text-sm md:text-base">
                  Begin your SIP journey from just ₹100
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="text-center">
              <CardHeader>
                <TrendingUp className="h-10 w-10 md:h-12 md:w-12 text-primary mx-auto mb-3 md:mb-4" />
                <CardTitle className="text-lg md:text-xl">Expert Picks</CardTitle>
                <CardDescription className="text-sm md:text-base">Curated recommendations from experts</CardDescription>
              </CardHeader>
            </Card>
            <Card className="text-center">
              <CardHeader>
                <Shield className="h-10 w-10 md:h-12 md:w-12 text-primary mx-auto mb-3 md:mb-4" />
                <CardTitle className="text-lg md:text-xl">100% Secure</CardTitle>
                <CardDescription className="text-sm md:text-base">
                  Bank-level security for your investments
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Auth Modal */}
      <AuthModal open={isAuthModalOpen} onOpenChange={setIsAuthModalOpen} />
    </div>
  )
}
