// Query-functies voor de tabel `reviews`. Een boek heeft maximaal één review.
import type { Rating, Review } from "../types/types";
import { supabase } from "./client";

const REVIEW_COLUMNS = "id, book_id, rating, text, created_at";

/** De review van een boek, of null als er nog geen is. */
export async function getReview(bookId: number): Promise<Review | null> {
  const { data, error } = await supabase
    .from("reviews")
    .select(REVIEW_COLUMNS)
    .eq("book_id", bookId)
    .maybeSingle();

  if (error) throw error;
  return data as Review | null;
}

/**
 * Bewaart de review van een boek: maakt ze aan als er nog geen is,
 * en overschrijft de bestaande anders.
 */
export async function saveReview(
  bookId: number,
  rating: Rating,
  text: string,
): Promise<Review> {
  const { data, error } = await supabase
    .from("reviews")
    .upsert({ book_id: bookId, rating, text }, { onConflict: "book_id" })
    .select(REVIEW_COLUMNS)
    .single();

  if (error) throw error;
  return data as Review;
}

/** Verwijdert de review van een boek. */
export async function deleteReview(bookId: number): Promise<void> {
  const { error } = await supabase
    .from("reviews")
    .delete()
    .eq("book_id", bookId);
  if (error) throw error;
}
