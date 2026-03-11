import type { Metadata } from "next";

export const siteConfig = {
  name: "Beacon Bookstore",
  shortName: "Beacon",
  description:
    "A peaceful Christian bookstore for Myanmar readers to discover Gospel-centered books in Myanmar and English.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
    "http://localhost:3000",
  navigation: [
    { href: "/", label: "Home" },
    { href: "/shop", label: "Shop" },
    { href: "/categories", label: "Categories" },
    { href: "/journal", label: "Journal" },
    { href: "/about", label: "About" },
    { href: "/faq", label: "FAQ" },
    { href: "/contact", label: "Contact" },
  ],
  footerGroups: [
    {
      title: "Shop",
      links: [
        { href: "/shop", label: "All Books" },
        { href: "/categories/myanmar-books", label: "Myanmar Books" },
        { href: "/categories/english-books", label: "English Books" },
        { href: "/cart", label: "Cart" },
      ],
    },
    {
      title: "Support",
      links: [
        { href: "/contact", label: "Contact Us" },
        { href: "/journal", label: "Journal" },
        { href: "/faq", label: "FAQ" },
        { href: "/order-tracking", label: "Order Tracking" },
        { href: "/account", label: "Account" },
      ],
    },
    {
      title: "Policies",
      links: [
        { href: "/privacy-policy", label: "Privacy Policy" },
        { href: "/terms", label: "Terms & Conditions" },
        { href: "/shipping-policy", label: "Shipping Policy" },
        { href: "/refund-policy", label: "Return & Refund Policy" },
      ],
    },
  ],
} as const;

type MetadataInput = {
  title: string;
  description: string;
  path?: string;
};

export function createMetadata({
  title,
  description,
  path = "/",
}: MetadataInput): Metadata {
  const fullTitle =
    title === siteConfig.name ? title : `${title} | ${siteConfig.name}`;
  const url = new URL(path, siteConfig.url);

  return {
    metadataBase: new URL(siteConfig.url),
    title: fullTitle,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: siteConfig.name,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
