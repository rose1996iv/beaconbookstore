import {
  getCmsBookBySlug,
  getCmsBooks,
  getCmsCategories,
} from "@/lib/cms/repository";
import type { Book } from "@/lib/types";

export async function getFeaturedBooks() {
  const books = await getCmsBooks();
  return books.filter((book) => book.featured).slice(0, 4);
}

export async function getNewArrivals() {
  const books = await getCmsBooks();
  return books.filter((book) => book.newArrival).slice(0, 4);
}

export async function getBestSellers() {
  const books = await getCmsBooks();
  return books.filter((book) => book.bestSeller).slice(0, 4);
}

export async function getBooksByCategory(slug: string) {
  const books = await getCmsBooks();
  return books.filter((book) => book.categories.includes(slug));
}

export async function getRelatedBooks(book: Book) {
  const books = await getCmsBooks();
  return books
    .filter(
      (candidate) =>
        candidate.id !== book.id &&
        candidate.categories.some((category) => book.categories.includes(category)),
    )
    .slice(0, 4);
}

export async function queryBooks({
  search,
  category,
  language,
  sort,
}: {
  search?: string;
  category?: string;
  language?: string;
  sort?: string;
}) {
  const books = await getCmsBooks();
  const normalizedSearch = search?.trim().toLowerCase();

  const filtered = books.filter((book) => {
    const matchesSearch =
      !normalizedSearch ||
      [
        book.title,
        book.author,
        book.shortDescription,
        book.description,
        ...book.categories,
      ]
        .join(" ")
        .toLowerCase()
        .includes(normalizedSearch);

    const matchesCategory = !category || book.categories.includes(category);
    const matchesLanguage = !language || book.language === language;

    return matchesSearch && matchesCategory && matchesLanguage;
  });

  const sorted = [...filtered];

  switch (sort) {
    case "price-asc":
      sorted.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      sorted.sort((a, b) => b.price - a.price);
      break;
    case "title":
      sorted.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case "newest":
      sorted.sort((a, b) => b.publishedYear - a.publishedYear);
      break;
    default:
      sorted.sort((a, b) => {
        const scoreA = Number(Boolean(a.featured)) + Number(Boolean(a.bestSeller));
        const scoreB = Number(Boolean(b.featured)) + Number(Boolean(b.bestSeller));
        return scoreB - scoreA;
      });
  }

  return sorted;
}

export async function getCategoryBySlug(slug: string) {
  return getCmsCategories().find((category) => category.slug === slug);
}

export async function getBookForCheckout(slug: string) {
  return getCmsBookBySlug(slug);
}
