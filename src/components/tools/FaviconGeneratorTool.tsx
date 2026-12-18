"use client";

import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import { CopyButton } from "@/components/CopyButton";

const SIZES = [16, 32, 180, 192] as const;

interface GeneratedIcon {
  size: number;
  dataUrl: string;
}

const FAVICON_HTML = `<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />`;

export function FaviconGeneratorTool() {
  const [text, setText] = useState("TC");
  const [bgColor, setBgColor] = useState("#4f46e5");
  const [fgColor, setFgColor] = useState("#ffffff");
  const [icons, setIcons] = useState<GeneratedIcon[]>([]);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      const generated: GeneratedIcon[] = SIZES.map((size) => {
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        if (ctx) {
          const radius = Math.round(size * 0.2);
          ctx.fillStyle = bgColor;
          ctx.beginPath();
          ctx.roundRect(0, 0, size, size, radius);
          ctx.fill();

          ctx.fillStyle = fgColor;
          ctx.font = `bold ${Math.round(size * 0.48)}px system-ui, sans-serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(
            (text || "A").slice(0, 2),
            size / 2,
            size / 2 + size * 0.03
          );
        }
        return { size, dataUrl: canvas.toDataURL("image/png") };
      });
      setIcons(generated);
    });
    return () => cancelAnimationFrame(raf);
  }, [text, bgColor, fgColor]);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label
            htmlFor="fav-text"
            className="text-xs font-semibold text-slate-700"
          >
            Initials or Emoji (1–2 chars)
          </label>
          <input
            id="fav-text"
            type="text"
            maxLength={2}
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label
            htmlFor="fav-bg"
            className="text-xs font-semibold text-slate-700"
          >
            Background Color
          </label>
          <input
            id="fav-bg"
            type="color"
            value={bgColor}
            onChange={(e) => setBgColor(e.target.value)}
            className="mt-1 h-10 w-full cursor-pointer rounded-lg border border-slate-300 p-1"
          />
        </div>
        <div>
          <label
            htmlFor="fav-fg"
            className="text-xs font-semibold text-slate-700"
          >
            Text Color
          </label>
          <input
            id="fav-fg"
            type="color"
            value={fgColor}
            onChange={(e) => setFgColor(e.target.value)}
            className="mt-1 h-10 w-full cursor-pointer rounded-lg border border-slate-300 p-1"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {icons.map((icon) => (
          <div
            key={icon.size}
            className="flex flex-col items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-4"
          >
            <span className="text-xs font-semibold text-slate-700">
              {icon.size}×{icon.size} PNG
            </span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={icon.dataUrl}
              alt={`${icon.size}x${icon.size} favicon preview`}
              width={Math.min(64, Math.max(24, icon.size))}
              height={Math.min(64, Math.max(24, icon.size))}
              className="my-4 rounded shadow-2xs"
            />
            <a
              href={icon.dataUrl}
              download={
                icon.size === 180
                  ? "apple-touch-icon.png"
                  : `favicon-${icon.size}x${icon.size}.png`
              }
              className="inline-flex items-center gap-1 rounded-lg bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-2xs ring-1 ring-slate-200 hover:bg-slate-100"
            >
              <Download className="h-3.5 w-3.5" />
              Download
            </a>
          </div>
        ))}
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-700">
            HTML &lt;head&gt; Snippet
          </span>
          <CopyButton text={FAVICON_HTML} label="Copy HTML" />
        </div>
        <pre className="overflow-auto rounded-xl bg-slate-900 p-4 text-xs text-slate-100">
          <code>{FAVICON_HTML}</code>
        </pre>
      </div>
    </div>
  );
}
