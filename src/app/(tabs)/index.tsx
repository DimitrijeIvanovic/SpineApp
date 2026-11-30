import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function Library() {
  return (
    <View>
      <Text>Library</Text>
      <Link href={{ pathname: "/books/[id]", params: { id: 1 } }}>
        View book
      </Link>
    </View>
  );
}
