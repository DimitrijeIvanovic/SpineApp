import { type OpenLibraryDoc, getCoverUrl } from "@/services/openLibrary";
import { Button, Image, Text, View } from "react-native";

interface SearchResultCardProps {
  result: OpenLibraryDoc;
  onAdd: () => void;
  added: boolean;
}

const SearchResultCard = ({ result, onAdd, added }: SearchResultCardProps) => {
  const authors = result.author_name
    ? result.author_name.join(", ")
    : "Unknown author.";

  const coverUrl = result.cover_i ? getCoverUrl(result.cover_i) : null;

  return (
    <View>
      {coverUrl && (
        <Image source={{ uri: coverUrl }} style={{ width: 60, height: 90 }} />
      )}
      <Text>{result.title}</Text>
      <Text>{authors}</Text>
      <Button
        title={added ? "Added" : "+ Add"}
        onPress={onAdd}
        disabled={added}
      />
    </View>
  );
};

export default SearchResultCard;
