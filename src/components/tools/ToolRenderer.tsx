"use client";

import dynamic from "next/dynamic";

const MetaTagGeneratorTool = dynamic(() =>
  import("./MetaTagGeneratorTool").then((m) => m.MetaTagGeneratorTool)
);
const OpenGraphGeneratorTool = dynamic(() =>
  import("./OpenGraphGeneratorTool").then((m) => m.OpenGraphGeneratorTool)
);
const RobotsTxtGeneratorTool = dynamic(() =>
  import("./RobotsTxtGeneratorTool").then((m) => m.RobotsTxtGeneratorTool)
);
const XmlSitemapGeneratorTool = dynamic(() =>
  import("./XmlSitemapGeneratorTool").then((m) => m.XmlSitemapGeneratorTool)
);
const WordCounterTool = dynamic(() =>
  import("./WordCounterTool").then((m) => m.WordCounterTool)
);
const SmallTextGeneratorTool = dynamic(() =>
  import("./SmallTextGeneratorTool").then((m) => m.SmallTextGeneratorTool)
);
const KeywordDensityTool = dynamic(() =>
  import("./KeywordDensityTool").then((m) => m.KeywordDensityTool)
);
const LongTailKeywordTool = dynamic(() =>
  import("./LongTailKeywordTool").then((m) => m.LongTailKeywordTool)
);
const ImageCompressorTool = dynamic(() =>
  import("./ImageCompressorTool").then((m) => m.ImageCompressorTool)
);
const FaviconGeneratorTool = dynamic(() =>
  import("./FaviconGeneratorTool").then((m) => m.FaviconGeneratorTool)
);
const JsonViewerTool = dynamic(() =>
  import("./JsonViewerTool").then((m) => m.JsonViewerTool)
);
const HtmlViewerTool = dynamic(() =>
  import("./HtmlViewerTool").then((m) => m.HtmlViewerTool)
);
const TextToBinaryTool = dynamic(() =>
  import("./TextToBinaryTool").then((m) => m.TextToBinaryTool)
);
const AgeCalculatorTool = dynamic(() =>
  import("./AgeCalculatorTool").then((m) => m.AgeCalculatorTool)
);
const HoursCalculatorTool = dynamic(() =>
  import("./HoursCalculatorTool").then((m) => m.HoursCalculatorTool)
);
const SeoAuditTool = dynamic(() =>
  import("./SeoAuditTool").then((m) => m.SeoAuditTool)
);
const RedirectCheckerTool = dynamic(() =>
  import("./RedirectCheckerTool").then((m) => m.RedirectCheckerTool)
);
const ServerStatusTool = dynamic(() =>
  import("./ServerStatusTool").then((m) => m.ServerStatusTool)
);
const PageSpeedTestTool = dynamic(() =>
  import("./PageSpeedTestTool").then((m) => m.PageSpeedTestTool)
);
const GeoIpBrowserTool = dynamic(() =>
  import("./GeoIpBrowserTool").then((m) => m.GeoIpBrowserTool)
);
const MergePdfTool = dynamic(() =>
  import("./PdfTools").then((m) => m.MergePdfTool)
);
const SplitPdfTool = dynamic(() =>
  import("./PdfTools").then((m) => m.SplitPdfTool)
);
const RotatePdfTool = dynamic(() =>
  import("./PdfTools").then((m) => m.RotatePdfTool)
);
const DomainAgeTool = dynamic(() =>
  import("./DomainTools").then((m) => m.DomainAgeTool)
);
const DomainHostingTool = dynamic(() =>
  import("./DomainTools").then((m) => m.DomainHostingTool)
);
const OnlineTextEditorTool = dynamic(() =>
  import("./ExtraTextTools").then((m) => m.OnlineTextEditorTool)
);
const SlugGeneratorTool = dynamic(() =>
  import("./ExtraTextTools").then((m) => m.SlugGeneratorTool)
);
const LoremIpsumTool = dynamic(() =>
  import("./ExtraTextTools").then((m) => m.LoremIpsumTool)
);
const SvgConverterTool = dynamic(() =>
  import("./ExtraDevImageTools").then((m) => m.SvgConverterTool)
);
const Base64UrlTool = dynamic(() =>
  import("./ExtraDevImageTools").then((m) => m.Base64UrlTool)
);
const HashPasswordTool = dynamic(() =>
  import("./ExtraDevImageTools").then((m) => m.HashPasswordTool)
);

export function ToolRenderer({ slug }: { slug: string }) {
  switch (slug) {
    case "meta-tag-generator":
      return <MetaTagGeneratorTool />;
    case "open-graph-generator":
      return <OpenGraphGeneratorTool />;
    case "meta-tags-analyzer":
      return <SeoAuditTool slug="meta-tags-analyzer" mode="meta" />;
    case "robots-txt-generator":
      return <RobotsTxtGeneratorTool />;
    case "xml-sitemap-generator":
      return <XmlSitemapGeneratorTool />;
    case "seo-score-checker":
      return <SeoAuditTool slug="seo-score-checker" mode="score" />;
    case "page-speed-test":
      return <PageSpeedTestTool />;
    case "redirect-checker":
      return <RedirectCheckerTool />;
    case "server-status-checker":
      return <ServerStatusTool />;
    case "geo-ip-locator":
      return <GeoIpBrowserTool />;
    case "keyword-density-checker":
      return <KeywordDensityTool />;
    case "long-tail-keyword-generator":
      return <LongTailKeywordTool />;
    case "word-counter":
      return <WordCounterTool />;
    case "small-text-generator":
      return <SmallTextGeneratorTool />;
    case "image-compressor":
      return <ImageCompressorTool />;
    case "favicon-generator":
      return <FaviconGeneratorTool />;
    case "json-viewer":
      return <JsonViewerTool />;
    case "html-viewer":
      return <HtmlViewerTool />;
    case "text-to-binary":
      return <TextToBinaryTool />;
    case "age-calculator":
      return <AgeCalculatorTool />;
    case "hours-calculator":
      return <HoursCalculatorTool />;
    case "merge-pdf":
      return <MergePdfTool />;
    case "split-pdf":
      return <SplitPdfTool />;
    case "rotate-pdf":
      return <RotatePdfTool />;
    case "domain-age-checker":
      return <DomainAgeTool />;
    case "domain-hosting-checker":
      return <DomainHostingTool />;
    case "online-text-editor":
      return <OnlineTextEditorTool />;
    case "slug-generator":
      return <SlugGeneratorTool />;
    case "lorem-ipsum-generator":
      return <LoremIpsumTool />;
    case "svg-converter":
      return <SvgConverterTool />;
    case "base64-url-encoder":
      return <Base64UrlTool />;
    case "hash-generator":
      return <HashPasswordTool />;
    default:
      return (
        <p className="text-sm text-slate-600">
          Tool implementation not found for {slug}.
        </p>
      );
  }
}
