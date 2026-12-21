import type { MetadataRoute } from "next";

const SITE_URL = "https://hanuberarilor.ro";
const LOCALES = ["ro", "en"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/restaurante",
    "/meniu",
    "/evenimente",
    "/promotii",
    "/oferte-craciun",
    "/promotii/revelion-2027",
    "/rezervari",
    "/termeni",
    "/cookies",
    "/confidentialitate",
    "/sustenabilitate",
  ];

  return routes.flatMap((route) =>
    LOCALES.map((locale): MetadataRoute.Sitemap[number] => ({
      url: `${SITE_URL}/${locale}${route}`,
      changeFrequency: route === "" ? "weekly" : "monthly",
      priority: route === "" ? 1 : route === "/rezervari" || route === "/restaurante" ? 0.9 : 0.7,
      alternates: {
        languages: {
          ro: `${SITE_URL}/ro${route}`,
          en: `${SITE_URL}/en${route}`,
        },
      },
    }))
  );
}
