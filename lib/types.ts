export type LanguageCode = "Myanmar" | "English";
export type PurchaseVariant = "print" | "pdf";
export type DeliveryType = "physical" | "digital";
export type ContentStatus = "draft" | "published";

export type Category = {
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  accent: string;
};

export type Book = {
  id: string;
  slug: string;
  title: string;
  author: string;
  price: number;
  currency: "MMK";
  stripeAmount: number;
  stripeCurrency: "usd";
  description: string;
  shortDescription: string;
  language: LanguageCode;
  categories: string[];
  stock: number;
  featured?: boolean;
  bestSeller?: boolean;
  newArrival?: boolean;
  specialCollection?: string;
  pages: number;
  format: "Paperback" | "Hardcover";
  isbn: string;
  publishedYear: number;
  coverTheme: {
    background: string;
    foreground: string;
    accent: string;
  };
};

export type PurchaseOption = {
  key: PurchaseVariant;
  label: string;
  formatLabel: string;
  price: number;
  currency: "MMK";
  stripeAmount: number;
  stripeCurrency: "usd";
  stock: number | null;
  deliveryType: DeliveryType;
  note: string;
};

export type Testimonial = {
  name: string;
  location: string;
  quote: string;
};

export type Post = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverTheme: {
    background: string;
    foreground: string;
    accent: string;
  };
  author: string;
  status: ContentStatus;
  publishedAt: string;
  tags: string[];
};

export type Collection = {
  slug: string;
  title: string;
  description: string;
  categorySlugs: string[];
};

export type CartItem = {
  cartKey: string;
  id: string;
  bookId: string;
  slug: string;
  title: string;
  author: string;
  language: LanguageCode;
  variant: PurchaseVariant;
  variantLabel: string;
  formatLabel: string;
  deliveryType: DeliveryType;
  price: number;
  currency: "MMK";
  stripeAmount: number;
  stripeCurrency: "usd";
  quantity: number;
  stock: number;
  coverTheme: Book["coverTheme"];
};

export type SiteContent = {
  home: {
    heroEyebrow: string;
    heroTitle: string;
    heroDescription: string;
    readerNote: string;
    missionTitle: string;
    missionBody: string;
  };
  newsletter: {
    title: string;
    description: string;
  };
  ministry: {
    title: string;
    body: string;
  };
  contact: {
    email: string;
    location: string;
    hours: string;
  };
};

