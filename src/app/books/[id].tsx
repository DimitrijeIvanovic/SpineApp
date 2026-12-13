import StatusPicker from "@/components/StatusPicker";
import { BooksContext } from "@/context/BooksContext";
import { Link, useLocalSearchParams } from "expo-router";
import { useContext } from "react";
import {
  ActivityIndicator,
  Alert,
  Button,
  Image,
  Text,
  View,
} from "react-native";
import type { BookStatus } from "../../../types/types";

export default function BookDetail() {
  const { books, loading, updateBookInLibrary } = useContext(BooksContext);
  const { id } = useLocalSearchParams<{ id: string }>();
  const bookId = Number(id);
  const book = books.find((b) => b.id === bookId);

  if (loading) {
    return <ActivityIndicator />;
  }

  if (!book) {
    return <Text>Book not found.</Text>;
  }

  const handleStatusChange = async (newBookStatus: BookStatus) => {
    await updateBookInLibrary(bookId, {
      status: newBookStatus,
      finished_at: newBookStatus === "read" ? new Date().toISOString() : null,
    });
  };

  const savePage = async (newPage: number) => {
    if (newPage < 0) {
      Alert.alert("Page can't be negative.");
      return;
    }
    if (book.total_pages && newPage > book.total_pages) {
      Alert.alert(`This book only has ${book.total_pages} pages`);
      return;
    }

    await updateBookInLibrary(bookId, { current_page: newPage });
  };
  return (
    <View>
      {book.cover_url ? (
        <Image
          source={{ uri: book.cover_url }}
          style={{ height: 180, width: 120 }}
        ></Image>
      ) : (
        <View style={{ height: 180, width: 120, backgroundColor: "gray" }}>
          <Text>No Cover</Text>
        </View>
      )}

      <Text>Title: {book.title}</Text>
      <Text>Author: {book.author}</Text>
      <Text>Pages: {book.total_pages ?? "Unknown"}</Text>
      <Text>ISBN: {book.isbn ?? "Unknown"}</Text>
      <StatusPicker currentStatus={book.status} onChange={handleStatusChange} />

      {book.total_pages ? (
        <Text>
          {book.current_page}/{book.total_pages}
        </Text>
      ) : (
        <Text>{book.current_page}</Text>
      )}

      <Button
        title="-"
        onPress={() => savePage(book.current_page - 1)}
      ></Button>
      <Button
        title="+"
        onPress={() => savePage(book.current_page + 1)}
      ></Button>
      <Link href={{ pathname: "/books/[id]/review", params: { id } }}>
        Write a review?
      </Link>
    </View>
  );
}
