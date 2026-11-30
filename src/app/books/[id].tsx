import { Link, useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

export default function BookDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <View>
      <Text>Book {id}</Text>
      <Link href={{ pathname: "/books/[id]/review", params: { id: id } }}>
        Review bekijken
      </Link>
    </View>
  );
}
