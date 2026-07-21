import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, useCallback } from "react";
import { PhotoUpload } from "~/components/listing/PhotoUpload";
import { AIGeneratedCard } from "~/components/listing/AIGeneratedCard";
import { SmartPricing } from "~/components/listing/SmartPricing";
import { PlatformSelector } from "~/components/listing/PlatformSelector";
import { generateListing } from "~/lib/gemini";

// ---- Mock AI responses (fallback when Gemini is unavailable) ----
const MOCK_LISTINGS: Record<string, {
  title: string;
  description: string;
  category: string;
  condition: string;
  tags: string[];
  sellFast: number;
  maxCash: number;
}> = {
  fashion: {
    title: "Vintage Y2K Baby Tee — Graphic Print, Size S",
    description:
      "Super cute Y2K baby tee in excellent vintage condition. Soft washed cotton with a faded graphic print on the front. Fitted cropped silhouette — perfect for layering or wearing on its own. No stains or holes. Tag says size S but fits more like an XS. Smoke-free home.",
    category: "Women's Clothing",
    condition: "Very good",
    tags: ["y2k", "vintage", "babytee", "croptop", "graphictee", "90s"],
    sellFast: 24,
    maxCash: 38,
  },
  electronics: {
    title: "Apple iPhone 13 — 128GB, Midnight, Unlocked",
    description:
      "iPhone 13 in Midnight, 128GB storage, factory unlocked. In great condition with minor wear on the edges (see photos). Battery health at 87%. Includes original box, USB-C to Lightning cable (no charger). No iCloud lock, ready to activate on any carrier.",
    category: "Phones",
    condition: "Good",
    tags: ["iphone", "apple", "unlocked", "128gb", "midnight"],
    sellFast: 320,
    maxCash: 420,
  },
};

type Step = "upload" | "generating" | "review" | "published";

export const Route = createFileRoute("/new-listing")({
  component: NewListing,
});

function NewListing() {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>("upload");
  const [photo, setPhoto] = useState<File | null>(null);
  const [listing, setListing] = useState({
    title: "",
    description: "",
    category: "",
    condition: "",
    tags: [] as string[],
  });
  const [pricingMode, setPricingMode] = useState<"sell-fast" | "max-cash">("sell-fast");
  const [platforms, setPlatforms] = useState<string[]>(["vinted", "depop"]);
  const [prices, setPrices] = useState({ sellFast: 0, maxCash: 0 });
  const [error, setError] = useState("");

  function useMockFallback() {
    const category = Math.random() > 0.5 ? "fashion" : "electronics";
    const mock = MOCK_LISTINGS[category];
    setListing({
      title: mock.title,
      description: mock.description,
      category: mock.category,
      condition: mock.condition,
      tags: mock.tags,
    });
    setPrices({ sellFast: mock.sellFast, maxCash: mock.maxCash });
  }

  const handlePhotoSelected = useCallback(async (file: File) => {
    setPhoto(file);
    setStep("generating");
    setError("");

    try {
      // Try Gemini AI first
      const result = await generateListing(file);

      if (result) {
        // Real AI response
        setListing({
          title: result.title,
          description: result.description,
          category: result.category,
          condition: result.condition,
          tags: result.tags,
        });
        setPrices({
          sellFast: result.sellFast,
          maxCash: result.maxCash,
        });
      } else {
        // No API key — use mock data with a short delay to simulate processing
        await new Promise((r) => setTimeout(r, 1500));
        useMockFallback();
      }
    } catch {
      // Gemini failed — fall back to mock data
      useMockFallback();
    }

    setStep("review");
  }, []);

  function handlePublish() {
    setStep("published");
    setTimeout(() => {
      navigate({ to: "/dashboard" });
    }, 3000);
  }

  return (
    <div className="flex min-h-dvh flex-col">
      {/* Nav */}
      <nav className="border-b border-gray-100 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 flex h-16 items-center justify-between">
          <a href="/" className="text-xl font-bold tracking-tight text-gray-900">
            Resell AI
          </a>
          <a
            href="/dashboard"
            className="text-sm font-medium text-gray-600 hover:text-gray-900"
          >
            Dashboard
          </a>
        </div>
      </nav>

      <main className="flex-1 mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Step indicators */}
        <div className="mb-10">
          <div className="flex items-center justify-between max-w-md mx-auto">
            {[
              { label: "Photo", step: "upload" },
              { label: "Generate", step: "generating" },
              { label: "Review", step: "review" },
              { label: "Publish", step: "published" },
            ].map((s, i) => {
              const currentStepIdx = ["upload", "generating", "review", "published"].indexOf(step);
              const isDone = i < currentStepIdx;
              const isCurrent = i === currentStepIdx;

              return (
                <div key={s.step} className="flex items-center">
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold transition-colors ${
                      isDone
                        ? "bg-[#FF6B4A] text-white"
                        : isCurrent
                          ? "bg-[#FF6B4A]/10 text-[#FF6B4A] ring-2 ring-[#FF6B4A]"
                          : "bg-gray-100 text-gray-400"
                    }`}
                  >
                    {isDone ? (
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                    ) : (
                      i + 1
                    )}
                  </div>
                  <span
                    className={`ml-2 text-xs font-medium hidden sm:inline ${
                      isCurrent ? "text-[#FF6B4A]" : "text-gray-400"
                    }`}
                  >
                    {s.label}
                  </span>
                  {i < 3 && <div className="mx-2 h-px w-6 bg-gray-200" />}
                </div>
              );
            })}
          </div>
        </div>

        {step === "published" ? (
          /* Success state */
          <div className="text-center py-20">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
              <svg className="h-10 w-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-gray-900">
              Your listing is live on {platforms.length === 1 ? platforms[0].charAt(0).toUpperCase() + platforms[0].slice(1) : `${platforms.length} platforms`}! 🎉
            </h1>
            <p className="mt-2 text-gray-600">
              Redirecting to your dashboard...
            </p>
          </div>
        ) : (
          /* Listing flow */
          <div className="space-y-10">
            <PhotoUpload
              onPhotoSelected={handlePhotoSelected}
              disabled={step !== "upload"}
            />

            {(step === "generating" || step === "review") && (
              <AIGeneratedCard
                data={listing}
                loading={step === "generating"}
                onUpdate={setListing}
              />
            )}

            {(step === "generating" || step === "review") && (
              <SmartPricing
                sellFastPrice={prices.sellFast}
                maxCashPrice={prices.maxCash}
                selectedMode={pricingMode}
                onModeChange={setPricingMode}
                loading={step === "generating"}
              />
            )}

            {step === "review" && (
              <>
                <PlatformSelector selected={platforms} onChange={setPlatforms} />

                <div className="pt-4">
                  <button
                    onClick={handlePublish}
                    disabled={platforms.length === 0}
                    className="w-full rounded-xl bg-[#FF6B4A] px-6 py-4 text-lg font-semibold text-white hover:bg-[#E85D3D] transition-colors disabled:opacity-50 shadow-lg shadow-[#FF6B4A]/25"
                  >
                    Publish now →
                  </button>
                  <p className="mt-3 text-center text-xs text-gray-400">
                    Your listing will be published to {platforms.length === 0 ? "..." : platforms.map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join(", ")}.
                  </p>
                </div>
              </>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
