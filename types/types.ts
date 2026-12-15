export type Rating = 1 | 2 | 3 | 4 | 5;
export type BookStatus = "to_read" | "reading" | "read";
export type Sorting = "author" | "title" | "added_at" | "total_pages";
export type StatusFilterValue = BookStatus | "all";

export interface Book {
  id: number;
  isbn: string | null;
  title: string;
  author: string;
  cover_url: string | null;
  total_pages: number | null;
  current_page: number;
  status: BookStatus;
  added_at: string;
  finished_at: string | null;
}

export interface Review {
  id: number;
  book_id: number;
  rating: Rating;
  text: string;
  created_at: string;
}

export interface Settings {
  readingGoal: number;
  sorting: Sorting;
  reminder: boolean;
  timeOfDay: string;
  favoriteBookIds: number[];
  recentlyViewedIds: number[];
}
