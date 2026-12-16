import type { MetadataRoute } from "next";
import { categories, products } from "@/domain/catalog";
import { journalArticles } from "@/domain/journal";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const staticRoutes = [
    "",
    "/shop",
    "/materials",
    "/journal",
    "/about",
    "/projects",
    "/services",
    "/trade",
    "/help",
    "/delivery",
    "/returns",
    "/privacy",
    "/terms",
  ];

  return [
    ...staticRoutes.map((route) => ({ url: `${siteUrl}${route}` })),
    ...categories.map((category) => ({ url: `${siteUrl}/categories/${category.slug}` })),
    ...products.map((product) => ({ url: `${siteUrl}/products/${product.slug}` })),
    ...journalArticles.map((article) => ({ url: `${siteUrl}/journal/${article.slug}` })),
  ];
}
