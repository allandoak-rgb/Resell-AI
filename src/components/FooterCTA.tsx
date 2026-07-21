export function FooterCTA() {
  return (
    <section className="py-20 sm:py-28 bg-[#FF6B4A]">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Ready to turn your closet into cash?
        </h2>
        <p className="mt-4 text-lg text-white/80">
          Your first 5 listings are free. No credit card required.
        </p>
        <a
          href="/signup"
          className="mt-8 inline-block rounded-xl bg-white px-8 py-4 text-lg font-semibold text-[#FF6B4A] hover:bg-gray-100 transition-colors shadow-lg"
        >
          Start selling free →
        </a>
      </div>
    </section>
  );
}
