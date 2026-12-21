import AppButton from "@/components/AppButton";
import SearchResultCard from "@/components/SearchResultCard";
import { COLORS } from "@/constants/colors";
import { BooksContext } from "@/context/BooksContext";
import {
  type OpenLibraryDoc,
  searchBooks,
  toNewBook,
} from "@/services/openLibrary";
import { router } from "expo-router";
import { useContext, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Search = () => {
  const { addBookToLibrary } = useContext(BooksContext);
  const [search, setSearch] = useState<string>("");
  const [results, setResults] = useState<OpenLibraryDoc[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [addedKeys, setAddedKeys] = useState<string[]>([]);

  const handleSearch = async () => {
    if (search.trim() === "") {
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const result = await searchBooks(search);
      setResults(result);
    } catch (e) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError("Something went wrong when searching for a book.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async (result: OpenLibraryDoc) => {
    const newBook = toNewBook(result);
    const message = await addBookToLibrary(newBook);

    if (message) {
      Alert.alert("Could not add book", message);
      return;
    }

    setAddedKeys((currentKeys) => [...currentKeys, result.key]);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.paper }}>
      <View className="flex-1 px-4">
        <Text className="mb-3 mt-2 text-3xl font-bold text-ink">Search</Text>
        <View className="mb-3 flex-row gap-2">
          <TextInput
            className="flex-1 rounded-xl border border-line bg-card h-12 px-4 text-[16px] text-ink"
            placeholderTextColor={COLORS.muted}
            onChangeText={setSearch}
            onSubmitEditing={handleSearch}
            value={search}
            placeholder="Title, author or ISBN"
          />
          <AppButton title="Search books" onPress={handleSearch} />
        </View>
        <AppButton
          title="Scan barcode"
          variant="secondary"
          className="mb-4"
          onPress={() => router.push({ pathname: "/scan" })}
        />
        {loading && (
          <ActivityIndicator color={COLORS.accent} className="my-4" />
        )}
        {error && <Text className="mb-2 text-danger">{error}</Text>}
        <FlatList
          data={results}
          keyExtractor={(item) => item.key}
          renderItem={({ item }) => (
            <SearchResultCard
              result={item}
              onAdd={() => handleAdd(item)}
              added={addedKeys.includes(item.key)}
            />
          )}
          contentContainerClassName="gap-3 pb-8"
        />
      </View>
    </SafeAreaView>
  );
};

export default Search;
