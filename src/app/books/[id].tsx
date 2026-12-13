import { BooksContext } from "@/context/BooksContext";
import { Link, useLocalSearchParams } from "expo-router";
import { useContext } from "react";
import { ActivityIndicator, Text, View } from "react-native";

export default function BookDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { books, loading } = useContext(BooksContext);
  const bookId = Number(id);
  const book = books.find((b) => b.id === bookId);

  if (loading) {
    return <ActivityIndicator />;
  }

  if (!book) {
    return <Text>Book not found.</Text>;
  }
  return (
    <View>
      <Text>{book.title}</Text>
      <Text>{book.author}</Text>
      <Link href={{ pathname: "/books/[id]/review", params: { id } }}>
        Write review
      </Link>
    </View>
  );
}
