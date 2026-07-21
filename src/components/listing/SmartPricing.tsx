"use client";

interface Props {
  sellFastPrice: number;
  maxCashPrice: number;
  selectedMode: "sell-fast" | "max-cash";
  onModeChange: (mode: "sell-fast" | "max-cash") => void;
  loading?: boolean;
}

export function SmartPricing({
  sellFastPrice,
  maxCashPrice,
  selectedMode,
  onModeChange,
  loading,
}: Props) {
  if (loading) {
    return (
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-gray-900">
          3. Smart pricing
        </h2>
        <div className="rounded-2xl border border-gray-200 p-6 space-y-3 animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/3" />
          <div className="h-4 bg-gray-100 rounded w-2/3" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-gray-900">
        3. Price it right
      </h2>

      <div className="grid gap-3 sm:grid-cols-2">
        <button
          onClick={() => onModeChange("sell-fast")}
          className={`rounded-2xl border-2 p-5 text-left transition-all ${
            selectedMode === "sell-fast"
              ? "border-[#FF6B4A] bg-[#FF6B4A]/5"
              : "border-gray-200 hover:border-gray-300"
          }`}
        >
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Sell Fast 🚀
          </span>
          <p className="mt-2 text-3xl font-bold text-gray-900">
            ${sellFastPrice}
          </p>
          <p className="mt-1 text-xs text-gray-500">
            Estimated sale: 7–14 days
          </p>
        </button>

        <button
          onClick={() => onModeChange("max-cash")}
          className={`rounded-2xl border-2 p-5 text-left transition-all ${
            selectedMode === "max-cash"
              ? "border-[#FF6B4A] bg-[#FF6B4A]/5"
              : "border-gray-200 hover:border-gray-300"
          }`}
        >
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Max Cash 💰
          </span>
          <p className="mt-2 text-3xl font-bold text-gray-900">
            ${maxCashPrice}
          </p>
          <p className="mt-1 text-xs text-gray-500">
            Estimated sale: 14–30 days
          </p>
        </button>
      </div>

      <p className="text-xs text-gray-400">
        Based on real sold listings from Vinted, Depop, and eBay. We show the data behind every recommendation.
      </p>
    </div>
  );
}
