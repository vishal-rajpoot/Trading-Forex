"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MessageSquare, Phone, Mail, HelpCircle, Search } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { AuthModal } from "@/components/auth-modal"
import { useState } from "react"

export default function SupportPage() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)

  const contactMethods = [
    {
      icon: MessageSquare,
      title: "Live Chat",
      description: "Chat with our support team",
      action: "Start Chat",
      availability: "Available 24/7",
    },
    {
      icon: Phone,
      title: "Phone Support",
      description: "Call us at 1800-XXX-XXXX",
      action: "Call Now",
      availability: "Mon-Sat, 9 AM - 6 PM",
    },
    {
      icon: Mail,
      title: "Email Support",
      description: "support@tradepro.com",
      action: "Send Email",
      availability: "Response within 24 hours",
    },
  ]

  const faqs = [
    {
      question: "How do I open a trading account?",
      answer:
        "Click on 'Open Account' button, complete the online application form, upload required documents (PAN, Aadhaar, Bank details), and complete video KYC. Your account will be activated within 24 hours.",
    },
    {
      question: "What are the charges for trading?",
      answer:
        "We offer zero brokerage on equity delivery trades. For intraday and F&O, we charge ₹20 per order or 0.03% (whichever is lower). There are no account opening or maintenance charges.",
    },
    {
      question: "How do I add funds to my account?",
      answer:
        "You can add funds instantly through UPI, net banking, or NEFT/RTGS. Go to 'Add Funds' section in your account, select payment method, and transfer the amount.",
    },
    {
      question: "Is my money safe with you?",
      answer:
        "Yes, absolutely. We are SEBI registered and your funds are kept in separate client accounts. We follow all regulatory guidelines and use bank-level security to protect your investments.",
    },
    {
      question: "How do I withdraw my funds?",
      answer:
        "You can withdraw funds to your linked bank account anytime. The withdrawal is processed instantly and the amount is credited within 30 minutes during banking hours.",
    },
    {
      question: "What documents do I need for account opening?",
      answer:
        "You need PAN card, Aadhaar card, cancelled cheque or bank statement, passport size photograph, and income proof. All documents can be uploaded digitally during the online application process.",
    },
  ]

  return (
    <div className="min-h-screen bg-background pt-16">
      {/* Hero Section */}
      <section className="py-8 md:py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-primary/5 to-background">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 md:mb-4 text-balance">
            How Can We <span className="text-primary">Help You?</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6 md:mb-8 text-pretty">
            Get quick answers or reach out to our support team
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input placeholder="Search for help articles..." className="pl-10 h-12 md:h-14 text-base md:text-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-8 md:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 md:mb-8 text-center">Get in Touch</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {contactMethods.map((method, index) => {
              const Icon = method.icon
              return (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <Icon className="h-12 w-12 md:h-16 md:w-16 text-primary mx-auto mb-3 md:mb-4" />
                    <CardTitle className="text-lg md:text-xl">{method.title}</CardTitle>
                    <CardDescription className="text-sm md:text-base">{method.description}</CardDescription>
                    <p className="text-xs md:text-sm text-muted-foreground mt-2">{method.availability}</p>
                  </CardHeader>
                  <CardContent>
                    <Button className="w-full" size="lg" onClick={() => setIsAuthModalOpen(true)}>
                      {method.action}
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-8 md:py-12 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-6 md:mb-8">
            <HelpCircle className="h-12 w-12 md:h-16 md:w-16 text-primary mx-auto mb-3 md:mb-4" />
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2">Frequently Asked Questions</h2>
            <p className="text-sm md:text-base text-muted-foreground">Quick answers to common questions</p>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-sm md:text-base hover:text-primary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-8 md:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-xl md:text-2xl">Still Need Help?</CardTitle>
              <CardDescription className="text-sm md:text-base">
                Send us a message and we'll get back to you soon
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-4 md:space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm md:text-base font-medium">Name</label>
                    <Input placeholder="Your name" className="h-10 md:h-11" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm md:text-base font-medium">Email</label>
                    <Input type="email" placeholder="your@email.com" className="h-10 md:h-11" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm md:text-base font-medium">Subject</label>
                  <Input placeholder="How can we help?" className="h-10 md:h-11" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm md:text-base font-medium">Message</label>
                  <Textarea
                    placeholder="Describe your issue or question..."
                    className="min-h-[120px] md:min-h-[150px] resize-none"
                  />
                </div>
                <Button
                  type="button"
                  size="lg"
                  className="w-full text-base md:text-lg"
                  onClick={() => setIsAuthModalOpen(true)}
                >
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Auth Modal */}
      <AuthModal open={isAuthModalOpen} onOpenChange={setIsAuthModalOpen} />
    </div>
  )
}
