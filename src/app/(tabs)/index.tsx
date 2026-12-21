import BookCard from "@/components/BookCard";
import ListEmptyComponent from "@/components/ListEmptyComponent";
import SortPicker from "@/components/SortPicker";
import StatusFilter from "@/components/StatusFilter";
import { BooksContext } from "@/context/BooksContext";
import { SettingsContext } from "@/context/SettingsContext";
import { buildBooksHtml } from "@/services/print";
import * as Print from "expo-print";
import { router } from "expo-router";
import { useContext, useState } from "react";
import { Alert, Button, FlatList, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { StatusFilterValue } from "../../../types/types";

const PRINT_CANCELLED_MESSAGE = "Printing did not complete";

const Library = () => {
  const { books, loading, error, reload } = useContext(BooksContext);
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

  const handlePrint = async () => {
    if (sortedBooks.length === 0) {
      Alert.alert("There are no books to print");
      return;
    }
    const html = buildBooksHtml(sortedBooks, "My SpineApp library");

    try {
      await Print.printAsync({ html });
    } catch (e) {
      if (e instanceof Error) {
        if (e.message.includes(PRINT_CANCELLED_MESSAGE)) {
          return;
        }
        Alert.alert(e.message);
      } else {
        Alert.alert("Something went wrong, please try again.");
      }
    }
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Text>Library</Text>
      <StatusFilter currentChoice={filter} onChange={setFilter} />
      <SortPicker
        currentSorting={settings.sorting}
        onChange={(newSort) => updateSettings({ sorting: newSort })}
      />
      <Button title="Print list" onPress={handlePrint} />

      {error && <Text>{error}</Text>}
      <FlatList
        data={sortedBooks}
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
        refreshing={loading}
        onRefresh={reload}
      />
    </SafeAreaView>
  );
};

export default Library;
