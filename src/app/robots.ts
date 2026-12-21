import type { MetadataRoute } from "next";
import { contact } from "@/lib/content";

export default function robots(): MetadataRoute.Robots {
  const base = contact.site.replace(/\/+$/, "");

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}