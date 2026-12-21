import AppButton from "@/components/AppButton";
import BookCard from "@/components/BookCard";
import ListEmptyComponent from "@/components/ListEmptyComponent";
import SortPicker from "@/components/SortPicker";
import StatusFilter from "@/components/StatusFilter";
import { COLORS } from "@/constants/colors";
import { BooksContext } from "@/context/BooksContext";
import { SettingsContext } from "@/context/SettingsContext";
import { buildBooksHtml } from "@/services/print";
import * as Print from "expo-print";
import { router } from "expo-router";
import { useContext, useState } from "react";
import { Alert, FlatList, Text, View } from "react-native";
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
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.paper }}>
      <View className="flex-1 px-4">
        <View className="mb-3 mt-2 flex-row items-center justify-between">
          <Text className="text-3xl font-bold text-ink">Library</Text>
          <AppButton
            title="Print list"
            variant="secondary"
            size="sm"
            onPress={handlePrint}
          />
        </View>
        <StatusFilter currentChoice={filter} onChange={setFilter} />
        <SortPicker
          currentSorting={settings.sorting}
          onChange={(newSort) => updateSettings({ sorting: newSort })}
        />

        {error && <Text className="mb-2 text-danger">{error}</Text>}
        <FlatList
          data={sortedBooks}
          renderItem={({ item }) => (
            <BookCard
              book={item}
              onPress={() =>
                router.push({
                  pathname: "/books/[id]",
                  params: { id: item.id },
                })
              }
            />
          )}
          keyExtractor={(item) => item.id.toString()}
          ListEmptyComponent={ListEmptyComponent}
          refreshing={loading}
          onRefresh={reload}
          contentContainerClassName="gap-3 pb-8"
        />
      </View>
    </SafeAreaView>
  );
};

export default Library;
