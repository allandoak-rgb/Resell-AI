const faqs = [
  {
    q: "How is this different from just using the Vinted/Depop app?",
    a: 'Those apps give you a blank form. We fill it. Instantly. With copy that\'s optimised to sell, prices backed by data, and automated buyer negotiation. You go from "I should list this" to "it\'s listed" in under a minute.',
  },
  {
    q: "Does the AI really write good listings?",
    a: "Yeah — and it gets better over time. It's trained on millions of sold listings, so it knows what language moves product. It writes differently for a Depop audience (trend-forward, casual) vs. an eBay audience (detail-heavy, search-optimised). You can always edit before publishing.",
  },
  {
    q: "Which platforms do you support?",
    a: "Vinted, Depop, eBay, Mercari, Poshmark, and Vestiaire Collective. More on the way — let us know what you need.",
  },
  {
    q: "How does auto-negotiate work?",
    a: "You set a floor price (the minimum you'll accept) and optionally a target price. When a buyer sends an offer or a question, the AI responds within minutes — it can counter-offer, answer fit/sizing questions, and close the deal. You get a notification when a sale is finalised. You can jump in anytime.",
  },
  {
    q: "Is my data secure? What about my platform login?",
    a: "We use OAuth to connect to your selling platforms — we never see your password. Your listing data and photos are encrypted in transit and at rest. We don't sell your data to anyone, ever.",
  },
  {
    q: "What if I want to edit a listing before it goes live?",
    a: "Every AI-generated listing goes through a review step first. You can edit anything — title, description, price, photos, platform selection — before hitting publish. We make suggestions, you make decisions.",
  },
  {
    q: "Can I use this for electronics too?",
    a: "Absolutely. Our AI handles fashion and electronics (phones, laptops, games, gadgets). It knows the difference between an iPhone 14 and an iPhone 14 Pro Max — and prices them accordingly.",
  },
  {
    q: "Do you offer a free trial of Pro?",
    a: "You bet. Start on Free, and when you're ready, your first month of Pro is on us — for a limited time. Cancel anytime, no questions asked.",
  },
  {
    q: "What happens if I go over 5 listings on the Free plan?",
    a: "You'll hit a friendly nudge to upgrade. Your existing listings stay live — you just can't create new ones until the next month or until you upgrade.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="py-20 sm:py-28 bg-[#FFFBF9]">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Got questions? We've got answers.
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <details
              key={i}
              className="group rounded-2xl bg-white ring-1 ring-gray-200/60 overflow-hidden"
            >
              <summary className="flex w-full cursor-pointer items-center justify-between px-6 py-4 text-left list-none">
                <span className="text-sm font-semibold text-gray-900 pr-4">
                  {faq.q}
                </span>
                <svg
                  className="h-5 w-5 flex-shrink-0 text-gray-400 transition-transform group-open:rotate-180"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                  />
                </svg>
              </summary>
              <div className="px-6 pb-4">
                <p className="text-sm leading-relaxed text-gray-600">{faq.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
