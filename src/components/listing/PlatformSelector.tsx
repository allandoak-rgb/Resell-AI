const platforms = [
  { id: "vinted", label: "Vinted", color: "#06C" },
  { id: "depop", label: "Depop", color: "#FF3E3E" },
  { id: "ebay", label: "eBay", color: "#0064D2" },
  { id: "mercari", label: "Mercari", color: "#FF3B30" },
  { id: "poshmark", label: "Poshmark", color: "#C41E3A" },
  { id: "vestiaire", label: "Vestiaire Collective", color: "#000" },
];

interface Props {
  selected: string[];
  onChange: (selected: string[]) => void;
}

export function PlatformSelector({ selected, onChange }: Props) {
  function toggle(id: string) {
    if (selected.includes(id)) {
      onChange(selected.filter((s) => s !== id));
    } else {
      onChange([...selected, id]);
    }
  }

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-gray-900">
        4. Choose where to publish
      </h2>

      <div className="grid gap-2 sm:grid-cols-2">
        {platforms.map((platform) => {
          const isSelected = selected.includes(platform.id);
          return (
            <button
              key={platform.id}
              onClick={() => toggle(platform.id)}
              className={`flex items-center gap-3 rounded-xl border-2 px-4 py-3 text-left transition-all ${
                isSelected
                  ? "border-[#FF6B4A] bg-[#FF6B4A]/5"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <div
                className={`flex h-5 w-5 items-center justify-center rounded border-2 transition-colors ${
                  isSelected
                    ? "border-[#FF6B4A] bg-[#FF6B4A]"
                    : "border-gray-300"
                }`}
              >
                {isSelected && (
                  <svg
                    className="h-3 w-3 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={3}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                )}
              </div>
              <span className="text-sm font-medium text-gray-900">
                {platform.label}
              </span>
            </button>
          );
        })}
      </div>

      {selected.length > 0 && (
        <p className="text-xs text-gray-400">
          Your listing will be formatted perfectly for each platform automatically.
        </p>
      )}
    </div>
  );
}
