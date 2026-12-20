import BookCard from "@/components/BookCard";
import ListEmptyComponent from "@/components/ListEmptyComponent";
import SortPicker from "@/components/SortPicker";
import StatusFilter from "@/components/StatusFilter";
import { BooksContext } from "@/context/BooksContext";
import { SettingsContext } from "@/context/SettingsContext";
import { router } from "expo-router";
import { useContext, useState } from "react";
import { FlatList, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { StatusFilterValue } from "../../../types/types";

export default function Library() {
  const { books } = useContext(BooksContext);
  const { settings, updateSettings } = useContext(SettingsContext);
  const [filter, setFilter] = useState<StatusFilterValue>("all");

  const filteredBooks = books.filter(
    (b) => b.status === filter || filter === "all",
  );

  const sortedBooks = filteredBooks.sort((a, b) => {
    if (settings.sorting === "author") {
      return a.author.localeCompare(b.author);
    }
    if (settings.sorting === "title") {
      return a.title.localeCompare(b.title);
    }
    if (settings.sorting === "added_at") {
      return b.added_at.localeCompare(a.added_at);
    }
    if (settings.sorting === "total_pages") {
      return (a.total_pages ?? 0) - (b.total_pages ?? 0);
    }
    return 0;
  });

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Text>Library</Text>
      <StatusFilter currentChoice={filter} onChange={setFilter} />
      <SortPicker
        currentSorting={settings.sorting}
        onChange={(newSort) => updateSettings({ sorting: newSort })}
      />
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
