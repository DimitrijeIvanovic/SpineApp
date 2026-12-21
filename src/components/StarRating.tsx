import { Pressable, Text, View } from "react-native";
import type { Rating } from "../../types/types";

interface StarRatingProps {
  rating: Rating | null;
  onRate: (newScore: Rating) => void;
}

const STARS: Rating[] = [1, 2, 3, 4, 5];

const StarRating = ({ rating, onRate }: StarRatingProps) => {
  const currentRating = rating ?? 0;
  return (
    <View style={{ flexDirection: "row" }}>
      {STARS.map((s) => (
        <Pressable key={s} onPress={() => onRate(s)}>
          <Text style={{ fontSize: 32, color: "#f5b301" }}>
            {s <= currentRating ? "★" : "☆"}
          </Text>
        </Pressable>
      ))}
    </View>
  );
};

export default StarRating;
