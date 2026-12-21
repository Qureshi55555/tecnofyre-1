import type { MetadataRoute } from "next";
import { cases, contact, services, slug } from "@/lib/content";

const base = contact.site.replace(/\/+$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: "", priority: 1 },
    { path: "/services", priority: 0.9 },
    { path: "/work", priority: 0.8 },
    { path: "/about", priority: 0.7 },
    { path: "/contact", priority: 0.8 },
  ];

  return [
    ...pages.map((p) => ({ url: `${base}${p.path}`, priority: p.priority })),
    ...services.map((s) => ({
      url: `${base}/services/${slug(s.title)}`,
      priority: 0.8,
    })),
    ...cases.map((c) => ({
      url: `${base}/work/${slug(c.title)}`,
      priority: 0.6,
    })),
  ];
}