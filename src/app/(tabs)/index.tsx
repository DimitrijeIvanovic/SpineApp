import BookCard from "@/components/BookCard";
import { BooksContext } from "@/context/BooksContext";
import { router } from "expo-router";
import { useContext } from "react";
import { FlatList, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Library() {
  const { books } = useContext(BooksContext);
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Text>Library</Text>
      <FlatList
        data={books}
        renderItem={({ item }) => (
          <BookCard
            book={item}
            onPress={() =>
              router.push({ pathname: "/books/[id]", params: { id: item.id } })
            }
          />
        )}
        keyExtractor={(item) => item.id.toString()}
      />
    </SafeAreaView>
  );
}
