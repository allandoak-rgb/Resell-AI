const features = [
  {
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
      </svg>
    ),
    title: "AI Listing Generator",
    headline: "Listings that sell, in seconds.",
    body: "Take a photo of your item and our AI writes the perfect listing — title, description, category, condition, hashtags. It knows the difference between \"Y2K grunge\" and \"coastal grandma\" and writes copy that actually sounds like you.",
    bullets: [
      "Auto-detects brand, size, colour, and style from your photo",
      "Writes platform-optimised descriptions (Vinted ≠ Depop ≠ eBay)",
      "Generates search-friendly titles with trending keywords",
      "Supports fashion and electronics",
    ],
  },
  {
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Smart Pricing",
    headline: "Price it right. Sell it fast.",
    body: "Stop guessing. Resell AI scans real sold listings across platforms and recommends the optimal price — one that moves your item within 14 days without leaving money on the table.",
    bullets: [
      "Real-time market data from sold listings on Vinted, Depop, eBay, Mercari",
      "\"Sell-fast\" vs. \"max-cash\" pricing modes",
      "Price-drop alerts when market conditions shift",
      "Bundle pricing recommendations",
    ],
  },
  {
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 9.75a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375m-13.5 3.01c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 01.778-.332 48.294 48.294 0 005.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
      </svg>
    ),
    title: "Auto-Negotiate",
    headline: "Let the AI handle \"what's your lowest?\"",
    body: "Buyer messages? Negotiations? Lowballs at 2am? Resell AI responds automatically — politely, persistently, and always working toward your best price. Set your floor price and let it go.",
    bullets: [
      "Auto-responds to buyer questions and offers",
      "Negotiates within your preset range",
      "Learns your deal style over time",
      "Full chat history, always in your control",
    ],
  },
  {
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
      </svg>
    ),
    title: "Cross-Platform Publishing",
    headline: "List once. Sell everywhere.",
    body: "One photo, one click — your listing goes live on Vinted, Depop, eBay, Mercari, and more. We format it perfectly for each platform so it looks native everywhere.",
    bullets: [
      "Supported platforms: Vinted, Depop, eBay, Mercari, Poshmark, Vestiaire Collective",
      "Platform-specific formatting and category mapping",
      "Unified inbox for all buyer messages",
      "Bulk cross-post existing listings",
    ],
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 sm:py-28 bg-[#FFFBF9]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Everything you hate about reselling?
          </h2>
          <p className="mt-4 text-xl text-gray-600">
            We automated it.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group relative rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-200/60 hover:shadow-md transition-shadow"
            >
              <div className="mb-5 text-[#FF6B4A]">{feature.icon}</div>
              <h3 className="text-lg font-semibold text-gray-900">
                {feature.headline}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                {feature.body}
              </p>
              <ul className="mt-5 space-y-2">
                {feature.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2 text-sm text-gray-500">
                    <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#FF6B4A]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
