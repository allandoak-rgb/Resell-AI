const tiers = [
  {
    name: "Free",
    price: "$0",
    period: "",
    cta: "Start selling free",
    ctaHref: "/signup",
    featured: false,
    description: "The occasional clear-out. Testing the waters.",
    features: [
      "5 AI-generated listings per month",
      "Single-platform publishing (choose one)",
      "Basic pricing suggestions",
    ],
  },
  {
    name: "Pro",
    price: "$9.99",
    period: "/month",
    cta: "Upgrade to Pro",
    ctaHref: "/signup?plan=pro",
    featured: true,
    description: "Regular resellers who want their weekends back.",
    features: [
      "Unlimited AI-generated listings",
      "Smart pricing with real market data",
      "Auto-negotiate buyer messages",
      "Single-platform publishing (choose one)",
      "Listing performance dashboard",
    ],
  },
  {
    name: "Power Seller",
    price: "$19.99",
    period: "/month",
    cta: "Go Power Seller",
    ctaHref: "/signup?plan=power",
    featured: false,
    description: "Serious resellers running a real side business.",
    features: [
      "Everything in Pro",
      "Cross-platform publishing (all platforms, one click)",
      "Advanced analytics (sell-through rate, profit per item, platform performance)",
      "Priority support",
      "Early access to new features",
    ],
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-20 sm:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Start free. Upgrade when you're ready to scale.
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-3 max-w-5xl mx-auto">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`relative flex flex-col rounded-2xl p-8 ${
                tier.featured
                  ? "bg-[#FF6B4A] text-white ring-4 ring-[#FF6B4A] ring-offset-2 scale-[1.02]"
                  : "bg-white ring-1 ring-gray-200"
              }`}
            >
              {tier.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-white px-4 py-1 text-xs font-semibold text-[#FF6B4A] shadow">
                  Recommended
                </span>
              )}
              <div>
                <h3
                  className={`text-lg font-semibold ${
                    tier.featured ? "text-white" : "text-gray-900"
                  }`}
                >
                  {tier.name}
                </h3>
                <div className="mt-4 flex items-baseline">
                  <span
                    className={`text-4xl font-bold tracking-tight ${
                      tier.featured ? "text-white" : "text-gray-900"
                    }`}
                  >
                    {tier.price}
                  </span>
                  {tier.period && (
                    <span
                      className={`ml-1 text-sm ${
                        tier.featured ? "text-white/70" : "text-gray-500"
                      }`}
                    >
                      {tier.period}
                    </span>
                  )}
                </div>
                <p
                  className={`mt-2 text-sm ${
                    tier.featured ? "text-white/80" : "text-gray-500"
                  }`}
                >
                  {tier.description}
                </p>
              </div>

              <ul className="mt-8 space-y-3 flex-1">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <svg
                      className={`mt-0.5 h-4 w-4 flex-shrink-0 ${
                        tier.featured ? "text-white" : "text-[#FF6B4A]"
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4.5 12.75l6 6 9-13.5"
                      />
                    </svg>
                    <span className={tier.featured ? "text-white/90" : "text-gray-600"}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href={tier.ctaHref}
                className={`mt-8 block rounded-xl px-4 py-3 text-center text-sm font-semibold transition-colors ${
                  tier.featured
                    ? "bg-white text-[#FF6B4A] hover:bg-gray-100"
                    : "bg-[#FF6B4A] text-white hover:bg-[#E85D3D]"
                }`}
              >
                {tier.cta}
              </a>
            </div>
          ))}
        </div>

        {/* Pricing FAQ inline */}
        <div className="mt-12 mx-auto max-w-2xl space-y-4 text-sm text-gray-500">
          <p>
            <strong className="text-gray-700">Can I switch plans?</strong>{" "}
            Anytime. Upgrade or downgrade instantly — unused time is credited.
          </p>
          <p>
            <strong className="text-gray-700">Do you take a cut of my sales?</strong>{" "}
            Nope. You keep 100% of what your items sell for. We're subscription-only.
          </p>
          <p>
            <strong className="text-gray-700">What counts as a "listing"?</strong>{" "}
            One published listing on one platform. Cross-posting the same item to 4
            platforms counts as 1 listing on Power Seller (unlimited), 1 listing on Pro.
          </p>
        </div>
      </div>
    </section>
  );
}
