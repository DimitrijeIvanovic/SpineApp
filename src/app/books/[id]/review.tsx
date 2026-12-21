import StarRating from "@/components/StarRating";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Button,
  TextInput,
  View,
} from "react-native";
import { getReview, saveReview } from "../../../../supabase/reviews";
import type { Rating } from "../../../../types/types";

const WriteReview = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [score, setScore] = useState<Rating | null>(null);
  const [text, setText] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  const [hasReview, setHasReview] = useState<boolean>(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        const reviewResult = await getReview(Number(id));
        if (reviewResult) {
          setScore(reviewResult.rating);
          setText(reviewResult.text);
          setHasReview(true);
        }
      } catch (e) {
        if (e instanceof Error) {
          Alert.alert(e.message);
        } else {
          Alert.alert("Something went wrong, try again.");
        }
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [id]);

  const handleSave = async () => {
    if (!score) {
      Alert.alert("You haven't submitted a score yet.");
      return;
    }
    if (text.trim() === "") {
      Alert.alert("Review must have text.");
      return;
    }

    try {
      await saveReview(Number(id), score, text.trim());
      router.back();
    } catch (e) {
      if (e instanceof Error) {
        Alert.alert(e.message);
      } else {
        Alert.alert("Something went wrong, try again.");
      }
    }
  };

  return (
    <View>
      {loading && <ActivityIndicator />}
      <StarRating rating={score} onRate={setScore} />
      <TextInput
        multiline
        value={text}
        onChangeText={setText}
        placeholder="Your review"
        style={{ height: 120 }}
      />
      <Button
        title={hasReview ? "Update review" : "Submit review"}
        onPress={handleSave}
      />
    </View>
  );
};

export default WriteReview;
