import { Navbar } from "@/components/navbar"
import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, Shield, Users, Award, Target, Zap } from "lucide-react"

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-24 md:pt-32 pb-12 md:pb-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6">About TradeIndia</h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Empowering millions of Indians to invest confidently in stocks, mutual funds, and IPOs with zero
              commission trading.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 md:gap-12 mb-16 md:mb-24">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6">Our Mission</h2>
              <p className="text-base md:text-lg text-muted-foreground mb-4 leading-relaxed">
                To democratize investing in India by making it accessible, affordable, and easy for everyone. We believe
                that financial freedom should be available to all Indians, not just the wealthy.
              </p>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                With zero commission, intuitive technology, and comprehensive educational resources, we're building
                India's most trusted investment platform.
              </p>
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6">Our Vision</h2>
              <p className="text-base md:text-lg text-muted-foreground mb-4 leading-relaxed">
                To become India's preferred investment platform, serving 50 million+ investors by 2030 and helping them
                achieve their financial goals.
              </p>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                We envision a future where every Indian can participate in wealth creation through smart investing and
                financial literacy.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-16 md:mb-24">
            {[
              {
                icon: TrendingUp,
                title: "5M+ Investors",
                description: "Trust us with their investments",
              },
              {
                icon: Shield,
                title: "SEBI Registered",
                description: "Fully regulated broker in India",
              },
              {
                icon: Users,
                title: "24/7 Support",
                description: "Always here to help you",
              },
              {
                icon: Award,
                title: "Industry Leader",
                description: "Award-winning platform",
              },
              {
                icon: Target,
                title: "₹0 Commission",
                description: "On equity delivery trades",
              },
              {
                icon: Zap,
                title: "Instant Deposits",
                description: "Start trading immediately",
              },
            ].map((stat, index) => (
              <Card key={index} className="border-border/50">
                <CardContent className="p-4 md:p-6">
                  <stat.icon className="w-8 h-8 md:w-10 md:h-10 text-primary mb-3 md:mb-4" />
                  <h3 className="text-lg md:text-xl font-bold mb-1 md:mb-2">{stat.title}</h3>
                  <p className="text-sm md:text-base text-muted-foreground">{stat.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="bg-muted/30 rounded-2xl p-6 md:p-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6">Our Values</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 text-left">
              {[
                {
                  title: "Transparency",
                  description: "No hidden charges, clear pricing",
                },
                {
                  title: "Innovation",
                  description: "Cutting-edge trading technology",
                },
                {
                  title: "Education",
                  description: "Empowering through knowledge",
                },
                {
                  title: "Trust",
                  description: "Security and reliability first",
                },
              ].map((value, index) => (
                <div key={index}>
                  <h3 className="text-lg md:text-xl font-bold mb-2">{value.title}</h3>
                  <p className="text-sm md:text-base text-muted-foreground">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
