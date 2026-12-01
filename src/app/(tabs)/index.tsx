import { BooksContext } from "@/context/BooksContext";
import { Link } from "expo-router";
import { useContext } from "react";
import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Library() {
  const { books } = useContext(BooksContext);
  return (
    <SafeAreaView>
      <Text>Library</Text>
      <Link href={{ pathname: "/books/[id]", params: { id: 1 } }}>
        View book
      </Link>
      <Text>{books.length}</Text>
    </SafeAreaView>
  );
}
