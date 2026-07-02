import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/contact",
    "/privacy",
    "/emergency",
    "/login",
    "/signup"
  ];

  return routes.map((route) => ({
    url: `https://mindrecover-ai.example.com${route}`,
    lastModified: new Date()
  }));
}
