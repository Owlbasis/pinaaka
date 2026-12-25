import type { MetadataRoute } from "next";
import { approvalGuidePath, automationPath, mvpChecklistPath, mvpPath, myGlimpsePath, siteUrl } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", mvpPath, automationPath, approvalGuidePath, myGlimpsePath, mvpChecklistPath].map((path) => ({ url: `${siteUrl}${path}` }));
}
