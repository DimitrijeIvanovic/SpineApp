import AppButton from "@/components/AppButton";
import StarRating from "@/components/StarRating";
import { COLORS } from "@/constants/colors";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  Text,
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
    <ScrollView
      className="flex-1 bg-paper"
      contentContainerClassName="gap-4 p-4"
      automaticallyAdjustKeyboardInsets
    >
      {loading && <ActivityIndicator color={COLORS.accent} />}
      <View className="items-center gap-2 rounded-2xl bg-card p-4 shadow-sm">
        <Text className="text-xs font-semibold uppercase tracking-wider text-muted">
          Your rating
        </Text>
        <StarRating rating={score} onRate={setScore} />
      </View>
      <TextInput
        className="h-40 rounded-2xl border border-line bg-card p-4 text-base text-ink"
        placeholderTextColor={COLORS.muted}
        multiline
        value={text}
        onChangeText={setText}
        placeholder="Your review"
      />
      <AppButton
        title={hasReview ? "Update review" : "Submit review"}
        onPress={handleSave}
      />
    </ScrollView>
  );
};

export default WriteReview;
