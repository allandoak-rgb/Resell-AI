const steps = [
  {
    number: "1",
    title: "Snap or drop",
    body: "Take a photo of your item — or paste a link from another listing. Our AI identifies everything automatically.",
  },
  {
    number: "2",
    title: "Review & tweak",
    body: "We generate the listing, the price, and the platform-specific copy. Scan it, tweak anything you want, or just hit approve.",
  },
  {
    number: "3",
    title: "Publish everywhere",
    body: "Go live on one platform or all of them. We format for each automatically.",
  },
  {
    number: "4",
    title: "Let the AI sell it",
    body: "Buyer messages and offers get handled while you go about your day. You ship when it sells.",
  },
];

export function HowItWorks() {
  return (
    <section className="py-20 sm:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            From photo to published in under a minute.
          </h2>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div key={step.number} className="relative text-center sm:text-left">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#FF6B4A]/10 text-lg font-bold text-[#FF6B4A]">
                {step.number}
              </div>
              <h3 className="text-lg font-semibold text-gray-900">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
