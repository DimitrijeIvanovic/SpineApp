import { COLORS } from "@/constants/colors";
import { Link } from "expo-router";
import { Text, View } from "react-native";

const ListEmptyComponent = () => {
  return (
    <View className="items-center gap-2 py-16">
      <Text className="text-base text-muted">No Books Found.</Text>
      <Link
        href="/search"
        style={{ color: COLORS.accent, fontWeight: "600", fontSize: 16 }}
      >
        Search for a book
      </Link>
    </View>
  );
};

export default ListEmptyComponent;
