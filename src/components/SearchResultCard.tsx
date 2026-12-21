import AppButton from "@/components/AppButton";
import { type OpenLibraryDoc, getCoverUrl } from "@/services/openLibrary";
import { Image, Text, View } from "react-native";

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
    <View className="flex-row gap-3 rounded-2xl bg-card p-3 shadow-sm">
      <View className="h-24 w-16 overflow-hidden rounded-md bg-line">
        {coverUrl && (
          <Image source={{ uri: coverUrl }} className="h-full w-full" />
        )}
      </View>
      <View className="flex-1 justify-between gap-2">
        <View className="gap-1">
          <Text className="text-base font-semibold text-ink" numberOfLines={2}>
            {result.title}
          </Text>
          <Text className="text-sm text-muted" numberOfLines={1}>
            {authors}
          </Text>
        </View>
        <AppButton
          title={added ? "Added" : "+ Add"}
          size="sm"
          className="self-start"
          onPress={onAdd}
          disabled={added}
        />
      </View>
    </View>
  );
};

export default SearchResultCard;
