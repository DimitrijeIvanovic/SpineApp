import StarRating from "@/components/StarRating";
import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { View } from "react-native";
import { Rating } from "../../../../types/types";

export default function WriteReview() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [score, setScore] = useState<Rating | null>(null);

  return (
    <View>
      <StarRating rating={score} onRate={setScore} />
    </View>
  );
}
