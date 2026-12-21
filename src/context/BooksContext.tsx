import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  addBook,
  deleteBook,
  getBooks,
  updateBook,
  type BookChanges,
  type NewBook,
} from "../../supabase/books";
import type { Book } from "../../types/types";
import { AuthContext } from "./AuthContext";

interface IBooksContext {
  books: Book[];
  loading: boolean;
  error: string | null;
  reload: () => void;
  addBookToLibrary: (book: NewBook) => Promise<string | null>;
  updateBookInLibrary: (
    id: number,
    changes: BookChanges,
  ) => Promise<string | null>;
  deleteBookFromLibrary: (id: number) => Promise<string | null>;
}

export const BooksContext = createContext<IBooksContext>({
  books: [],
  loading: false,
  error: null,
  reload: () => {},
  addBookToLibrary: async () => null,
  updateBookInLibrary: async () => null,
  deleteBookFromLibrary: async () => null,
});

const BooksProvider = ({ children }: { children: ReactNode }) => {
  const { session } = useContext(AuthContext);
  const userId = session?.user.id;

  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [trigger, setTrigger] = useState<number>(0);

  useEffect(() => {
    if (!userId) {
      setBooks([]);
      return;
    }

    let cancel = false;
    const loadData = async () => {
      setLoading(true);
      setError(null);
      try {
        const booksResult = await getBooks();
        if (cancel) return;
        setBooks(booksResult);
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("Something went wrong when loading the books.");
        }
      } finally {
        setLoading(false);
      }
    };
    loadData();

    return () => {
      cancel = true;
    };
  }, [userId, trigger]);

  const reload = () => {
    setTrigger((trigger) => trigger + 1);
  };

  const addBookToLibrary = async (book: NewBook): Promise<string | null> => {
    const alreadyInLibrary = book.isbn
      ? books.some((b) => b.isbn === book.isbn)
      : books.some((b) => b.title === book.title && b.author === book.author);
    if (alreadyInLibrary) {
      return "This book is already in your library.";
    }
    try {
      const bookResult = await addBook(book);
      setBooks((currentBooks) => [...currentBooks, bookResult]);
      return null;
    } catch (err) {
      if (err instanceof Error) {
        return err.message;
      } else {
        return "Something went wrong when adding the book.";
      }
    }
  };

  const updateBookInLibrary = async (
    id: number,
    changes: BookChanges,
  ): Promise<string | null> => {
    try {
      const bookResult = await updateBook(id, changes);
      setBooks((currentBooks) =>
        currentBooks.map((b) => (b.id === bookResult.id ? bookResult : b)),
      );
      return null;
    } catch (e) {
      if (e instanceof Error) {
        return e.message;
      } else {
        return "Something went wrong when updating the book.";
      }
    }
  };

  const deleteBookFromLibrary = async (id: number): Promise<string | null> => {
    try {
      await deleteBook(id);
      setBooks((currentBooks) => currentBooks.filter((book) => book.id !== id));
      return null;
    } catch (e) {
      if (e instanceof Error) {
        return e.message;
      } else {
        return "Something went wrong when deleting the book.";
      }
    }
  };

  return (
    <BooksContext.Provider
      value={{
        books: books,
        loading: loading,
        error: error,
        reload: reload,
        addBookToLibrary,
        updateBookInLibrary,
        deleteBookFromLibrary,
      }}
    >
      {children}
    </BooksContext.Provider>
  );
};

export default BooksProvider;
