import { Pressable, Text, View } from "react-native";
import { Rating } from "../../types/types";

interface StarRatingProps {
  rating: Rating | null;
  onRate: (newScore: Rating) => void;
}

const stars: Rating[] = [1, 2, 3, 4, 5];

const StarRating = ({ rating, onRate }: StarRatingProps) => {
  const currentRating = rating ?? 0;
  return (
    <View style={{ flexDirection: "row" }}>
      {stars.map((s) => (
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
