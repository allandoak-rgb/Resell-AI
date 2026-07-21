export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#FFF5F2] via-white to-[#FFF0EC] -z-10" />
      <div className="absolute top-0 right-0 -z-10 h-[600px] w-[600px] rounded-full bg-[#FF6B4A]/5 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          {/* Tagline pill */}
          <div className="inline-flex items-center rounded-full bg-[#FF6B4A]/10 px-4 py-1.5 text-sm font-medium text-[#FF6B4A] mb-8">
            Your closet. Our AI. More cash.
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl lg:text-7xl">
            Your closet is sitting on cash.
            <br />
            <span className="text-[#FF6B4A]">We'll help you collect.</span>
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-gray-600 sm:text-xl max-w-2xl mx-auto">
            Snap a photo or drop a link. Resell AI writes the listing, prices it to
            sell, and handles buyer messages — across Vinted, Depop, eBay, and more.
            You just ship it.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="/signup"
              className="w-full sm:w-auto rounded-xl bg-[#FF6B4A] px-8 py-4 text-lg font-semibold text-white hover:bg-[#E85D3D] transition-colors shadow-lg shadow-[#FF6B4A]/25"
            >
              Start selling free →
            </a>
            <p className="text-sm text-gray-500">
              Be one of the first to list with AI
            </p>
          </div>

          {/* Platform logos row */}
          <div className="mt-12 flex items-center justify-center gap-8 text-sm font-medium text-gray-400">
            <span className="text-gray-500">Vinted</span>
            <span className="text-gray-500">Depop</span>
            <span className="text-gray-500">eBay</span>
            <span className="text-gray-500">Mercari</span>
            <span className="hidden sm:inline text-gray-500">Poshmark</span>
          </div>
        </div>
      </div>
    </section>
  );
}
