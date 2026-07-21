"use client";

import { useState } from "react";

interface ListingData {
  title: string;
  description: string;
  category: string;
  condition: string;
  tags: string[];
}

interface Props {
  data: ListingData;
  loading: boolean;
  onUpdate: (data: ListingData) => void;
}

export function AIGeneratedCard({ data, loading, onUpdate }: Props) {
  const [editing, setEditing] = useState(false);

  if (loading) {
    return (
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-gray-900">
          2. AI is writing your listing...
        </h2>
        <div className="rounded-2xl border border-gray-200 p-6 space-y-4 animate-pulse">
          <div className="h-5 bg-gray-200 rounded w-3/4" />
          <div className="h-4 bg-gray-100 rounded w-full" />
          <div className="h-4 bg-gray-100 rounded w-5/6" />
          <div className="h-4 bg-gray-100 rounded w-2/3" />
          <div className="flex gap-2">
            <div className="h-6 w-20 bg-[#FF6B4A]/20 rounded-full" />
            <div className="h-6 w-16 bg-[#FF6B4A]/20 rounded-full" />
            <div className="h-6 w-24 bg-[#FF6B4A]/20 rounded-full" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-gray-900">
        2. Review your AI-generated listing
      </h2>

      <div className="rounded-2xl border border-gray-200 bg-white p-6 space-y-4">
        {editing ? (
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Title</label>
              <input
                value={data.title}
                onChange={(e) => onUpdate({ ...data, title: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#FF6B4A] focus:outline-none focus:ring-1 focus:ring-[#FF6B4A]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Description</label>
              <textarea
                value={data.description}
                onChange={(e) => onUpdate({ ...data, description: e.target.value })}
                rows={4}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#FF6B4A] focus:outline-none focus:ring-1 focus:ring-[#FF6B4A]"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Category</label>
                <select
                  value={data.category}
                  onChange={(e) => onUpdate({ ...data, category: e.target.value })}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#FF6B4A] focus:outline-none focus:ring-1 focus:ring-[#FF6B4A]"
                >
                  <option>Women's Clothing</option>
                  <option>Men's Clothing</option>
                  <option>Shoes</option>
                  <option>Accessories</option>
                  <option>Electronics</option>
                  <option>Phones</option>
                  <option>Laptops</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Condition</label>
                <select
                  value={data.condition}
                  onChange={(e) => onUpdate({ ...data, condition: e.target.value })}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#FF6B4A] focus:outline-none focus:ring-1 focus:ring-[#FF6B4A]"
                >
                  <option>Brand new with tags</option>
                  <option>Like new</option>
                  <option>Very good</option>
                  <option>Good</option>
                  <option>Fair</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">
                Tags (comma separated)
              </label>
              <input
                value={data.tags.join(", ")}
                onChange={(e) =>
                  onUpdate({
                    ...data,
                    tags: e.target.value.split(",").map((t) => t.trim()).filter(Boolean),
                  })
                }
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#FF6B4A] focus:outline-none focus:ring-1 focus:ring-[#FF6B4A]"
              />
            </div>
            <button
              onClick={() => setEditing(false)}
              className="rounded-lg bg-[#FF6B4A] px-4 py-2 text-sm font-semibold text-white hover:bg-[#E85D3D]"
            >
              Done editing
            </button>
          </div>
        ) : (
          <>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{data.title}</h3>
              <p className="mt-1 text-sm text-gray-600 leading-relaxed">
                {data.description}
              </p>
            </div>
            <div className="flex flex-wrap gap-4 text-sm text-gray-500">
              <span>
                <strong className="text-gray-700">Category:</strong> {data.category}
              </span>
              <span>
                <strong className="text-gray-700">Condition:</strong> {data.condition}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {data.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-[#FF6B4A]/10 px-3 py-1 text-xs font-medium text-[#FF6B4A]"
                >
                  {tag}
                </span>
              ))}
            </div>
            <button
              onClick={() => setEditing(true)}
              className="text-sm font-medium text-[#FF6B4A] hover:text-[#E85D3D]"
            >
              Edit listing
            </button>
          </>
        )}
      </div>
    </div>
  );
}
