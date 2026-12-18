export type ToolCategoryId =
  | "meta-tags"
  | "text"
  | "keywords"
  | "website-management"
  | "website-tracking"
  | "domains"
  | "images"
  | "pdf"
  | "development"
  | "calculators";

export type ExecutionMode = "client" | "server";

export interface ToolFaq {
  question: string;
  answer: string;
}

export interface ToolCategory {
  id: ToolCategoryId;
  name: string;
  description: string;
  colorClass: string;
}

export interface ToolDefinition {
  slug: string;
  title: string;
  shortDescription: string;
  category: ToolCategoryId;
  executionMode: ExecutionMode;
  badge?: string;
  popular?: boolean;
  howTo: string[];
  explanation: string[];
  faqs: ToolFaq[];
  relatedSlugs: string[];
}
