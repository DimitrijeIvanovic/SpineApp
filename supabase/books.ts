// Query-functies voor de tabel `books`.
// Elke functie geeft getypeerde data terug of gooit een fout (vang die op met try/catch).
// Supabase filtert zelf op de ingelogde gebruiker via de policies in schema.sql.
import type { Book } from "../types/types";
import { supabase } from "./client";

// Alleen de kolommen die in de interface Book staan (user_id blijft weg).
const BOOK_COLUMNS =
  "id, isbn, title, author, cover_url, total_pages, current_page, status, added_at, finished_at";

// Wat je meegeeft bij een nieuw boek: alles behalve wat Supabase zelf invult.
export type NewBook = Omit<Book, "id" | "added_at">;

// Wat je kan wijzigen: elk veld behalve id en added_at, en niet verplicht.
export type BookChanges = Partial<Omit<Book, "id" | "added_at">>;

/** Alle boeken van de ingelogde gebruiker, nieuwste eerst. */
export async function getBooks(): Promise<Book[]> {
  const { data, error } = await supabase
    .from("books")
    .select(BOOK_COLUMNS)
    .order("added_at", { ascending: false });

  if (error) throw error;
  return data as Book[];
}

/** Eén boek op id, of null als het niet bestaat. */
export async function getBook(id: number): Promise<Book | null> {
  const { data, error } = await supabase
    .from("books")
    .select(BOOK_COLUMNS)
    .eq("id", id)
    .maybeSingle();

  if (error) throw error;
  return data as Book | null;
}

/** Voegt een boek toe en geeft het opgeslagen boek terug (met id en added_at). */
export async function addBook(book: NewBook): Promise<Book> {
  const { data, error } = await supabase
    .from("books")
    .insert(book)
    .select(BOOK_COLUMNS)
    .single();

  if (error) throw error;
  return data as Book;
}

/** Wijzigt een of meer velden van een boek en geeft het bijgewerkte boek terug. */
export async function updateBook(
  id: number,
  changes: BookChanges,
): Promise<Book> {
  const { data, error } = await supabase
    .from("books")
    .update(changes)
    .eq("id", id)
    .select(BOOK_COLUMNS)
    .single();

  if (error) throw error;
  return data as Book;
}

/** Verwijdert een boek. De review van dat boek wordt automatisch mee verwijderd. */
export async function deleteBook(id: number): Promise<void> {
  const { error } = await supabase.from("books").delete().eq("id", id);
  if (error) throw error;
}
