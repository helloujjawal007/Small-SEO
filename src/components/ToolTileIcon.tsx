import {
  Activity,
  Calculator,
  Code2,
  FileText,
  Globe,
  Image as ImageIcon,
  Search,
  Settings,
  Tags,
  Type,
} from "lucide-react";
import type { ToolCategoryId } from "@/types/tool";

export function CategoryIcon({
  category,
  className = "h-5 w-5",
}: {
  category: ToolCategoryId;
  className?: string;
}) {
  switch (category) {
    case "text":
      return <Type className={className} />;
    case "images":
      return <ImageIcon className={className} />;
    case "pdf":
      return <FileText className={className} />;
    case "keywords":
      return <Search className={className} />;
    case "website-management":
      return <Settings className={className} />;
    case "website-tracking":
      return <Activity className={className} />;
    case "domains":
      return <Globe className={className} />;
    case "meta-tags":
      return <Tags className={className} />;
    case "development":
      return <Code2 className={className} />;
    case "calculators":
      return <Calculator className={className} />;
  }
}
