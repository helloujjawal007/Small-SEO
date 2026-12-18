import { ToolDirectory } from "@/components/ToolDirectory";
import { TOOL_CATEGORIES, TOOLS } from "@/data/tools";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <ToolDirectory tools={TOOLS} categories={TOOL_CATEGORIES} />
    </div>
  );
}
