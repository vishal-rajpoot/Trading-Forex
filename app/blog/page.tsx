import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, User } from "lucide-react"

export default function BlogPage() {
  const posts = [
    {
      title: "5 Beginner Mistakes to Avoid When Investing in Stocks",
      excerpt: "Learn about the most common pitfalls new investors face and how to avoid them for better returns.",
      category: "Investment Tips",
      author: "Priya Sharma",
      date: "March 15, 2024",
      readTime: "5 min read",
    },
    {
      title: "Understanding SIP: A Beginner's Guide to Systematic Investment Plans",
      excerpt: "Everything you need to know about SIPs and how they can help you build wealth over time.",
      category: "Mutual Funds",
      author: "Rahul Verma",
      date: "March 12, 2024",
      readTime: "7 min read",
    },
    {
      title: "IPO Investing: Should You Apply for Every IPO?",
      excerpt: "A comprehensive guide on evaluating IPOs and making smart investment decisions.",
      category: "IPO",
      author: "Amit Patel",
      date: "March 10, 2024",
      readTime: "6 min read",
    },
    {
      title: "Tax Saving Investments: ELSS vs PPF vs NPS",
      excerpt: "Compare different tax-saving investment options and find what works best for you.",
      category: "Tax Planning",
      author: "Sneha Reddy",
      date: "March 8, 2024",
      readTime: "8 min read",
    },
    {
      title: "How to Read a Company's Balance Sheet",
      excerpt: "Master the fundamentals of financial statement analysis to make informed investment decisions.",
      category: "Education",
      author: "Vikram Singh",
      date: "March 5, 2024",
      readTime: "10 min read",
    },
    {
      title: "Dividend Stocks: Building Passive Income Through Investing",
      excerpt: "Discover how to create a steady income stream through dividend-paying stocks.",
      category: "Dividend Investing",
      author: "Priya Sharma",
      date: "March 3, 2024",
      readTime: "6 min read",
    },
  ]

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-24 md:pt-32 pb-12 md:pb-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8 md:mb-12">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4">Investment Blog</h1>
            <p className="text-base md:text-lg text-muted-foreground">
              Learn about stocks, mutual funds, trading strategies, and financial planning
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {posts.map((post, index) => (
              <Card key={index} className="border-border/50 hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <Badge variant="secondary" className="w-fit mb-2 text-xs">
                    {post.category}
                  </Badge>
                  <CardTitle className="text-lg md:text-xl leading-tight">{post.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm md:text-base text-muted-foreground mb-4 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex flex-col gap-2 text-xs md:text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <User className="w-3 h-3 md:w-4 md:h-4" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 md:w-4 md:h-4" />
                        {post.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 md:w-4 md:h-4" />
                        {post.readTime}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
