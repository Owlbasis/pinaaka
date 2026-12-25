import type { MetadataRoute } from "next";
import { automationPath, mvpPath, siteUrl } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", mvpPath, automationPath].map((path) => ({ url: `${siteUrl}${path}` }));
}
