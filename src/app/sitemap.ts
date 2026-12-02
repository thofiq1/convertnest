import { SITE_URL } from "@/lib/site";
import { tools } from "@/lib/tools";
import { blogPosts } from "@/lib/blog";
import { sizePages, pdfSizePages } from "@/lib/sizePages";
import { examPages } from "@/lib/examPages";
import type { MetadataRoute } from "next";

// Last update of the tool, size, exam and static pages. Change this on each
// release that touches them. Blog posts use their own date below.
const SITE_UPDATED = new Date("2026-12-02");

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL;

  const toolPages = tools.map((tool) => ({
    url: `${baseUrl}/${tool.slug}`,
    lastModified: SITE_UPDATED,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const sizeLandingPages = [...pdfSizePages, ...sizePages].map((p) => ({
    url: `${baseUrl}/${p.slug}`,
    lastModified: SITE_UPDATED,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const examLandingPages = examPages.map((p) => ({
    url: `${baseUrl}/${p.slug}`,
    lastModified: SITE_UPDATED,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const blogPages = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    {
      url: baseUrl,
      lastModified: SITE_UPDATED,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: SITE_UPDATED,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: SITE_UPDATED,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: SITE_UPDATED,
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: SITE_UPDATED,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    ...toolPages,
    ...sizeLandingPages,
    ...examLandingPages,
    ...blogPages,
  ];
}
