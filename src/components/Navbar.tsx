"use client";

import { useState } from "react";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <a href="/" className="text-xl font-bold tracking-tight text-gray-900">
            Resell AI
          </a>

          {/* Desktop nav */}
          <div className="hidden sm:flex items-center gap-4">
            <a href="#features" className="text-sm text-gray-600 hover:text-gray-900">
              Features
            </a>
            <a href="#pricing" className="text-sm text-gray-600 hover:text-gray-900">
              Pricing
            </a>
            <a href="#faq" className="text-sm text-gray-600 hover:text-gray-900">
              FAQ
            </a>
            <a href="/login" className="text-sm font-medium text-gray-900 hover:text-[#FF6B4A]">
              Log in
            </a>
            <a
              href="/signup"
              className="rounded-lg bg-[#FF6B4A] px-4 py-2 text-sm font-semibold text-white hover:bg-[#E85D3D] transition-colors"
            >
              Start selling free
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="sm:hidden rounded-lg p-2 text-gray-600 hover:bg-gray-100"
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="sm:hidden border-t border-gray-100 py-4 space-y-3">
            <a
              href="#features"
              onClick={() => setMenuOpen(false)}
              className="block px-2 py-2 text-sm font-medium text-gray-700 hover:text-[#FF6B4A] rounded-lg hover:bg-gray-50"
            >
              Features
            </a>
            <a
              href="#pricing"
              onClick={() => setMenuOpen(false)}
              className="block px-2 py-2 text-sm font-medium text-gray-700 hover:text-[#FF6B4A] rounded-lg hover:bg-gray-50"
            >
              Pricing
            </a>
            <a
              href="#faq"
              onClick={() => setMenuOpen(false)}
              className="block px-2 py-2 text-sm font-medium text-gray-700 hover:text-[#FF6B4A] rounded-lg hover:bg-gray-50"
            >
              FAQ
            </a>
            <div className="pt-2 border-t border-gray-100 flex flex-col gap-2">
              <a
                href="/login"
                onClick={() => setMenuOpen(false)}
                className="block px-2 py-2 text-sm font-medium text-gray-700 hover:text-[#FF6B4A] rounded-lg hover:bg-gray-50"
              >
                Log in
              </a>
              <a
                href="/signup"
                onClick={() => setMenuOpen(false)}
                className="block rounded-lg bg-[#FF6B4A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#E85D3D] transition-colors text-center"
              >
                Start selling free
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
