import type { MetadataRoute } from "next";
import { approvalGuidePath, automationPath, mvpPath, siteUrl } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", mvpPath, automationPath, approvalGuidePath].map((path) => ({ url: `${siteUrl}${path}` }));
}
