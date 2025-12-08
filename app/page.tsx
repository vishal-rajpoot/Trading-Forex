import Hero from "@/components/hero"
import FeaturesSection from "@/components/features-section"
import TradingViewSection from "@/components/trading-view-section"
import ProfitCalculator from "@/components/profit-calculator"
import LeaderboardSection from "@/components/leaderboard-section"
import AiInsightsSection from "@/components/ai-insights-section"
import FaqSection from "@/components/faq-section"
import CtaSection from "@/components/cta-section"

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <Hero />
      <div className="relative z-10">
        <FeaturesSection />
        <TradingViewSection />
        <div className="container mx-auto px-4 md:px-8 py-8 md:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            <ProfitCalculator />
            <LeaderboardSection />
          </div>
        </div>
        {/* </CHANGE> */}
        <AiInsightsSection />
        <FaqSection />
        <CtaSection />
      </div>
    </div>
  )
}
