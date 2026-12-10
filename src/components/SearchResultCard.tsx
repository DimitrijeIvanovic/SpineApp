import type { OpenLibraryDoc } from "@/services/openLibrary";
import { Button, Text, View } from "react-native";

interface SearchResultCardProps {
  result: OpenLibraryDoc;
  onAdd: () => void;
}

const SearchResultCard = ({ result, onAdd }: SearchResultCardProps) => {
  const authors = result.author_name
    ? result.author_name.join(", ")
    : "Unknown author.";
  return (
    <View>
      <Text>{result.title}</Text>
      <Text>{authors}</Text>
      <Button title="+ Add" onPress={onAdd}></Button>
    </View>
  );
};

export default SearchResultCard;
