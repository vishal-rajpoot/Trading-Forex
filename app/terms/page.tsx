import { Navbar } from "@/components/navbar"

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-24 md:pt-32 pb-12 md:pb-20 px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 md:mb-8">Terms of Service</h1>

          <div className="prose prose-sm md:prose-base max-w-none">
            <p className="text-muted-foreground mb-6">Last updated: March 15, 2024</p>

            <h2 className="text-xl md:text-2xl font-bold mt-8 mb-4">1. Acceptance of Terms</h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              By accessing and using TradeIndia's services, you accept and agree to be bound by the terms and provisions
              of this agreement. If you do not agree to these terms, please do not use our services.
            </p>

            <h2 className="text-xl md:text-2xl font-bold mt-8 mb-4">2. Trading Services</h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              TradeIndia provides an online platform for trading in stocks, mutual funds, IPOs, and derivatives. We act
              as an intermediary between you and the stock exchanges (NSE, BSE).
            </p>

            <h2 className="text-xl md:text-2xl font-bold mt-8 mb-4">3. Account Registration</h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              To use our services, you must register for an account. You agree to provide accurate, current, and
              complete information during the registration process and to update such information to keep it accurate,
              current, and complete.
            </p>

            <h2 className="text-xl md:text-2xl font-bold mt-8 mb-4">4. Risk Disclosure</h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Trading in securities involves risks. You should carefully consider whether trading is appropriate for you
              in light of your experience, objectives, financial resources, and other relevant circumstances.
            </p>

            <h2 className="text-xl md:text-2xl font-bold mt-8 mb-4">5. Fees and Charges</h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Our fee structure is transparent and available on our pricing page. We reserve the right to modify our
              fees with prior notice to users.
            </p>

            <h2 className="text-xl md:text-2xl font-bold mt-8 mb-4">6. Limitation of Liability</h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              TradeIndia shall not be liable for any direct, indirect, incidental, special, or consequential damages
              arising from the use of our services or inability to use our services.
            </p>

            <h2 className="text-xl md:text-2xl font-bold mt-8 mb-4">7. Contact Information</h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              For questions about these Terms of Service, please contact us at legal@tradeindia.com
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
