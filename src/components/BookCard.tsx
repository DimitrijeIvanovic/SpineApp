import { STATUS_LABELS } from "@/services/print";
import { Image, Pressable, Text, View } from "react-native";
import type { Book } from "../../types/types";

interface BookCardProps {
  book: Book;
  onPress: () => void;
}

const BookCard = ({ book, onPress }: BookCardProps) => {
  return (
    <Pressable
      onPress={onPress}
      className="flex-row gap-3 rounded-2xl bg-card p-3 shadow-sm active:opacity-80"
    >
      <View className="h-24 w-16 overflow-hidden rounded-md bg-line">
        {book.cover_url && (
          <Image source={{ uri: book.cover_url }} className="h-full w-full" />
        )}
      </View>
      <View className="flex-1 justify-center gap-1">
        <Text className="text-base font-semibold text-ink" numberOfLines={2}>
          {book.title}
        </Text>
        <Text className="text-sm text-muted" numberOfLines={1}>
          {book.author}
        </Text>
        <View className="mt-1 self-start rounded-full bg-accent-soft px-2.5 py-0.5">
          <Text className="text-xs font-medium text-accent">
            {STATUS_LABELS[book.status]}
          </Text>
        </View>
      </View>
    </Pressable>
  );
};

export default BookCard;
