import { Navbar } from "@/components/navbar"

export default function CookiesPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-24 md:pt-32 pb-12 md:pb-20 px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 md:mb-8">Cookie Policy</h1>

          <div className="prose prose-sm md:prose-base max-w-none">
            <p className="text-muted-foreground mb-6">Last updated: March 15, 2024</p>

            <h2 className="text-xl md:text-2xl font-bold mt-8 mb-4">What Are Cookies?</h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Cookies are small text files that are placed on your device when you visit our website. They help us
              provide you with a better experience by remembering your preferences and understanding how you use our
              platform.
            </p>

            <h2 className="text-xl md:text-2xl font-bold mt-8 mb-4">Types of Cookies We Use</h2>

            <h3 className="text-lg md:text-xl font-semibold mt-6 mb-3">Essential Cookies</h3>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              These cookies are necessary for the website to function properly. They enable core functionality such as
              security, network management, and accessibility.
            </p>

            <h3 className="text-lg md:text-xl font-semibold mt-6 mb-3">Performance Cookies</h3>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              These cookies help us understand how visitors interact with our website by collecting and reporting
              information anonymously. This helps us improve our platform.
            </p>

            <h3 className="text-lg md:text-xl font-semibold mt-6 mb-3">Functional Cookies</h3>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              These cookies remember your preferences and choices to provide you with a more personalized experience.
            </p>

            <h3 className="text-lg md:text-xl font-semibold mt-6 mb-3">Targeting Cookies</h3>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              These cookies track your browsing habits to deliver advertisements more relevant to you and your
              interests.
            </p>

            <h2 className="text-xl md:text-2xl font-bold mt-8 mb-4">Managing Cookies</h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              You can control and manage cookies in your browser settings. However, please note that disabling cookies
              may affect the functionality of our website and your user experience.
            </p>

            <h2 className="text-xl md:text-2xl font-bold mt-8 mb-4">Third-Party Cookies</h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              We may use third-party services such as Google Analytics that place cookies on your device. These third
              parties have their own privacy policies and cookie policies.
            </p>

            <h2 className="text-xl md:text-2xl font-bold mt-8 mb-4">Updates to This Policy</h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              We may update this Cookie Policy from time to time. Any changes will be posted on this page with an
              updated revision date.
            </p>

            <h2 className="text-xl md:text-2xl font-bold mt-8 mb-4">Contact Us</h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              If you have questions about our use of cookies, please contact us at privacy@tradeindia.com
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
