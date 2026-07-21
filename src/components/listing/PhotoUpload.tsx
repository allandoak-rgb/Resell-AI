"use client";

import { useState, useRef, type DragEvent, type ChangeEvent } from "react";

interface Props {
  onPhotoSelected: (file: File) => void;
  disabled?: boolean;
}

export function PhotoUpload({ onPhotoSelected, disabled }: Props) {
  const [preview, setPreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function handleFile(file: File) {
    if (!file.type.startsWith("image/")) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
    onPhotoSelected(file);
  }

  function handleDrop(e: DragEvent) {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  }

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-gray-900">1. Snap or drop a photo</h2>

      {preview ? (
        <div className="relative">
          <img
            src={preview}
            alt="Item preview"
            className="w-full max-h-80 object-contain rounded-xl bg-gray-50"
          />
          <button
            onClick={() => {
              setPreview(null);
              if (fileInputRef.current) fileInputRef.current.value = "";
            }}
            className="absolute top-3 right-3 rounded-full bg-white/90 p-2 text-gray-600 hover:text-gray-900 shadow-sm"
            disabled={disabled}
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      ) : (
        <div
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => !disabled && fileInputRef.current?.click()}
          className={`relative cursor-pointer rounded-2xl border-2 border-dashed p-12 text-center transition-colors ${
            isDragging
              ? "border-[#FF6B4A] bg-[#FF6B4A]/5"
              : "border-gray-300 hover:border-[#FF6B4A]/50 hover:bg-gray-50"
          } ${disabled ? "opacity-50 pointer-events-none" : ""}`}
        >
          <svg
            className="mx-auto h-12 w-12 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z" />
          </svg>
          <p className="mt-4 text-sm font-medium text-gray-600">
            Drag and drop your photo here, or click to browse
          </p>
          <p className="mt-1 text-xs text-gray-400">
            PNG, JPG, WEBP up to 10MB
          </p>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleChange}
        className="hidden"
        disabled={disabled}
      />
    </div>
  );
}
