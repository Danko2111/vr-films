import type { MetadataRoute } from "next";
import { mainNav, siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...mainNav.map((item) => item.href)].map((path) => ({
    url: new URL(path, siteConfig.url).toString(),
  }));
}
