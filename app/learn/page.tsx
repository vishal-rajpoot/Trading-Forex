import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Video, FileText, Award, TrendingUp, PieChart } from "lucide-react"

export default function LearnPage() {
  const courses = [
    {
      title: "Stock Market Basics",
      description: "Learn the fundamentals of stock market investing",
      duration: "2 hours",
      lessons: 12,
      level: "Beginner",
      icon: BookOpen,
    },
    {
      title: "Technical Analysis",
      description: "Master chart patterns and technical indicators",
      duration: "4 hours",
      lessons: 20,
      level: "Intermediate",
      icon: TrendingUp,
    },
    {
      title: "Mutual Fund Investing",
      description: "Build wealth with systematic investment plans",
      duration: "1.5 hours",
      lessons: 8,
      level: "Beginner",
      icon: PieChart,
    },
    {
      title: "Options Trading Strategies",
      description: "Advanced options strategies for experienced traders",
      duration: "5 hours",
      lessons: 25,
      level: "Advanced",
      icon: Award,
    },
  ]

  const resources = [
    {
      title: "Market News & Analysis",
      description: "Daily market updates and expert analysis",
      icon: FileText,
      type: "Articles",
    },
    {
      title: "Video Tutorials",
      description: "Step-by-step video guides for all levels",
      icon: Video,
      type: "Videos",
    },
    {
      title: "Webinars",
      description: "Live sessions with market experts",
      icon: Award,
      type: "Live",
    },
  ]

  const topics = [
    "Stock Market Basics",
    "Technical Analysis",
    "Fundamental Analysis",
    "Mutual Funds",
    "IPO Investing",
    "F&O Trading",
    "Portfolio Management",
    "Tax Planning",
  ]

  return (
    <div className="min-h-screen bg-background pt-16">
      {/* Hero Section */}
      <section className="py-8 md:py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-primary/5 to-background">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 md:mb-4 text-balance">
            Learn to <span className="text-primary">Invest Smarter</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6 md:mb-8 max-w-3xl mx-auto text-pretty">
            Free courses, tutorials, and resources to help you become a better investor
          </p>
        </div>
      </section>

      {/* Courses */}
      <section className="py-8 md:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 md:mb-6">Popular Courses</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {courses.map((course, index) => {
              const Icon = course.icon
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow flex flex-col">
                  <CardHeader className="flex-1">
                    <div className="p-3 bg-primary/10 rounded-lg w-fit mb-3 md:mb-4">
                      <Icon className="h-6 w-6 md:h-8 md:w-8 text-primary" />
                    </div>
                    <Badge variant="secondary" className="w-fit mb-2 text-xs">
                      {course.level}
                    </Badge>
                    <CardTitle className="text-lg md:text-xl">{course.title}</CardTitle>
                    <CardDescription className="text-sm md:text-base">{course.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3 md:space-y-4">
                    <div className="flex items-center justify-between text-xs md:text-sm text-muted-foreground">
                      <span>{course.lessons} lessons</span>
                      <span>{course.duration}</span>
                    </div>
                    <Button className="w-full" size="sm">
                      Start Learning
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Resources */}
      <section className="py-8 md:py-12 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 md:mb-8 text-center">Learning Resources</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {resources.map((resource, index) => {
              const Icon = resource.icon
              return (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <Icon className="h-12 w-12 md:h-16 md:w-16 text-primary mx-auto mb-3 md:mb-4" />
                    <Badge variant="outline" className="mx-auto mb-2 text-xs">
                      {resource.type}
                    </Badge>
                    <CardTitle className="text-lg md:text-xl">{resource.title}</CardTitle>
                    <CardDescription className="text-sm md:text-base">{resource.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="outline" className="w-full bg-transparent">
                      Explore
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Topics */}
      <section className="py-8 md:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 md:mb-6">Browse by Topic</h2>
          <div className="flex flex-wrap gap-2 md:gap-3">
            {topics.map((topic, index) => (
              <Button key={index} variant="outline" size="lg" className="text-sm md:text-base bg-transparent">
                {topic}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <Card className="bg-primary text-primary-foreground">
            <CardContent className="py-8 md:py-12 px-4 md:px-6">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-4 text-balance">
                Start Your Learning Journey
              </h2>
              <p className="text-base md:text-lg mb-6 md:mb-8 opacity-90 text-pretty">
                Join thousands of learners and build your investment knowledge
              </p>
              <Button size="lg" variant="secondary" className="text-base md:text-lg px-6 md:px-8">
                Browse All Courses
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
