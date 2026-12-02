import { Link } from "expo-router";
import { Text, View } from "react-native";

const ListEmptyComponent = () => {
  return (
    <View>
      <Text>No Books Found.</Text>
      <Link href="/search">Search for a book</Link>
    </View>
  );
};

export default ListEmptyComponent;
