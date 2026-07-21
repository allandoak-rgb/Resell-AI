"use client";

import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/dashboard")({
  component: Dashboard,
});

function Dashboard() {
  const [portalLoading, setPortalLoading] = useState(false);

  async function handleManageBilling() {
    setPortalLoading(true);
    try {
      const res = await fetch("/api/stripe/portal", { method: "POST" });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert(data.error || "Could not open billing portal");
      }
    } catch {
      alert("Something went wrong. Please try again.");
    } finally {
      setPortalLoading(false);
    }
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <nav className="border-b border-gray-100 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex h-16 items-center justify-between">
          <a href="/" className="text-xl font-bold tracking-tight text-gray-900">
            Resell AI
          </a>
          <div className="flex items-center gap-3">
            <button
              onClick={handleManageBilling}
              disabled={portalLoading}
              className="text-sm font-medium text-gray-600 hover:text-gray-900 disabled:opacity-50"
            >
              {portalLoading ? "Loading..." : "Billing"}
            </button>
            <a
              href="/new-listing"
              className="rounded-lg bg-[#FF6B4A] px-4 py-2 text-sm font-semibold text-white hover:bg-[#E85D3D] transition-colors"
            >
              New Listing
            </a>
          </div>
        </div>
      </nav>

      <main className="flex-1 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        {/* Plan status */}
        <div className="mb-8 rounded-2xl border border-gray-200 bg-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                Current Plan
              </h2>
              <p className="mt-1 text-2xl font-bold text-gray-900">Free</p>
              <p className="mt-1 text-sm text-gray-500">
                5 AI-generated listings per month
              </p>
            </div>
            <div className="text-right">
              <a
                href="/#pricing"
                className="rounded-lg bg-[#FF6B4A] px-4 py-2 text-sm font-semibold text-white hover:bg-[#E85D3D] transition-colors"
              >
                Upgrade
              </a>
              <button
                onClick={handleManageBilling}
                disabled={portalLoading}
                className="mt-2 block text-sm text-gray-500 hover:text-gray-700 disabled:opacity-50"
              >
                {portalLoading ? "Loading..." : "Manage billing →"}
              </button>
            </div>
          </div>
        </div>

        <div className="text-center py-20">
          <div className="rounded-2xl border border-dashed border-gray-300 p-12">
            <p className="text-sm text-gray-500">
              No listings yet. Snap a photo to create your first one!
            </p>
            <a
              href="/new-listing"
              className="mt-4 inline-block rounded-xl bg-[#FF6B4A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#E85D3D] transition-colors"
            >
              List an item
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
