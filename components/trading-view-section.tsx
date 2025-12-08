"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

declare global {
  interface Window {
    TradingView: any
  }
}

export default function TradingViewSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isLoaded, setIsLoaded] = useState(false)
  const [currentSymbol, setCurrentSymbol] = useState("NSE:NIFTY")

  useEffect(() => {
    const script = document.createElement("script")
    script.src = "https://s3.tradingview.com/tv.js"
    script.async = true
    script.onload = () => setIsLoaded(true)
    document.body.appendChild(script)

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script)
      }
    }
  }, [])

  useEffect(() => {
    if (isLoaded && containerRef.current) {
      containerRef.current.innerHTML = ""
      new window.TradingView.widget({
        autosize: true,
        symbol: currentSymbol,
        interval: "D",
        timezone: "Asia/Kolkata",
        theme: "dark",
        style: "1",
        locale: "en",
        toolbar_bg: "#131722",
        enable_publishing: false,
        hide_top_toolbar: false,
        hide_legend: false,
        save_image: false,
        container_id: "tradingview_widget",
      })
    }
  }, [isLoaded, currentSymbol])

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">Live Market Analysis</h2>
          <p className="text-sm sm:text-base text-foreground/70 max-w-2xl mx-auto px-4">
            Track real-time market movements with professional-grade charting tools and technical analysis.
          </p>
        </div>

        <Card className="bg-card border border-border overflow-hidden">
          <Tabs defaultValue="nifty" className="w-full">
            <div className="px-2 sm:px-4 pt-3 sm:pt-4">
              <TabsList className="grid grid-cols-2 sm:grid-cols-4 gap-1 w-full h-auto">
                <TabsTrigger
                  value="nifty"
                  onClick={() => setCurrentSymbol("NSE:NIFTY")}
                  className="text-[10px] xs:text-xs sm:text-sm px-2 py-2 sm:px-3 sm:py-2.5 whitespace-nowrap"
                >
                  NIFTY 50
                </TabsTrigger>
                <TabsTrigger
                  value="sensex"
                  onClick={() => setCurrentSymbol("BSE:SENSEX")}
                  className="text-[10px] xs:text-xs sm:text-sm px-2 py-2 sm:px-3 sm:py-2.5 whitespace-nowrap"
                >
                  SENSEX
                </TabsTrigger>
                <TabsTrigger
                  value="banknifty"
                  onClick={() => setCurrentSymbol("NSE:BANKNIFTY")}
                  className="text-[10px] xs:text-xs sm:text-sm px-2 py-2 sm:px-3 sm:py-2.5 whitespace-nowrap"
                >
                  BANK NIFTY
                </TabsTrigger>
                <TabsTrigger
                  value="reliance"
                  onClick={() => setCurrentSymbol("NSE:RELIANCE")}
                  className="text-[10px] xs:text-xs sm:text-sm px-2 py-2 sm:px-3 sm:py-2.5 whitespace-nowrap"
                >
                  RELIANCE
                </TabsTrigger>
              </TabsList>
            </div>

            <CardContent className="p-0 mt-3 sm:mt-4">
              <TabsContent value="nifty" className="m-0">
                <div
                  ref={containerRef}
                  id="tradingview_widget"
                  className="w-full h-[400px] sm:h-[500px] md:h-[600px]"
                ></div>
              </TabsContent>
              <TabsContent value="sensex" className="m-0">
                <div
                  ref={containerRef}
                  id="tradingview_widget"
                  className="w-full h-[400px] sm:h-[500px] md:h-[600px]"
                ></div>
              </TabsContent>
              <TabsContent value="banknifty" className="m-0">
                <div
                  ref={containerRef}
                  id="tradingview_widget"
                  className="w-full h-[400px] sm:h-[500px] md:h-[600px]"
                ></div>
              </TabsContent>
              <TabsContent value="reliance" className="m-0">
                <div
                  ref={containerRef}
                  id="tradingview_widget"
                  className="w-full h-[400px] sm:h-[500px] md:h-[600px]"
                ></div>
              </TabsContent>
            </CardContent>
          </Tabs>
        </Card>
      </div>
    </section>
  )
}
