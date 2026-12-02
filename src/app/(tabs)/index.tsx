import BookCard from "@/components/BookCard";
import ListEmptyComponent from "@/components/ListEmptyComponent";
import StatusFilter from "@/components/StatusFilter";
import { BooksContext } from "@/context/BooksContext";
import { router } from "expo-router";
import { useContext, useState } from "react";
import { FlatList, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { StatusFilterValue } from "../../../types/types";

export default function Library() {
  const { books } = useContext(BooksContext);
  const [filter, setFilter] = useState<StatusFilterValue>("all");
  const filteredBooks = books.filter(
    (b) => b.status === filter || filter === "all",
  );
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Text>Library</Text>
      <StatusFilter currentChoice={filter} onChange={setFilter} />
      <FlatList
        data={filteredBooks}
        renderItem={({ item }) => (
          <BookCard
            book={item}
            onPress={() =>
              router.push({ pathname: "/books/[id]", params: { id: item.id } })
            }
          />
        )}
        keyExtractor={(item) => item.id.toString()}
        ListEmptyComponent={ListEmptyComponent}
      />
    </SafeAreaView>
  );
}
