export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 font-sans">
      {/* Nav */}
      <nav className="border-b border-zinc-100 dark:border-zinc-800 px-8 py-4 flex items-center justify-between max-w-5xl mx-auto">
        <span className="font-semibold text-zinc-900 dark:text-white text-lg">Acme</span>
        <div className="flex gap-6 text-sm text-zinc-500 dark:text-zinc-400">
          <a href="#features" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Features</a>
          <a href="#pricing" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Pricing</a>
          <a href="#faq" className="hover:text-zinc-900 dark:hover:text-white transition-colors">FAQ</a>
        </div>
        <a
          href="#"
          className="rounded-full bg-zinc-900 dark:bg-white px-4 py-2 text-sm font-medium text-white dark:text-zinc-900 hover:bg-zinc-700 dark:hover:bg-zinc-200 transition-colors"
        >
          Get started
        </a>
      </nav>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-8 pt-24 pb-20 text-center">
        <span className="inline-block rounded-full border border-zinc-200 dark:border-zinc-700 px-3 py-1 text-xs text-zinc-500 dark:text-zinc-400 mb-6">
          Now in public beta
        </span>
        <h1 className="text-5xl font-bold tracking-tight text-zinc-900 dark:text-white leading-tight mb-6 max-w-2xl mx-auto">
          Build faster, ship with confidence
        </h1>
        <p className="text-xl text-zinc-500 dark:text-zinc-400 max-w-xl mx-auto mb-10">
          Acme gives your team the tools to move quickly without breaking things. From idea to production in minutes.
        </p>
        <div className="flex gap-3 justify-center">
          <a
            href="#"
            className="rounded-full bg-zinc-900 dark:bg-white px-6 py-3 text-sm font-medium text-white dark:text-zinc-900 hover:bg-zinc-700 dark:hover:bg-zinc-200 transition-colors"
          >
            Start for free
          </a>
          <a
            href="#"
            className="rounded-full border border-zinc-200 dark:border-zinc-700 px-6 py-3 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors"
          >
            View demo
          </a>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900">
        <div className="max-w-5xl mx-auto px-8 py-12 grid grid-cols-3 gap-8 text-center">
          {[
            { value: "10k+", label: "Teams using Acme" },
            { value: "99.9%", label: "Uptime SLA" },
            { value: "< 50ms", label: "Median latency" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="text-3xl font-bold text-zinc-900 dark:text-white">{stat.value}</p>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-5xl mx-auto px-8 py-24">
        <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-3 text-center">Everything you need</h2>
        <p className="text-zinc-500 dark:text-zinc-400 text-center mb-16 max-w-md mx-auto">
          A complete platform designed to handle the complexity so you can focus on what matters.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {[
            {
              icon: "⚡",
              title: "Blazing fast deploys",
              desc: "Push your code and go live in seconds with our global edge network.",
            },
            {
              icon: "🔒",
              title: "Built-in security",
              desc: "Automatic HTTPS, secret management, and role-based access out of the box.",
            },
            {
              icon: "📊",
              title: "Real-time analytics",
              desc: "Understand your users with live dashboards and actionable insights.",
            },
            {
              icon: "🔄",
              title: "CI/CD pipelines",
              desc: "Connect your repo and let Acme handle testing, staging, and production.",
            },
            {
              icon: "🌍",
              title: "Global CDN",
              desc: "Serve assets from 200+ edge locations for lightning-fast load times.",
            },
            {
              icon: "🛠️",
              title: "Developer-first API",
              desc: "Comprehensive REST and GraphQL APIs with SDKs for every major language.",
            },
          ].map((f) => (
            <div key={f.title} className="rounded-2xl border border-zinc-100 dark:border-zinc-800 p-6">
              <span className="text-2xl">{f.icon}</span>
              <h3 className="mt-3 font-semibold text-zinc-900 dark:text-white">{f.title}</h3>
              <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="bg-zinc-50 dark:bg-zinc-900 py-24">
        <div className="max-w-5xl mx-auto px-8">
          <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-3 text-center">Simple pricing</h2>
          <p className="text-zinc-500 dark:text-zinc-400 text-center mb-16">Start free, scale as you grow.</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                name: "Hobby",
                price: "$0",
                desc: "For personal projects and experiments.",
                features: ["3 projects", "100 GB bandwidth", "Community support"],
                cta: "Get started",
                highlight: false,
              },
              {
                name: "Pro",
                price: "$29",
                desc: "For growing teams shipping production apps.",
                features: ["Unlimited projects", "1 TB bandwidth", "Priority support", "Advanced analytics"],
                cta: "Start free trial",
                highlight: true,
              },
              {
                name: "Enterprise",
                price: "Custom",
                desc: "For large organizations with custom needs.",
                features: ["Everything in Pro", "SSO & SAML", "SLA guarantee", "Dedicated support"],
                cta: "Contact sales",
                highlight: false,
              },
            ].map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl p-6 flex flex-col ${
                  plan.highlight
                    ? "bg-zinc-900 dark:bg-white text-white dark:text-zinc-900"
                    : "border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950"
                }`}
              >
                <p className={`text-sm font-medium ${plan.highlight ? "text-zinc-300 dark:text-zinc-600" : "text-zinc-500"}`}>
                  {plan.name}
                </p>
                <p className={`text-4xl font-bold mt-2 ${plan.highlight ? "text-white dark:text-zinc-900" : "text-zinc-900 dark:text-white"}`}>
                  {plan.price}
                  {plan.price !== "Custom" && <span className="text-base font-normal opacity-60">/mo</span>}
                </p>
                <p className={`text-sm mt-2 ${plan.highlight ? "text-zinc-300 dark:text-zinc-600" : "text-zinc-500 dark:text-zinc-400"}`}>
                  {plan.desc}
                </p>
                <ul className="mt-6 flex-1 space-y-2">
                  {plan.features.map((f) => (
                    <li key={f} className={`text-sm flex items-center gap-2 ${plan.highlight ? "text-zinc-200 dark:text-zinc-700" : "text-zinc-600 dark:text-zinc-400"}`}>
                      <span>✓</span> {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#"
                  className={`mt-8 rounded-full py-2.5 text-sm font-medium text-center transition-colors ${
                    plan.highlight
                      ? "bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800"
                      : "border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white hover:bg-zinc-50 dark:hover:bg-zinc-900"
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-3xl mx-auto px-8 py-24">
        <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-12 text-center">Frequently asked questions</h2>
        <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
          {[
            {
              q: "Can I use Acme for free?",
              a: "Yes. The Hobby plan is free forever with generous limits for personal projects. No credit card required.",
            },
            {
              q: "How does billing work?",
              a: "You're billed monthly. You can upgrade, downgrade, or cancel at any time. Unused time is prorated.",
            },
            {
              q: "What frameworks does Acme support?",
              a: "Acme supports all major frameworks including Next.js, Remix, SvelteKit, Nuxt, and plain static sites.",
            },
            {
              q: "Is there a self-hosted option?",
              a: "Enterprise customers can request a self-hosted deployment. Contact our sales team for details.",
            },
          ].map((item) => (
            <div key={item.q} className="py-6">
              <h3 className="font-medium text-zinc-900 dark:text-white mb-2">{item.q}</h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-zinc-900 dark:bg-zinc-800 py-20">
        <div className="max-w-5xl mx-auto px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to get started?</h2>
          <p className="text-zinc-400 mb-8">Join thousands of teams already building on Acme.</p>
          <a
            href="#"
            className="inline-block rounded-full bg-white px-8 py-3 text-sm font-medium text-zinc-900 hover:bg-zinc-100 transition-colors"
          >
            Create your free account
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-100 dark:border-zinc-800 py-8 px-8">
        <div className="max-w-5xl mx-auto flex items-center justify-between text-sm text-zinc-400">
          <span>© 2026 Acme, Inc.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors">Privacy</a>
            <a href="#" className="hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors">Terms</a>
            <a href="#" className="hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors">Status</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
