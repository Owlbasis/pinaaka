import type { MetadataRoute } from "next";
import { approvalGuidePath, automationPath, mvpPath, myGlimpsePath, siteUrl } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", mvpPath, automationPath, approvalGuidePath, myGlimpsePath].map((path) => ({ url: `${siteUrl}${path}` }));
}
