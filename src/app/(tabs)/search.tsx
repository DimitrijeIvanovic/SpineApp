import SearchResultCard from "@/components/SearchResultCard";
import { type OpenLibraryDoc, searchBooks } from "@/services/openLibrary";
import { Link } from "expo-router";
import { useState } from "react";
import { Button, FlatList, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Search() {
  const [search, setSearch] = useState<string>("");
  const [results, setResults] = useState<OpenLibraryDoc[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async () => {
    try {
      if (search.trim() === "") {
        return;
      }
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
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Link href={"/scan"}>Scan barcode</Link>
      <TextInput
        onChangeText={setSearch}
        onSubmitEditing={handleSearch}
        value={search}
        placeholder="Title, author or ISBN"
      />
      <Button title="Search Books" onPress={handleSearch}></Button>
      <FlatList
        data={results}
        keyExtractor={(item) => item.key}
        renderItem={({ item }) => (
          <SearchResultCard result={item} onAdd={() => {}} />
        )}
      />
    </SafeAreaView>
  );
}
