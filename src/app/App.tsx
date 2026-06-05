import { useState } from "react";
import { motion } from "motion/react";
import {
  Check,
  ArrowRight,
  Menu,
  X,
  MessageCircle,
  Calendar,
  Mail,
  CreditCard,
  Zap,
} from "lucide-react";

const navigation = [
  { name: "Features", href: "#features" },
  { name: "Pricing", href: "#pricing" },
  { name: "Community", href: "#community" },
  { name: "FAQ", href: "#faq" },
];

const features = [
  {
    name: "Lightning Fast",
    description:
      "Built for speed from the ground up. Experience instant response times and seamless interactions.",
  },
  {
    name: "Simple Integration",
    description:
      "Connect your favorite tools in minutes. No complex setup, no headaches.",
  },
  {
    name: "Always Secure",
    description:
      "Enterprise-grade security with end-to-end encryption and SOC 2 compliance.",
  },
  {
    name: "Works Everywhere",
    description:
      "Native support across all platforms. Web, mobile, and desktop.",
  },
  {
    name: "Smart Automation",
    description:
      "Automate repetitive tasks and focus on what matters most.",
  },
  {
    name: "Real-time Sync",
    description:
      "Stay in sync across all your devices. Changes appear instantly.",
  },
];

const integrations = [
  {
    name: "WhatsApp",
    description: "chat with us",
    href: "https://wa.me/919063206906",
  },
  {
    name: "Discord",
    description: "Community chat",
    href: "https://discord.gg/tNBrPbWax",
  },
  {
    name: "Gmail",
    description: "Email support",
    href: "mailto:sravyakalisetti63@gmail.com",
  },
  {
    name: "Slack",
    description: "Team collaboration",
    href: "https://hoi-qwc9840.slack.com",
  },
];

const pricing = [
  {
    name: "Starter",
    price: "Free",
    description: "Perfect for trying out our platform",
    features: [
      "Up to 3 team members",
      "5GB storage",
      "Basic support",
      "Core features",
    ],
  },
  {
    name: "Pro",
    price: "$29",
    period: "/month",
    description: "For growing teams",
    features: [
      "Unlimited team members",
      "100GB storage",
      "Priority support",
      "Advanced features",
      "API access",
      "Custom integrations",
    ],
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For large organizations",
    features: [
      "Everything in Pro",
      "Unlimited storage",
      "24/7 phone support",
      "Custom contracts",
      "Dedicated account manager",
      "SLA guarantee",
    ],
  },
];

const testimonials = [
  {
    content:
      "This product has completely transformed how our team works. The simplicity and power are unmatched.",
    author: "Sarah Chen",
    role: "CEO, TechCorp",
  },
  {
    content:
      "Finally, a tool that just works. No complicated setup, no learning curve. It's perfect.",
    author: "Michael Park",
    role: "Designer, Studio XYZ",
  },
  {
    content:
      "We tried dozens of alternatives. Nothing comes close to this level of quality and support.",
    author: "Emma Wilson",
    role: "Product Lead, Innovate Inc",
  },
];

