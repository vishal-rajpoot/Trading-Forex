"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Activity, Search, Loader2 } from "lucide-react"
import { Input } from "@/components/ui/input"

interface Stock {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
  volume: number
  marketCap: number
  high: number
  low: number
  sector: string
}

export default function StocksPage() {
  const [stocks, setStocks] = useState<Stock[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedSector, setSelectedSector] = useState<string | null>(null)

  useEffect(() => {
    fetchStocks()
    const interval = setInterval(fetchStocks, 60000)
    return () => clearInterval(interval)
  }, [])

  async function fetchStocks() {
    try {
      const response = await fetch("/api/stocks")
      const data = await response.json()

      if (data.success) {
        setStocks(data.stocks)
        setError(null)
      } else {
        setError("Failed to fetch stock data")
      }
    } catch (err) {
      setError("Network error. Please try again.")
      console.error("[v0] Error fetching stocks:", err)
    } finally {
      setLoading(false)
    }
  }

  const filteredStocks = stocks.filter((stock) => {
    const matchesSearch =
      stock.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      stock.symbol.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesSector = selectedSector ? stock.sector === selectedSector : true
    return matchesSearch && matchesSector
  })

  const sectors = ["Technology", "Banking", "Pharma", "Auto", "Energy", "FMCG", "Real Estate", "Telecom"]

  const formatPrice = (price: number) => price.toFixed(2)
  const formatChange = (change: number) => (change >= 0 ? `+${change.toFixed(2)}` : change.toFixed(2))
  const formatVolume = (volume: number) => {
    if (volume >= 10000000) return `${(volume / 10000000).toFixed(2)}Cr`
    if (volume >= 100000) return `${(volume / 100000).toFixed(2)}L`
    return volume.toLocaleString("en-IN")
  }

  return (
    <div className="min-h-screen bg-background pt-16">
      {/* Hero Section */}
      <section className="py-8 md:py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-primary/5 to-background">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 md:mb-4 text-balance">
            Trade Stocks with <span className="text-primary">Zero Brokerage</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6 md:mb-8 max-w-3xl text-pretty">
            Invest in 5000+ stocks listed on NSE & BSE with zero brokerage on delivery trades
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search for stocks (e.g., Reliance, TCS, HDFC Bank)"
                className="pl-10 h-12 md:h-14 text-base md:text-lg"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Sectors */}
      <section className="py-8 md:py-12 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 md:mb-6">Explore by Sector</h2>
          <div className="flex flex-wrap gap-2 md:gap-3">
            {sectors.map((sector, index) => (
              <Button
                key={index}
                variant={selectedSector === sector ? "default" : "outline"}
                size="default"
                className="text-xs sm:text-sm md:text-base px-3 py-2 md:px-4 md:py-2 h-auto"
                onClick={() => {
                  setSelectedSector(selectedSector === sector ? null : sector)
                  setSearchQuery("")
                  // Scroll to stocks section
                  window.scrollTo({ top: 600, behavior: "smooth" })
                }}
              >
                {sector}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Top Stocks */}
      <section className="py-8 md:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4 md:mb-6">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
              {selectedSector ? `${selectedSector} Stocks` : searchQuery ? "Search Results" : "Top Stocks"}
            </h2>
            <div className="flex items-center gap-2">
              {selectedSector && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedSector(null)}
                  className="text-xs md:text-sm"
                >
                  Clear Filter
                </Button>
              )}
              {!loading && (
                <Button variant="ghost" size="sm" onClick={fetchStocks} className="text-xs md:text-sm">
                  <Activity className="h-4 w-4 mr-2" />
                  Refresh
                </Button>
              )}
            </div>
          </div>

          {loading && (
            <div className="flex items-center justify-center py-12 md:py-20">
              <Loader2 className="h-8 w-8 md:h-12 md:w-12 animate-spin text-primary" />
            </div>
          )}

          {error && !loading && (
            <Card className="border-destructive">
              <CardContent className="p-6 text-center">
                <p className="text-destructive mb-4">{error}</p>
                <Button onClick={fetchStocks} variant="outline">
                  Try Again
                </Button>
              </CardContent>
            </Card>
          )}

          {!loading && !error && filteredStocks.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
              {filteredStocks.map((stock, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4 md:p-6">
                    <div className="flex items-start justify-between mb-3 md:mb-4">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-base md:text-lg mb-1">{stock.symbol}</h3>
                        <p className="text-xs md:text-sm text-muted-foreground line-clamp-1">{stock.name}</p>
                      </div>
                      {stock.changePercent >= 0 ? (
                        <TrendingUp className="h-5 w-5 md:h-6 md:w-6 text-green-500 flex-shrink-0 ml-2" />
                      ) : (
                        <TrendingDown className="h-5 w-5 md:h-6 md:w-6 text-red-500 flex-shrink-0 ml-2" />
                      )}
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-end justify-between">
                        <div>
                          <p className="text-xl md:text-2xl font-bold">₹{formatPrice(stock.price)}</p>
                          <p
                            className={`text-sm md:text-base font-medium ${stock.changePercent >= 0 ? "text-green-500" : "text-red-500"}`}
                          >
                            {formatChange(stock.change)} ({formatChange(stock.changePercent)}%)
                          </p>
                        </div>
                        <Button size="sm" className="text-xs md:text-sm">
                          Buy
                        </Button>
                      </div>
                      <div className="pt-2 border-t text-xs md:text-sm text-muted-foreground">
                        <div className="flex justify-between">
                          <span>High: ₹{formatPrice(stock.high)}</span>
                          <span>Low: ₹{formatPrice(stock.low)}</span>
                        </div>
                        <div className="mt-1">Volume: {formatVolume(stock.volume)}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {!loading && !error && searchQuery && filteredStocks.length === 0 && (
            <Card>
              <CardContent className="p-6 text-center text-muted-foreground">
                No stocks found matching "{searchQuery}"
              </CardContent>
            </Card>
          )}
        </div>
      </section>

      {/* Features */}
      <section className="py-8 md:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            <Card>
              <CardHeader>
                <Activity className="h-8 w-8 md:h-10 md:w-10 text-primary mb-2 md:mb-3" />
                <CardTitle className="text-lg md:text-xl">Zero Brokerage</CardTitle>
                <CardDescription className="text-sm md:text-base">
                  Pay zero brokerage on all delivery trades
                </CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <TrendingUp className="h-8 w-8 md:h-10 md:w-10 text-primary mb-2 md:mb-3" />
                <CardTitle className="text-lg md:text-xl">Advanced Charts</CardTitle>
                <CardDescription className="text-sm md:text-base">
                  Technical analysis tools with real-time data
                </CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <Badge className="h-8 w-8 md:h-10 md:w-10 text-primary mb-2 md:mb-3" />
                <CardTitle className="text-lg md:text-xl">Instant Execution</CardTitle>
                <CardDescription className="text-sm md:text-base">
                  Lightning-fast order execution at best prices
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
