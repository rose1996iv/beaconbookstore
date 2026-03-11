import { defaultCmsData, defaultPosts, defaultSiteContent } from "@/lib/cms/defaults";
import { readJsonFile, writeJsonFile } from "@/lib/cms/store";
import type {
  Book,
  Category,
  Collection,
  Post,
  SiteContent,
  Testimonial,
} from "@/lib/types";

const FILES = {
  books: "books.json",
  posts: "posts.json",
  site: "site.json",
} as const;

function sortPosts(posts: Post[]) {
  return [...posts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export async function getCmsBooks() {
  return (await readJsonFile<Book[]>(FILES.books)) ?? defaultCmsData.books;
}

export async function saveCmsBooks(books: Book[]) {
  await writeJsonFile(FILES.books, books);
  return books;
}

export async function getCmsBookBySlug(slug: string) {
  const books = await getCmsBooks();
  return books.find((book) => book.slug === slug);
}

export async function getCmsBookById(id: string) {
  const books = await getCmsBooks();
  return books.find((book) => book.id === id);
}

export async function upsertCmsBook(book: Book) {
  const books = await getCmsBooks();
  const existingIndex = books.findIndex((entry) => entry.id === book.id);
  const nextBooks = [...books];

  if (existingIndex >= 0) {
    nextBooks[existingIndex] = book;
  } else {
    nextBooks.unshift(book);
  }

  await saveCmsBooks(nextBooks);
  return book;
}

export async function deleteCmsBook(id: string) {
  const books = await getCmsBooks();
  const nextBooks = books.filter((book) => book.id !== id);
  await saveCmsBooks(nextBooks);
}

export async function getCmsPosts() {
  const posts = (await readJsonFile<Post[]>(FILES.posts)) ?? defaultPosts;
  return sortPosts(posts);
}

export async function getPublishedCmsPosts() {
  const posts = await getCmsPosts();
  return posts.filter((post) => post.status === "published");
}

export async function getCmsPostBySlug(slug: string) {
  const posts = await getCmsPosts();
  return posts.find((post) => post.slug === slug);
}

export async function getCmsPostById(id: string) {
  const posts = await getCmsPosts();
  return posts.find((post) => post.id === id);
}

export async function saveCmsPosts(posts: Post[]) {
  await writeJsonFile(FILES.posts, sortPosts(posts));
  return posts;
}

export async function upsertCmsPost(post: Post) {
  const posts = await getCmsPosts();
  const existingIndex = posts.findIndex((entry) => entry.id === post.id);
  const nextPosts = [...posts];

  if (existingIndex >= 0) {
    nextPosts[existingIndex] = post;
  } else {
    nextPosts.unshift(post);
  }

  await saveCmsPosts(nextPosts);
  return post;
}

export async function deleteCmsPost(id: string) {
  const posts = await getCmsPosts();
  const nextPosts = posts.filter((post) => post.id !== id);
  await saveCmsPosts(nextPosts);
}

export async function getCmsSiteContent() {
  return (await readJsonFile<SiteContent>(FILES.site)) ?? defaultSiteContent;
}

export async function saveCmsSiteContent(site: SiteContent) {
  await writeJsonFile(FILES.site, site);
  return site;
}

export function getCmsCategories(): Category[] {
  return defaultCmsData.categories;
}

export function getCmsCollections(): Collection[] {
  return defaultCmsData.collections;
}

export function getCmsTestimonials(): Testimonial[] {
  return defaultCmsData.testimonials;
}