const faqs = [
  {
    question: "How does the free trial work?",
    answer:
      "Start using our platform immediately with no credit card required. You'll have full access to all features for 14 days. After the trial, choose a plan that fits your needs or continue with our free tier.",
  },
  {
    question: "Can I change plans later?",
    answer:
      "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately, and we'll prorate any charges accordingly.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit cards, debit cards, and digital wallets through Stripe and Razorpay for our Indian customers.",
  },
  {
    question: "Is my data secure?",
    answer:
      "Absolutely. We use enterprise-grade encryption, regular security audits, and are SOC 2 Type II certified. Your data is always protected.",
  },
  {
    question: "Do you offer refunds?",
    answer:
      "Yes, we offer a 30-day money-back guarantee. If you're not completely satisfied, we'll refund your payment, no questions asked.",
  },
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="bg-white">
      {/* Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-neutral-100">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-black rounded-md flex items-center justify-center">
                <Zap size={18} className="text-white" />
              </div>
              <span className="text-lg font-semibold text-neutral-900">
                Product
              </span>
            </div>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-8">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors"
                >
                  {item.name}
                </a>
              ))}
            </div>

            <div className="hidden md:flex items-center gap-3">
              <a
                href="mailto:example@gmail.com"
                className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors"
              >
                Contact
              </a>
              <a
                href="https://buy.stripe.com/example"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 text-sm bg-black text-white rounded-md hover:bg-neutral-800 transition-colors"
              >
                Get started
              </a>
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X size={20} />
              ) : (
                <Menu size={20} />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-neutral-100 bg-white">
            <div className="px-4 py-4 space-y-3">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="block text-sm text-neutral-600 hover:text-neutral-900"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <a
                href="mailto:example@gmail.com"
                className="block text-sm text-neutral-600 hover:text-neutral-900"
              >
                Contact
              </a>
              <a
                href="https://buy.stripe.com/example"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full px-4 py-2 text-sm bg-black text-white rounded-md text-center"
              >
                Get started
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-neutral-900 mb-6">
              Build better products,
              <br />
              ship faster
            </h1>
            <p className="text-lg sm:text-xl text-neutral-600 mb-10 max-w-2xl mx-auto">
              Everything you need to launch and grow your
              business. Simple, powerful, and built for teams of
              all sizes.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://buy.stripe.com/example"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3 bg-black text-white rounded-md hover:bg-neutral-800 transition-colors text-center inline-flex items-center justify-center gap-2"
              >
                Get started <ArrowRight size={16} />
              </a>
              <a
                href="https://calendly.com/example"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3 border border-neutral-200 text-neutral-900 rounded-md hover:border-neutral-300 transition-colors text-center"
              >
                Schedule a demo
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-16"
          >
            <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-2">
              <div className="aspect-video bg-white rounded border border-neutral-200 flex items-center justify-center">
                <span className="text-neutral-400">
                  Product demo
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-neutral-50"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-semibold text-neutral-900 mb-4">
              Everything you need
            </h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              Powerful features designed to help your team
              collaborate better and ship faster.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 bg-white rounded-lg border border-neutral-200"
              >
                <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                  {feature.name}
                </h3>
                <p className="text-neutral-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Integrations */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-semibold text-neutral-900 mb-4">
              Connect with your tools
            </h2>
            <p className="text-lg text-neutral-600">
              Integrate seamlessly with the apps you already
              use.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {integrations.map((integration) => (
              <a
                key={integration.name}
                href={integration.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-6 bg-white border border-neutral-200 rounded-lg hover:border-neutral-300 transition-all group"
              >
                <div className="font-semibold text-neutral-900 mb-1 group-hover:text-black transition-colors">
                  {integration.name}
                </div>
                <div className="text-sm text-neutral-500">
                  {integration.description}
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Community */}
      <section
        id="community"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-neutral-50"
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-semibold text-neutral-900 mb-4">
            Join our community
          </h2>
          <p className="text-lg text-neutral-600 mb-10">
            Connect with thousands of users, get help, and share
            your experience.
          </p>

          <div className="grid sm:grid-cols-3 gap-4">
            <a
              href="https://discord.gg/example"
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 bg-white border border-neutral-200 rounded-lg hover:border-neutral-300 transition-all group"
            >
              <MessageCircle
                className="mx-auto mb-3 text-neutral-900"
                size={24}
              />
              <div className="font-semibold text-neutral-900 mb-1">
                Discord
              </div>
              <div className="text-sm text-neutral-500">
                Join our server
              </div>
            </a>

            <a
              href="https://t.me/example"
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 bg-white border border-neutral-200 rounded-lg hover:border-neutral-300 transition-all group"
            >
              <MessageCircle
                className="mx-auto mb-3 text-neutral-900"
                size={24}
              />
              <div className="font-semibold text-neutral-900 mb-1">
                Telegram
              </div>
              <div className="text-sm text-neutral-500">
                Follow updates
              </div>
            </a>

            <a
              href="https://wa.me/1234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 bg-white border border-neutral-200 rounded-lg hover:border-neutral-300 transition-all group"
            >
              <MessageCircle
                className="mx-auto mb-3 text-neutral-900"
                size={24}
              />
              <div className="font-semibold text-neutral-900 mb-1">
                WhatsApp
              </div>
              <div className="text-sm text-neutral-500">
                Get support
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section
        id="pricing"
        className="py-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-semibold text-neutral-900 mb-4">
              Simple, transparent pricing
            </h2>
            <p className="text-lg text-neutral-600">
              Choose the plan that's right for you.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricing.map((plan) => (
              <div
                key={plan.name}
                className={`p-8 rounded-lg border ${
                  plan.popular
                    ? "border-neutral-900 bg-neutral-50"
                    : "border-neutral-200 bg-white"
                }`}
              >
                {plan.popular && (
                  <div className="text-xs font-medium text-neutral-900 mb-4">
                    Most popular
                  </div>
                )}
                <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                  {plan.name}
                </h3>
                <div className="mb-1">
                  <span className="text-4xl font-semibold text-neutral-900">
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className="text-neutral-600">
                      {plan.period}
                    </span>
                  )}
                </div>
                <p className="text-sm text-neutral-600 mb-6">
                  {plan.description}
                </p>

                <a
                  href={
                    plan.name === "Enterprise"
                      ? "mailto:example@gmail.com"
                      : "https://buy.stripe.com/example"
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block w-full py-2 px-4 rounded-md text-center mb-6 transition-colors ${
                    plan.popular
                      ? "bg-black text-white hover:bg-neutral-800"
                      : "border border-neutral-200 text-neutral-900 hover:border-neutral-300"
                  }`}
                >
                  {plan.name === "Enterprise"
                    ? "Contact sales"
                    : "Get started"}
                </a>

                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm"
                    >
                      <Check
                        size={16}
                        className="text-neutral-900 mt-0.5 flex-shrink-0"
                      />
                      <span className="text-neutral-600">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-neutral-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-semibold text-neutral-900 mb-4">
              Loved by teams worldwide
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 bg-white border border-neutral-200 rounded-lg"
              >
                <p className="text-neutral-600 mb-4 leading-relaxed">
                  "{testimonial.content}"
                </p>
                <div>
                  <div className="font-semibold text-neutral-900">
                    {testimonial.author}
                  </div>
                  <div className="text-sm text-neutral-500">
                    {testimonial.role}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-semibold text-neutral-900 mb-4">
              Frequently asked questions
            </h2>
          </div>

          <div className="space-y-2">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border border-neutral-200 rounded-lg overflow-hidden"
              >
                <button
                  onClick={() =>
                    setOpenFaq(openFaq === index ? null : index)
                  }
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-neutral-50 transition-colors"
                >
                  <span className="font-medium text-neutral-900">
                    {faq.question}
                  </span>
                  <span className="text-neutral-400">
                    {openFaq === index ? "−" : "+"}
                  </span>
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-4 text-neutral-600 leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-neutral-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-semibold text-neutral-900 mb-4">
            Ready to get started?
          </h2>
          <p className="text-lg text-neutral-600 mb-8">
            Join thousands of teams already using our platform.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://buy.stripe.com/example"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3 bg-black text-white rounded-md hover:bg-neutral-800 transition-colors text-center inline-flex items-center justify-center gap-2"
            >
              Start free trial <ArrowRight size={16} />
            </a>
            <a
              href="https://calendly.com/example"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3 border border-neutral-200 text-neutral-900 rounded-md hover:border-neutral-300 transition-colors text-center"
            >
              Talk to sales
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-neutral-200 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div>
              <h3 className="font-semibold text-neutral-900 mb-4">
                Product
              </h3>
              <ul className="space-y-3">
                <li>
                  <a
                    href="#features"
                    className="text-neutral-600 hover:text-neutral-900 text-sm"
                  >
                    Features
                  </a>
                </li>
                <li>
                  <a
                    href="#pricing"
                    className="text-neutral-600 hover:text-neutral-900 text-sm"
                  >
                    Pricing
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-neutral-600 hover:text-neutral-900 text-sm"
                  >
                    Security
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-neutral-600 hover:text-neutral-900 text-sm"
                  >
                    Roadmap
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-neutral-900 mb-4">
                Company
              </h3>
              <ul className="space-y-3">
                <li>
                  <a
                    href="#"
                    className="text-neutral-600 hover:text-neutral-900 text-sm"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-neutral-600 hover:text-neutral-900 text-sm"
                  >
                    Blog
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-neutral-600 hover:text-neutral-900 text-sm"
                  >
                    Careers
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:example@gmail.com"
                    className="text-neutral-600 hover:text-neutral-900 text-sm"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-neutral-900 mb-4">
                Resources
              </h3>
              <ul className="space-y-3">
                <li>
                  <a
                    href="#"
                    className="text-neutral-600 hover:text-neutral-900 text-sm"
                  >
                    Documentation
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-neutral-600 hover:text-neutral-900 text-sm"
                  >
                    Help Center
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-neutral-600 hover:text-neutral-900 text-sm"
                  >
                    API Reference
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-neutral-600 hover:text-neutral-900 text-sm"
                  >
                    Status
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-neutral-900 mb-4">
                Connect
              </h3>
              <ul className="space-y-3">
                <li>
                  <a
                    href="https://discord.gg/example"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-neutral-600 hover:text-neutral-900 text-sm"
                  >
                    Discord
                  </a>
                </li>
                <li>
                  <a
                    href="https://t.me/example"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-neutral-600 hover:text-neutral-900 text-sm"
                  >
                    Telegram
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/1234567890"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-neutral-600 hover:text-neutral-900 text-sm"
                  >
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a
                    href="https://calendly.com/example"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-neutral-600 hover:text-neutral-900 text-sm"
                  >
                    Schedule Call
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-neutral-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-black rounded flex items-center justify-center">
                <Zap size={14} className="text-white" />
              </div>
              <span className="text-sm text-neutral-600">
                © 2024 Product. All rights reserved.
              </span>
            </div>
            <div className="flex gap-6 text-sm text-neutral-600">
              <a href="#" className="hover:text-neutral-900">
                Privacy
              </a>
              <a href="#" className="hover:text-neutral-900">
                Terms
              </a>
              <a href="#" className="hover:text-neutral-900">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}