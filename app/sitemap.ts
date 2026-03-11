import type { MetadataRoute } from "next";

import {
  getCmsBooks,
  getCmsCategories,
  getPublishedCmsPosts,
} from "@/lib/cms/repository";
import { siteConfig } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = [
    "",
    "/shop",
    "/categories",
    "/journal",
    "/about",
    "/contact",
    "/faq",
    "/cart",
    "/checkout",
    "/checkout/success",
    "/checkout/cancel",
    "/account",
    "/order-tracking",
    "/privacy-policy",
    "/terms",
    "/shipping-policy",
    "/refund-policy",
  ];

  const [books, posts] = await Promise.all([
    getCmsBooks(),
    getPublishedCmsPosts(),
  ]);
  const categories = getCmsCategories();

  return [
    ...staticRoutes.map((route) => ({
      url: `${siteConfig.url}${route}`,
    })),
    ...books.map((book) => ({
      url: `${siteConfig.url}/shop/${book.slug}`,
    })),
    ...categories.map((category) => ({
      url: `${siteConfig.url}/categories/${category.slug}`,
    })),
    ...posts.map((post) => ({
      url: `${siteConfig.url}/journal/${post.slug}`,
    })),
  ];
}
