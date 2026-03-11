import { AdminShell } from "@/components/admin/admin-shell";
import { BooksManager } from "@/components/admin/books-manager";
import { getCmsBooks, getCmsCategories } from "@/lib/cms/repository";

export default async function AdminBooksPage() {
  const books = await getCmsBooks();
  const categories = getCmsCategories();

  return (
    <AdminShell
      title="Books"
      description="Create and update print and PDF-ready catalog entries with clearer editing sections, searchable saved items, and Burmese-friendly input styling. These records also feed the versioned API layer for future mobile apps."
    >
      <BooksManager initialBooks={books} categories={categories} />
    </AdminShell>
  );
}
