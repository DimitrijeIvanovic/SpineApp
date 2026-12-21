import SearchResultCard from "@/components/SearchResultCard";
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
  Button,
  FlatList,
  Text,
  TextInput,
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
    <SafeAreaView style={{ flex: 1 }}>
      <Button
        title="Scan barcode"
        onPress={() => router.push({ pathname: "/scan" })}
      />
      <TextInput
        onChangeText={setSearch}
        onSubmitEditing={handleSearch}
        value={search}
        placeholder="Title, author or ISBN"
      />
      <Button title="Search books" onPress={handleSearch} />
      {loading && <ActivityIndicator />}
      {error && <Text>{error}</Text>}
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
      />
    </SafeAreaView>
  );
};

export default Search;
