import { STATUS_LABELS } from "@/services/print";
import { Pressable, Text } from "react-native";
import type { Book } from "../../types/types";

interface BookCardProps {
  book: Book;
  onPress: () => void;
}

const BookCard = ({ book, onPress }: BookCardProps) => {
  return (
    <Pressable onPress={onPress}>
      <Text>{book.title}</Text>
      <Text>{book.author}</Text>
      <Text>{STATUS_LABELS[book.status]}</Text>
    </Pressable>
  );
};

export default BookCard;
