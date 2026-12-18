"use client";

import { useState } from "react";
import { Download, Image as ImageIcon } from "lucide-react";

type OutputFormat = "image/webp" | "image/jpeg" | "image/png";

interface CompressedResult {
  url: string;
  sizeBytes: number;
  width: number;
  height: number;
  fileName: string;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function ImageCompressorTool() {
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [quality, setQuality] = useState(0.8);
  const [format, setFormat] = useState<OutputFormat>("image/webp");
  const [maxWidth, setMaxWidth] = useState<number>(1600);
  const [result, setResult] = useState<CompressedResult | null>(null);
  const [error, setError] = useState<string>("");

  function compress(
    file: File,
    targetFormat: OutputFormat,
    targetQuality: number,
    targetMaxWidth: number
  ) {
    setError("");
    const reader = new FileReader();
    reader.onload = () => {
      const img = new window.Image();
      img.onload = () => {
        const scale =
          targetMaxWidth > 0 && img.width > targetMaxWidth
            ? targetMaxWidth / img.width
            : 1;
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          setError("Canvas 2D context unavailable.");
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);

        canvas.toBlob(
          (blob) => {
            if (!blob) {
              setError("Failed to encode image.");
              return;
            }
            const ext = targetFormat.split("/")[1];
            const base = file.name.replace(/\.[^.]+$/, "");
            setResult((prev) => {
              if (prev?.url) URL.revokeObjectURL(prev.url);
              return {
                url: URL.createObjectURL(blob),
                sizeBytes: blob.size,
                width,
                height,
                fileName: `${base}-compressed.${ext}`,
              };
            });
          },
          targetFormat,
          targetQuality
        );
      };
      img.onerror = () => setError("Could not decode the selected image.");
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setOriginalFile(file);
    compress(file, format, quality, maxWidth);
  }

  function reprocess(
    nextFormat = format,
    nextQuality = quality,
    nextMaxWidth = maxWidth
  ) {
    if (originalFile) {
      compress(originalFile, nextFormat, nextQuality, nextMaxWidth);
    }
  }

  const savings =
    originalFile && result
      ? Math.round((1 - result.sizeBytes / originalFile.size) * 100)
      : 0;

  return (
    <div className="space-y-6">
      <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-8 text-center transition hover:border-indigo-400 hover:bg-indigo-50/40">
        <ImageIcon className="h-8 w-8 text-indigo-600" />
        <span className="mt-2 text-sm font-semibold text-slate-900">
          {originalFile ? originalFile.name : "Choose a PNG, JPEG, or WebP image"}
        </span>
        <span className="mt-1 text-xs text-slate-500">
          Processed 100% locally in your browser — never uploaded
        </span>
        <input
          type="file"
          accept="image/png,image/jpeg,image/webp"
          onChange={handleFileChange}
          className="hidden"
        />
      </label>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label
            htmlFor="img-format"
            className="text-xs font-semibold text-slate-700"
          >
            Output Format
          </label>
          <select
            id="img-format"
            value={format}
            onChange={(e) => {
              const next = e.target.value as OutputFormat;
              setFormat(next);
              reprocess(next, quality, maxWidth);
            }}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
          >
            <option value="image/webp">WebP (Smallest)</option>
            <option value="image/jpeg">JPEG</option>
            <option value="image/png">PNG (Lossless)</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="img-quality"
            className="text-xs font-semibold text-slate-700"
          >
            Quality: {Math.round(quality * 100)}%
          </label>
          <input
            id="img-quality"
            type="range"
            min={0.1}
            max={1}
            step={0.05}
            value={quality}
            onChange={(e) => {
              const next = Number(e.target.value);
              setQuality(next);
              reprocess(format, next, maxWidth);
            }}
            className="mt-3 w-full accent-indigo-600"
          />
        </div>

        <div>
          <label
            htmlFor="img-width"
            className="text-xs font-semibold text-slate-700"
          >
            Max Width (px)
          </label>
          <input
            id="img-width"
            type="number"
            min={100}
            max={8000}
            value={maxWidth}
            onChange={(e) => {
              const next = Number(e.target.value) || 1600;
              setMaxWidth(next);
              reprocess(format, quality, next);
            }}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
      </div>

      {error ? (
        <p className="rounded-lg bg-rose-50 p-3 text-xs font-medium text-rose-700">
          {error}
        </p>
      ) : null}

      {originalFile && result ? (
        <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center">
          <div className="space-y-1 text-xs">
            <p className="font-semibold text-slate-900">
              Original: {formatBytes(originalFile.size)} → Compressed:{" "}
              {formatBytes(result.sizeBytes)}
            </p>
            <p className="text-slate-600">
              Dimensions: {result.width}×{result.height}px •{" "}
              <span
                className={
                  savings > 0 ? "font-semibold text-emerald-700" : "text-slate-600"
                }
              >
                {savings > 0 ? `${savings}% smaller` : "Encoded"}
              </span>
            </p>
          </div>
          <a
            href={result.url}
            download={result.fileName}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
          >
            <Download className="h-3.5 w-3.5" />
            Download Image
          </a>
        </div>
      ) : null}
    </div>
  );
}
