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
      <Text>{book.status}</Text>
    </Pressable>
  );
};

export default BookCard;
