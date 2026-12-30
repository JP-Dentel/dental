import type { MetadataRoute } from "next";
import { CLINIC_INFO } from "./data/clinic";
import { fetchSanityPosts } from "./lib/sanity";

export const dynamic = "force-static";

const KIDS_SERVICE_SLUGS = [
  "pediatric-checkups-fluoride-care",
  "pit-and-fissure-sealants",
  "pediatric-fillings-and-crowns",
  "baby-tooth-pulp-therapy",
  "space-maintainers-growth-guidance",
  "habit-breaking-appliances",
  "laser-tongue-lip-tie-release",
  "sedation-special-needs-dentistry",
];

const ADULT_SERVICE_SLUGS = [
  "general-and-preventive-dentistry",
  "restorative-dentistry",
  "root-canal-treatment",
  "crowns-and-bridges",
  "orthodontics-and-aligners",
  "smile-makeover-and-cosmetic-dentistry",
  "dental-implants",
  "dentures-and-removable-prosthodontics",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = CLINIC_INFO.siteUrl;
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/services`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/services/kids`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${baseUrl}/services/adult`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    ...KIDS_SERVICE_SLUGS.map((slug) => ({
      url: `${baseUrl}/services/kids/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...ADULT_SERVICE_SLUGS.map((slug) => ({
      url: `${baseUrl}/services/adult/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];

  let blogRoutes: MetadataRoute.Sitemap = [];
  try {
    const posts = await fetchSanityPosts();
    blogRoutes = posts.map((post) => ({
      url: `${baseUrl}/blog/post?slug=${encodeURIComponent(post.slug)}`,
      lastModified: post.publishedAt ? new Date(post.publishedAt) : now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));
  } catch {
    blogRoutes = [];
  }

  return [...staticRoutes, ...blogRoutes];
}
