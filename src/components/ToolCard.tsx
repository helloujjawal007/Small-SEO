import Link from "next/link";
import { ArrowRight, Cpu, Globe } from "lucide-react";
import type { ToolDefinition } from "@/types/tool";

interface ToolCardProps {
  tool: ToolDefinition;
}

export function ToolCard({ tool }: ToolCardProps) {
  const isClient = tool.executionMode === "client";

  return (
    <Link
      href={`/tools/${tool.slug}`}
      className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-indigo-300 hover:shadow-md"
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
              isClient
                ? "bg-emerald-50 text-emerald-700"
                : "bg-sky-50 text-sky-700"
            }`}
          >
            {isClient ? (
              <>
                <Cpu className="h-3 w-3" />
                Browser
              </>
            ) : (
              <>
                <Globe className="h-3 w-3" />
                Server
              </>
            )}
          </span>
          {tool.badge ? (
            <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700">
              {tool.badge}
            </span>
          ) : null}
        </div>

        <h3 className="mt-3 text-base font-semibold text-slate-900 group-hover:text-indigo-600">
          {tool.title}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
          {tool.shortDescription}
        </p>
      </div>

      <div className="mt-4 flex items-center text-xs font-semibold text-indigo-600">
        <span>Open tool</span>
        <ArrowRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
      </div>
    </Link>
  );
}
