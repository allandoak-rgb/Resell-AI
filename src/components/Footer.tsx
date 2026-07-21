const footerLinks = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
  { label: "Blog / Tips", href: "#footer" },
  { label: "Support", href: "#footer" },
  { label: "Privacy Policy", href: "#footer" },
  { label: "Terms of Service", href: "#footer" },
];

export function Footer() {
  return (
    <footer className="bg-gray-900 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
          <span className="text-lg font-bold text-white">Resell AI</span>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-gray-400 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <p className="mt-8 text-center text-xs text-gray-500">
          &copy; 2026 Resell AI. Not affiliated with Vinted, Depop, eBay, Mercari, Poshmark, or Vestiaire Collective.
        </p>
      </div>
    </footer>
  );
}
