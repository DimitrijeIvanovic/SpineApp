import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

export default function WriteReview() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <View>
      <Text>{id}</Text>
    </View>
  );
}
