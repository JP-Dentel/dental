import type { MetadataRoute } from "next";
import { CLINIC_INFO } from "./data/clinic";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/studio", "/studio/"],
      },
    ],
    sitemap: `${CLINIC_INFO.siteUrl}/sitemap.xml`,
  };
}
