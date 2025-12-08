"use client"
import { Card, CardContent } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { HelpCircle } from "lucide-react"

const faqItems = [
  {
    question: "How do I open a Demat account?",
    answer:
      "Opening a Demat account is simple and paperless. Click on 'Open Free Account', fill in your basic details, complete KYC verification using Aadhaar and PAN, and your account will be activated within minutes. You can start investing immediately after account activation.",
  },
  {
    question: "What are the charges for trading?",
    answer:
      "We offer zero brokerage on equity delivery trades. For intraday trading, we charge a flat ₹20 per executed order. Mutual fund investments are completely free with zero commission. Additional charges include GST, STT, exchange transaction charges, and SEBI turnover fees as per regulatory norms.",
  },
  {
    question: "What can I invest in?",
    answer:
      "Our platform supports a wide range of investment options including Stocks (NSE & BSE), Mutual Funds, IPOs, F&O (Futures & Options), ETFs, Bonds, and Government Securities. You can build a diversified portfolio across asset classes based on your investment goals.",
  },
  {
    question: "Is my money safe?",
    answer:
      "Yes, your investments are completely safe. We are SEBI registered and regulated. Your securities are held in your Demat account with CDSL/NSDL. Funds are kept in segregated bank accounts. We also provide insurance coverage on your holdings for added security.",
  },
  {
    question: "What is the minimum investment amount?",
    answer:
      "You can start investing with as little as ₹100 in mutual funds through SIP. For stocks, you need to buy at least one share, so the minimum investment varies by stock price. There's no minimum balance requirement to maintain your Demat account.",
  },
  {
    question: "How do I withdraw my profits?",
    answer:
      "Withdrawals are processed instantly to your linked bank account. Simply sell your holdings, and the funds will be credited to your trading account. You can then transfer the amount to your bank account, which typically reflects within a few hours on business days.",
  },
  {
    question: "Do you provide investment guidance?",
    answer:
      "Yes, we provide AI-powered stock recommendations, market insights, and educational resources to help you make informed decisions. However, final investment decisions rest with you. We also have a dedicated customer support team available 24/7 to assist with any queries.",
  },
  {
    question: "What documents are needed for KYC?",
    answer:
      "For KYC verification, you need your PAN card (mandatory), Aadhaar card for address proof and e-verification, a cancelled cheque or bank statement for bank account verification, and a recent photograph. The entire process can be completed online through DigiLocker integration.",
  },
]

export default function FaqSection() {
  return (
    <section className="py-16 px-4 md:px-8 bg-muted/5">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <div className="flex justify-center mb-4">
            <HelpCircle className="h-10 w-10 text-primary" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-foreground/70 max-w-2xl mx-auto">
            Everything you need to know about investing with TradePro
          </p>
        </div>

        <Card className="bg-card border border-border">
          <CardContent className="pt-6">
            <Accordion type="single" collapsible className="w-full">
              {faqItems.map((item, i) => (
                <AccordionItem key={i} value={`item-${i}`}>
                  <AccordionTrigger className="text-left font-medium">{item.question}</AccordionTrigger>
                  <AccordionContent className="text-foreground/70">{item.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
