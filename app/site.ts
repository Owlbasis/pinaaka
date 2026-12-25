import type { Metadata } from "next";

export const siteUrl = "https://www.charcoallabs.com";
export const bookingUrl = "https://calendar.app.google/2Q9w7NuDhySy6LHA9";
export const talentFormUrl = "https://forms.gle/BgGQK3o2tJCiJosx9";
export const mvpChecklistPath = "/mvp-scope-checklist";
export const mvpPath = "/mvp-development";
export const automationPath = "/business-process-automation";
export const myGlimpsePath = "/work/myglimpse";
export const approvalGuidePath = "/replace-spreadsheet-approvals";

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: "Charcoal Labs",
      type: "website",
      images: [{ url: "/logo.png", width: 443, height: 321, alt: "Charcoal Labs" }],
    },
    twitter: { card: "summary", title, description, images: ["/logo.png"] },
  };
}
