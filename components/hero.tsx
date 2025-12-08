"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, TrendingUp, Shield, Zap, Users } from "lucide-react"
import { useState } from "react"
import AuthModal from "@/components/auth-modal"
import { useRouter } from "next/navigation"

export default function Hero() {
  const [authModalOpen, setAuthModalOpen] = useState(false)
  const router = useRouter()

  return (
    <>
      <div className="relative min-h-screen w-full overflow-hidden flex items-center bg-gradient-to-br from-background via-background to-primary/5">
        <div className="absolute inset-0 grid-pattern opacity-20"></div>

        <div className="absolute top-10 sm:top-20 left-5 sm:left-10 w-24 sm:w-32 h-24 sm:h-32 bg-primary/10 rounded-full blur-3xl animate-pulse-slow"></div>
        <div
          className="absolute bottom-10 sm:bottom-20 right-5 sm:right-10 w-32 sm:w-40 h-32 sm:h-40 bg-accent/10 rounded-full blur-3xl animate-pulse-slow"
          style={{ animationDelay: "2s" }}
        ></div>
        <div className="absolute top-1/2 left-1/4 w-20 sm:w-24 h-20 sm:h-24 bg-primary/5 rounded-full blur-2xl animate-float"></div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-12 sm:py-16 md:py-20">
          <div className="flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-primary/10 border border-primary/20 mb-4 sm:mb-6 animate-float">
              <Shield className="w-3.5 sm:w-4 h-3.5 sm:h-4 text-primary" />
              <span className="text-xs sm:text-sm font-medium text-foreground">Trusted by 5M+ Investors</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 sm:mb-6 tracking-tight max-w-5xl text-balance leading-tight px-2">
              Invest in <span className="text-primary">Stocks, Mutual Funds</span> & IPOs
            </h1>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-foreground/70 max-w-3xl mb-6 sm:mb-8 md:mb-10 text-pretty px-4 leading-relaxed">
              Zero brokerage on equity delivery trades. Open your free Demat account in minutes and start investing
              today.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto px-4 sm:px-0 mb-8 sm:mb-10 md:mb-12">
              <Button
                size="lg"
                className="min-w-[180px] w-full sm:w-auto text-sm sm:text-base shadow-lg hover:shadow-xl transition-shadow"
                onClick={() => setAuthModalOpen(true)}
              >
                Open Free Account <ArrowRight className="ml-2 h-4 sm:h-5 w-4 sm:w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="min-w-[180px] w-full sm:w-auto bg-transparent text-sm sm:text-base"
                onClick={() => router.push("/products")}
              >
                Explore Products
              </Button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6 mb-10 sm:mb-12 md:mb-16 max-w-4xl w-full px-4">
              {[
                { icon: TrendingUp, label: "Zero Commission", desc: "On delivery trades" },
                { icon: Zap, label: "Instant Setup", desc: "Account in 5 minutes" },
                { icon: Shield, label: "100% Secure", desc: "Bank-grade security" },
                { icon: Users, label: "24/7 Support", desc: "Expert guidance" },
              ].map((feature, i) => (
                <div
                  key={i}
                  className="flex flex-col items-center p-3 sm:p-4 rounded-xl bg-card border border-border/50 hover:border-primary/50 transition-colors group"
                >
                  <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-full bg-primary/10 flex items-center justify-center mb-2 sm:mb-3 group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="w-5 sm:w-6 h-5 sm:h-6 text-primary" />
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-foreground mb-1 text-center leading-tight">
                    {feature.label}
                  </div>
                  <div className="text-[10px] sm:text-xs text-foreground/60 text-center leading-tight">
                    {feature.desc}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 lg:gap-8 max-w-5xl w-full px-4">
              {[
                { value: "5M+", label: "Active Investors" },
                { value: "₹15,000Cr+", label: "Daily Trading Volume" },
                { value: "24/7", label: "Customer Support" },
                { value: "0%", label: "Delivery Brokerage" },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="flex flex-col items-center p-4 sm:p-5 md:p-6 rounded-xl bg-gradient-to-br from-card to-primary/5 border border-border/50"
                >
                  <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-1 sm:mb-2 leading-tight">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm md:text-base text-foreground/70 text-center font-medium leading-tight">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <AuthModal open={authModalOpen} onOpenChange={setAuthModalOpen} />
    </>
  )
}
