import type { OpenLibraryDoc } from "@/services/openLibrary";
import { Button, Text, View } from "react-native";

interface SearchResultCardProps {
  result: OpenLibraryDoc;
  onAdd: () => void;
  added: boolean;
}

const SearchResultCard = ({ result, onAdd, added }: SearchResultCardProps) => {
  const authors = result.author_name
    ? result.author_name.join(", ")
    : "Unknown author.";
  return (
    <View>
      <Text>{result.title}</Text>
      <Text>{authors}</Text>
      <Button
        title={added ? "Added" : "+ Add"}
        onPress={onAdd}
        disabled={added}
      ></Button>
    </View>
  );
};

export default SearchResultCard;
