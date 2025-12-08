import { Navbar } from "@/components/navbar"

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-24 md:pt-32 pb-12 md:pb-20 px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 md:mb-8">Privacy Policy</h1>

          <div className="prose prose-sm md:prose-base max-w-none">
            <p className="text-muted-foreground mb-6">Last updated: March 15, 2024</p>

            <h2 className="text-xl md:text-2xl font-bold mt-8 mb-4">1. Information We Collect</h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              We collect information you provide directly to us, such as when you create an account, place orders, or
              communicate with us. This includes your name, email address, phone number, PAN card details, bank account
              information, and other KYC documents.
            </p>

            <h2 className="text-xl md:text-2xl font-bold mt-8 mb-4">2. How We Use Your Information</h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              We use the information we collect to provide, maintain, and improve our services, process your
              transactions, send you technical notices and support messages, and comply with regulatory requirements
              including SEBI guidelines.
            </p>

            <h2 className="text-xl md:text-2xl font-bold mt-8 mb-4">3. Information Sharing</h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              We share your information with stock exchanges, depositories (NSDL/CDSL), banks, and regulatory
              authorities as required for trading operations and compliance. We do not sell your personal information to
              third parties.
            </p>

            <h2 className="text-xl md:text-2xl font-bold mt-8 mb-4">4. Data Security</h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              We implement industry-standard security measures to protect your personal information. All sensitive data
              is encrypted using SSL/TLS protocols and stored securely.
            </p>

            <h2 className="text-xl md:text-2xl font-bold mt-8 mb-4">5. Your Rights</h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              You have the right to access, update, or delete your personal information. You can manage your account
              settings or contact our support team for assistance.
            </p>

            <h2 className="text-xl md:text-2xl font-bold mt-8 mb-4">6. Cookies</h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              We use cookies and similar technologies to improve your experience, analyze usage patterns, and deliver
              personalized content. You can control cookies through your browser settings.
            </p>

            <h2 className="text-xl md:text-2xl font-bold mt-8 mb-4">7. Contact Us</h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              If you have questions about this Privacy Policy, please contact us at privacy@tradeindia.com
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
