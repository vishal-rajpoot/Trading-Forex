"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { useState } from "react"
import AuthModal from "@/components/auth-modal"

export default function CtaSection() {
  const [authModalOpen, setAuthModalOpen] = useState(false)

  return (
    <>
      <section className="py-20 px-4 md:px-8 relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0 grid-pattern opacity-10"></div>

        <div className="max-w-5xl mx-auto relative z-10">
          <div className="text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight text-balance">
              Ready to Start Your Investment Journey?
            </h2>
            <p className="text-xl text-foreground/70 max-w-3xl mx-auto mb-10 text-pretty">
              Join millions of Indians who trust TradePro for their investment needs. Open your free Demat account in
              just 5 minutes.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="min-w-[160px]" onClick={() => setAuthModalOpen(true)}>
                Get Started Now
              </Button>
              <Button size="lg" variant="outline" className="min-w-[160px] bg-transparent">
                Explore Products <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>

            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
              {[
                { label: "Account Opening", value: "100% Free" },
                { label: "Delivery Trading", value: "₹0 Brokerage" },
                { label: "Account Setup", value: "5 Minutes" },
                { label: "Customer Support", value: "24/7 Available" },
              ].map((stat, i) => (
                <div key={i} className="flex flex-col items-center">
                  <div className="text-sm text-muted-foreground mb-1">{stat.label}</div>
                  <div className="text-lg font-bold text-foreground">{stat.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <AuthModal open={authModalOpen} onOpenChange={setAuthModalOpen} />
    </>
  )
}
