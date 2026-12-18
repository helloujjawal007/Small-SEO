import Link from "next/link";
import { ChevronRight, Cpu, Globe, HelpCircle } from "lucide-react";
import type { ReactNode } from "react";
import {
  getCategoryById,
  getToolBySlug,
  SITE_NAME,
  SITE_URL,
} from "@/data/tools";
import type { ToolDefinition } from "@/types/tool";
import { ToolCard } from "./ToolCard";

interface ToolPageTemplateProps {
  tool: ToolDefinition;
  children: ReactNode;
}

export function ToolPageTemplate({ tool, children }: ToolPageTemplateProps) {
  const category = getCategoryById(tool.category);
  const relatedTools = tool.relatedSlugs
    .map((slug) => getToolBySlug(slug))
    .filter((t): t is ToolDefinition => Boolean(t));

  const toolUrl = `${SITE_URL}/tools/${tool.slug}`;

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: tool.title,
    description: tool.shortDescription,
    url: toolUrl,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: tool.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: SITE_NAME,
        item: SITE_URL,
      },
      ...(category
        ? [
            {
              "@type": "ListItem",
              position: 2,
              name: category.name,
              item: `${SITE_URL}/categories/${category.id}`,
            },
          ]
        : []),
      {
        "@type": "ListItem",
        position: category ? 3 : 2,
        name: tool.title,
        item: toolUrl,
      },
    ],
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Breadcrumbs */}
      <nav
        aria-label="Breadcrumb"
        className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-slate-500"
      >
        <Link href="/" className="hover:text-indigo-600">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        {category ? (
          <>
            <Link
              href={`/categories/${category.id}`}
              className="hover:text-indigo-600"
            >
              {category.name}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
          </>
        ) : null}
        <span className="font-medium text-slate-900">{tool.title}</span>
      </nav>

      {/* Header */}
      <header className="mb-8">
        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
              tool.executionMode === "client"
                ? "bg-emerald-50 text-emerald-700"
                : "bg-sky-50 text-sky-700"
            }`}
          >
            {tool.executionMode === "client" ? (
              <>
                <Cpu className="h-3.5 w-3.5" />
                Runs locally in your browser
              </>
            ) : (
              <>
                <Globe className="h-3.5 w-3.5" />
                Live server check
              </>
            )}
          </span>
          {category ? (
            <Link
              href={`/categories/${category.id}`}
              className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-200"
            >
              {category.name}
            </Link>
          ) : null}
        </div>

        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          {tool.title}
        </h1>
        <p className="mt-2 max-w-3xl text-base text-slate-600">
          {tool.shortDescription}
        </p>
      </header>

      {/* Tool Workspace */}
      <section
        aria-label={`${tool.title} workspace`}
        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6"
      >
        {children}
      </section>

      {/* How to use & Explanation */}
      <div className="mt-12 grid gap-8 lg:grid-cols-3">
        <section className="rounded-xl border border-slate-200 bg-slate-50 p-6 lg:col-span-1">
          <h2 className="text-base font-bold text-slate-900">How to use</h2>
          <ol className="mt-4 space-y-3 text-sm text-slate-700">
            {tool.howTo.map((step, index) => (
              <li key={step} className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">
                  {index + 1}
                </span>
                <span className="leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <article className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 lg:col-span-2">
          <h2 className="text-lg font-bold text-slate-900">
            Why &amp; when to use {tool.title}
          </h2>
          {tool.explanation.map((paragraph) => (
            <p
              key={paragraph.slice(0, 40)}
              className="text-sm leading-7 text-slate-600"
            >
              {paragraph}
            </p>
          ))}
        </article>
      </div>

      {/* FAQs */}
      <section className="mt-12">
        <h2 className="flex items-center gap-2 text-xl font-bold text-slate-900">
          <HelpCircle className="h-5 w-5 text-indigo-600" />
          Frequently Asked Questions
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {tool.faqs.map((faq) => (
            <div
              key={faq.question}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <h3 className="text-sm font-semibold text-slate-900">
                {faq.question}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Related tools */}
      {relatedTools.length > 0 ? (
        <section className="mt-12">
          <h2 className="text-xl font-bold text-slate-900">Related Tools</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {relatedTools.map((rel) => (
              <ToolCard key={rel.slug} tool={rel} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
