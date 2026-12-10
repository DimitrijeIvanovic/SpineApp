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
