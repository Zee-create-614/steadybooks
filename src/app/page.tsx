"use client";

import { useState } from "react";

const CheckIcon = () => (
  <svg className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);

const ShieldIcon = () => (
  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
  </svg>
);

export default function Home() {
  const [formData, setFormData] = useState({ name: "", email: "", businessType: "", transactionVolume: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", businessType: "", transactionVolume: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const scrollToSignup = () => {
    document.getElementById("signup")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <span className="text-xl font-semibold text-gray-900">Steadybooks</span>
          </div>
          <button onClick={scrollToSignup} className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer">
            Join the Beta
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-50/50 to-white"></div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-16 sm:pt-24 pb-16">
          <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
              Now accepting beta signups
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 tracking-tight leading-tight">
              Bookkeeping that gets<br />
              <span className="text-blue-600">the trades.</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              AI-powered bookkeeping built for contractors, plumbers, electricians, and home service businesses. 
              Everything you loved about Bench — faster, smarter, and half the price.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button onClick={scrollToSignup} className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-8 py-3.5 rounded-xl text-lg font-semibold transition-colors shadow-lg shadow-blue-600/20 cursor-pointer">
                Get Started — $199/mo
              </button>
              <a href="#features" className="text-gray-600 hover:text-gray-900 font-medium flex items-center gap-1 transition-colors">
                See what&apos;s included
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </a>
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-gray-500">
              <span className="flex items-center gap-1.5"><CheckIcon /> Money-back guarantee</span>
              <span className="flex items-center gap-1.5"><CheckIcon /> Cancel anytime</span>
              <span className="flex items-center gap-1.5"><CheckIcon /> No contracts</span>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="border-y border-gray-100 bg-gray-50/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { num: "$199", label: "Flat monthly rate" },
              { num: "100%", label: "Money-back guarantee" },
              { num: "0", label: "Hidden fees or contracts" },
              { num: "24/7", label: "AI-powered availability" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-2xl sm:text-3xl font-bold text-blue-600">{s.num}</div>
                <div className="text-sm text-gray-600 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Everything you need. Nothing you don&apos;t.</h2>
            <p className="mt-4 text-gray-600 text-lg">Full-service bookkeeping powered by AI, backed by real humans. Built specifically for trades and home service businesses.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: "👤", title: "Dedicated Bookkeeper", desc: "A real person assigned to your account who knows your business inside and out." },
              { icon: "📊", title: "Monthly Financial Statements", desc: "Income statements, balance sheets, and cash flow statements — delivered on time, every month." },
              { icon: "🧾", title: "Receipt & Expense Categorization", desc: "AI-powered categorization that learns your business. Snap a photo, we handle the rest." },
              { icon: "🏦", title: "Bank Reconciliation", desc: "Every transaction matched and verified. Your books always balance, down to the penny." },
              { icon: "📋", title: "Tax-Ready Books", desc: "Year-round tax preparation so you're always ready. No scrambling at tax time." },
              { icon: "📦", title: "Year-End Tax Package", desc: "Everything your CPA needs, neatly packaged and delivered before the deadline." },
              { icon: "🔄", title: "Catch-Up Bookkeeping", desc: "Behind on your books? We'll get you current — included in your plan at no extra cost." },
              { icon: "🤖", title: "AI + Human Oversight", desc: "AI handles the heavy lifting. Humans review everything. Faster and more accurate than either alone." },
              { icon: "🔧", title: "Built for the Trades", desc: "We understand job costing, materials tracking, subcontractor payments, and seasonal cash flow." },
            ].map((f) => (
              <div key={f.title} className="bg-white border border-gray-100 rounded-xl p-6 hover:shadow-md hover:border-gray-200 transition-all">
                <div className="text-2xl mb-3">{f.icon}</div>
                <h3 className="font-semibold text-gray-900 text-lg">{f.title}</h3>
                <p className="mt-2 text-gray-600 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="py-16 sm:py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Bench closed. We picked up where they left off.</h2>
            <p className="mt-4 text-gray-600 text-lg">Same great service. Better technology. Lower price.</p>
          </div>
          <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
            <div className="grid grid-cols-3 bg-gray-50 border-b border-gray-200">
              <div className="p-4 sm:p-6 text-sm font-semibold text-gray-500">Feature</div>
              <div className="p-4 sm:p-6 text-center">
                <div className="text-sm text-gray-400 line-through">Bench</div>
                <div className="text-lg font-bold text-gray-400">$299+/mo</div>
              </div>
              <div className="p-4 sm:p-6 text-center bg-blue-50 border-l border-blue-100">
                <div className="text-sm font-semibold text-blue-600">Steadybooks</div>
                <div className="text-lg font-bold text-blue-600">$199/mo</div>
              </div>
            </div>
            {[
              "Dedicated bookkeeper",
              "Monthly financial statements",
              "Tax-ready books",
              "Receipt categorization",
              "Bank reconciliation",
              "Year-end tax package",
              "Catch-up bookkeeping",
              "AI-powered automation",
              "Built for trades",
              "Cancel anytime (prorated)",
              "Money-back guarantee",
              "Keep your data forever",
            ].map((feature, i) => (
              <div key={feature} className={`grid grid-cols-3 ${i % 2 === 0 ? "" : "bg-gray-50/50"} border-b border-gray-100 last:border-0`}>
                <div className="p-4 sm:px-6 text-sm text-gray-700">{feature}</div>
                <div className="p-4 text-center">
                  {i < 6 ? (
                    <span className="text-gray-400">✓</span>
                  ) : (
                    <span className="text-gray-300">✗</span>
                  )}
                </div>
                <div className="p-4 text-center bg-blue-50/50 border-l border-blue-50">
                  <span className="text-emerald-500 font-bold">✓</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Guarantees */}
      <section className="py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Zero risk. Seriously.</h2>
            <p className="mt-4 text-gray-600 text-lg">We believe in earning your trust every single month.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: "💰", title: "Money-Back Guarantee", desc: "Not satisfied? Full refund, no questions asked. We stand behind our work." },
              { icon: "🚪", title: "Cancel Anytime", desc: "Prorated to the day. No contracts, no cancellation fees, no guilt trips." },
              { icon: "📁", title: "Your Data Is Yours", desc: "Export everything anytime. Your files, your records — always accessible, always yours." },
              { icon: "🔒", title: "Bank-Level Security", desc: "256-bit encryption. SOC 2 compliant infrastructure. Your financial data is safe with us." },
            ].map((g) => (
              <div key={g.title} className="text-center p-6">
                <div className="text-3xl mb-3">{g.icon}</div>
                <h3 className="font-semibold text-gray-900">{g.title}</h3>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">{g.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16 sm:py-24 bg-gray-50">
        <div className="max-w-xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Simple, honest pricing.</h2>
            <p className="mt-4 text-gray-600 text-lg">One plan. Everything included. No surprises on your bill.</p>
          </div>
          <div className="bg-white rounded-2xl border-2 border-blue-600 p-8 shadow-xl shadow-blue-600/5">
            <div className="text-center">
              <div className="text-sm font-semibold text-blue-600 uppercase tracking-wider">Everything Plan</div>
              <div className="mt-4 flex items-baseline justify-center gap-1">
                <span className="text-5xl font-bold text-gray-900">$199</span>
                <span className="text-gray-500">/month</span>
              </div>
              <p className="mt-2 text-gray-500 text-sm">Flat rate. No hidden fees.</p>
            </div>
            <div className="mt-8 space-y-3">
              {[
                "Dedicated bookkeeper",
                "Monthly financial statements",
                "Tax-ready books year-round",
                "Receipt & expense categorization",
                "Bank reconciliation",
                "Year-end tax package",
                "Catch-up bookkeeping included",
                "AI-powered + human oversight",
                "Cancel anytime — prorated to the day",
                "Money-back guarantee",
                "Your data is always exportable",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckIcon />
                  <span className="text-sm text-gray-700">{item}</span>
                </div>
              ))}
            </div>
            <button onClick={scrollToSignup} className="mt-8 w-full bg-blue-600 hover:bg-blue-700 text-white py-3.5 rounded-xl font-semibold transition-colors shadow-lg shadow-blue-600/20 cursor-pointer">
              Join the Beta
            </button>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-12">Frequently asked questions</h2>
          <div className="space-y-6">
            {[
              { q: "Is my financial data safe?", a: "Absolutely. We use bank-level 256-bit encryption and store your data on SOC 2 compliant infrastructure. We never sell or share your data. Your information is yours — always." },
              { q: "Can I really cancel anytime?", a: "Yes. No contracts, no cancellation fees, no hoops to jump through. Cancel with one click and we'll prorate your bill to the exact day. We'll even help you transition your books." },
              { q: "What if I'm not satisfied?", a: "We offer a full money-back guarantee. If you're not happy with our service for any reason, we'll refund you — no questions asked. We'd rather earn your trust than hold you hostage." },
              { q: "What happens to my data if I cancel?", a: "Your data is always yours. You can export everything at any time — during your subscription or after. We'll keep your files accessible for 90 days after cancellation, and you can download everything." },
              { q: "How is this different from Bench?", a: "We offer everything Bench did — dedicated bookkeeper, monthly statements, tax-ready books, receipt categorization, bank reconciliation, and year-end tax packages. But we're powered by AI with human oversight, making us faster, more accurate, and $100+/mo cheaper." },
              { q: "Do you understand my type of business?", a: "We're built specifically for trades and home services. We understand job costing, materials tracking, subcontractor payments, equipment depreciation, seasonal cash flow, and the unique financial challenges of running a contracting business." },
              { q: "What's the catch with $199/mo?", a: "No catch. AI lets us automate the repetitive work that traditional bookkeepers charge $300+/mo for. Our human team focuses on the judgment calls and quality assurance. You get better service for less." },
              { q: "I'm behind on my books. Can you help?", a: "Yes! Catch-up bookkeeping is included in your plan at no extra cost. Whether you're 3 months or 3 years behind, we'll get you current." },
            ].map((faq) => (
              <details key={faq.q} className="group border border-gray-200 rounded-xl">
                <summary className="flex items-center justify-between p-5 cursor-pointer list-none font-medium text-gray-900 hover:text-blue-600 transition-colors">
                  {faq.q}
                  <svg className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform flex-shrink-0 ml-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </summary>
                <div className="px-5 pb-5 text-gray-600 text-sm leading-relaxed">{faq.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Signup Form */}
      <section id="signup" className="py-16 sm:py-24 bg-blue-600">
        <div className="max-w-xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">Ready to simplify your books?</h2>
            <p className="mt-4 text-blue-100 text-lg">Join the beta and be among the first to experience smarter bookkeeping.</p>
          </div>
          {status === "success" ? (
            <div className="bg-white rounded-2xl p-8 text-center">
              <div className="text-4xl mb-4">🎉</div>
              <h3 className="text-xl font-bold text-gray-900">You&apos;re on the list!</h3>
              <p className="mt-2 text-gray-600">We&apos;ll be in touch soon with your beta access. Thanks for trusting us with your books.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 sm:p-8 shadow-2xl">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-gray-900"
                    placeholder="John Smith"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-gray-900"
                    placeholder="john@smithplumbing.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Business Type</label>
                  <select
                    value={formData.businessType}
                    onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-gray-900 bg-white"
                  >
                    <option value="">Select your trade...</option>
                    <option>Plumbing</option>
                    <option>Electrical</option>
                    <option>HVAC</option>
                    <option>General Contracting</option>
                    <option>Landscaping</option>
                    <option>Roofing</option>
                    <option>Painting</option>
                    <option>Cleaning Services</option>
                    <option>Handyman</option>
                    <option>Other Home Services</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Monthly Transactions <span className="text-gray-400">(optional)</span></label>
                  <select
                    value={formData.transactionVolume}
                    onChange={(e) => setFormData({ ...formData, transactionVolume: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-gray-900 bg-white"
                  >
                    <option value="">Select range...</option>
                    <option>Less than 50</option>
                    <option>50 - 150</option>
                    <option>150 - 300</option>
                    <option>300 - 500</option>
                    <option>500+</option>
                  </select>
                </div>
              </div>
              <button
                type="submit"
                disabled={status === "loading"}
                className="mt-6 w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white py-3.5 rounded-xl font-semibold transition-colors cursor-pointer"
              >
                {status === "loading" ? "Joining..." : "Join the Beta — It's Free"}
              </button>
              {status === "error" && (
                <p className="mt-3 text-red-600 text-sm text-center">Something went wrong. Please try again.</p>
              )}
              <p className="mt-4 text-xs text-gray-500 text-center">No credit card required. We&apos;ll reach out when your beta spot is ready.</p>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <span className="text-white font-semibold">Steadybooks</span>
            </div>
            <div className="flex items-center gap-1 text-sm">
              <ShieldIcon />
              <span>Your data is encrypted and secure</span>
            </div>
            <div className="text-sm">© 2026 Steadybooks. All rights reserved.</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
