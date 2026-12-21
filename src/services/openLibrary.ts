import type { NewBook } from "../../supabase/books";
import type { BookStatus } from "../../types/types";

export interface OpenLibraryDoc {
  title: string;
  author_name?: string[];
  cover_i?: number;
  isbn?: string[];
  number_of_pages_median?: number;
  key: string;
}

export interface OpenLibraryResponse {
  docs: OpenLibraryDoc[];
}

export async function searchBooks(query: string): Promise<OpenLibraryDoc[]> {
  const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&fields=title,author_name,cover_i,isbn,number_of_pages_median,key&limit=20`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`OpenLibrary error: ${response.status}`);
  const data: OpenLibraryResponse = await response.json();
  return data.docs;
}

export function getCoverUrl(coverId: number): string {
  return `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`;
}

export function toNewBook(
  doc: OpenLibraryDoc,
  status: BookStatus = "to_read",
): NewBook {
  const newBook: NewBook = {
    title: doc.title,
    author: doc.author_name ? doc.author_name.join(", ") : "Unknown author",
    isbn: doc.isbn ? doc.isbn[0] : null,
    cover_url: doc.cover_i ? getCoverUrl(doc.cover_i) : null,
    total_pages: doc.number_of_pages_median ? doc.number_of_pages_median : null,
    current_page: 0,
    status,
    finished_at: null,
  };
  return newBook;
}
