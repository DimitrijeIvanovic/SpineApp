import { Link } from "expo-router";
import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Library() {
  return (
    <SafeAreaView>
      <Text>Library</Text>
      <Link href={{ pathname: "/books/[id]", params: { id: 1 } }}>
        View book
      </Link>
    </SafeAreaView>
  );
}
