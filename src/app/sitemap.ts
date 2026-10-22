import type { MetadataRoute } from "next";
import { guides } from "@/data/updates";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000"
).replace(/\/$/, "");

const routes = [
  { path: "", priority: 1 },
  { path: "/about", priority: 0.7 },
  { path: "/admissions", priority: 0.9 },
  { path: "/school", priority: 0.9 },
  { path: "/school/academics", priority: 0.7 },
  { path: "/school/classes", priority: 0.7 },
  { path: "/school/teachers", priority: 0.6 },
  { path: "/school/admissions", priority: 0.8 },
  { path: "/school/calendar", priority: 0.6 },
  { path: "/school/facilities", priority: 0.6 },
  { path: "/madrasah", priority: 0.9 },
  { path: "/madrasah/programmes", priority: 0.8 },
  { path: "/madrasah/quran", priority: 0.7 },
  { path: "/madrasah/hifz", priority: 0.7 },
  { path: "/madrasah/tajweed", priority: 0.7 },
  { path: "/madrasah/arabic", priority: 0.7 },
  { path: "/madrasah/islamic-studies", priority: 0.7 },
  { path: "/madrasah/teachers", priority: 0.6 },
  { path: "/madrasah/admissions", priority: 0.8 },
  { path: "/madrasah/schedule", priority: 0.6 },
  { path: "/news", priority: 0.6 },
  { path: "/gallery", priority: 0.5 },
  { path: "/contact", priority: 0.7 },
  { path: "/privacy", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = routes.map((route) => ({
    url: `${siteUrl}${route.path}`,
    changeFrequency: route.path === "" || route.path === "/news" ? "weekly" : "monthly",
    priority: route.priority,
  }));

  const guidePages: MetadataRoute.Sitemap = guides.map((guide) => ({
    url: `${siteUrl}/news/${guide.slug}`,
    changeFrequency: "yearly",
    priority: 0.5,
  }));

  return [...pages, ...guidePages];
}
