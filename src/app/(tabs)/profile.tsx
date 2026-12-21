import AppButton from "@/components/AppButton";
import BookCard from "@/components/BookCard";
import ReminderTimePicker from "@/components/ReminderTimePicker";
import { COLORS } from "@/constants/colors";
import { AuthContext } from "@/context/AuthContext";
import { BooksContext } from "@/context/BooksContext";
import { SettingsContext } from "@/context/SettingsContext";
import { requestNotificationPermission } from "@/services/notifications";
import { router } from "expo-router";
import { useContext, useEffect, useState } from "react";
import { Alert, ScrollView, Switch, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { Book } from "../../../types/types";

const Profile = () => {
  const { signOut } = useContext(AuthContext);
  const { books } = useContext(BooksContext);
  const { settings, updateSettings } = useContext(SettingsContext);
  const [goalInput, setGoalInput] = useState<string>("");

  useEffect(() => {
    setGoalInput(String(settings.readingGoal));
  }, [settings.readingGoal]);

  const saveGoal = (newGoal: number) => {
    if (newGoal < 1) {
      Alert.alert("Goal can't be smaller than 1!");
      return;
    }
    updateSettings({ readingGoal: newGoal });
  };

  const handleSaveGoal = () => {
    if (goalInput.trim() === "") {
      Alert.alert("Please enter a reading goal");
      return;
    }

    const goal = Number(goalInput);
    if (!Number.isInteger(goal)) {
      Alert.alert("Must be a valid number");
      return;
    }

    saveGoal(goal);
  };

  const handleReminderToggle = async (enabled: boolean) => {
    if (!enabled) {
      updateSettings({ reminder: false });
      return;
    }

    const granted = await requestNotificationPermission();

    if (!granted) {
      Alert.alert(
        "Notifications are disabled. Enable them in Settings to get reminders.",
      );
      return;
    }

    updateSettings({ reminder: true });
  };

  const currentYear = new Date().getFullYear();

  const booksReadThisYear = books.filter(
    (b) =>
      b.status === "read" &&
      b.finished_at !== null &&
      new Date(b.finished_at).getFullYear() === currentYear,
  );

  const readThisYearCount = booksReadThisYear.length;

  const recentlyViewedBooks = settings.recentlyViewedIds
    .map((id) => books.find((b) => b.id === id))
    .filter((book): book is Book => book !== undefined);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.paper }}>
      <ScrollView
        contentContainerClassName="gap-4 px-4 pb-10"
        automaticallyAdjustKeyboardInsets
      >
        <Text className="mt-2 text-3xl font-bold text-ink">Profile</Text>

        <View className="gap-3 rounded-2xl bg-card p-4 shadow-sm">
          <Text className="text-xs font-semibold uppercase tracking-wider text-muted">
            Reading goal
          </Text>
          <Text className="text-lg font-semibold text-ink">
            {readThisYearCount} / {settings.readingGoal} books read in{" "}
            {currentYear}
          </Text>
          <View className="flex-row items-center gap-2">
            <AppButton
              title="-"
              variant="secondary"
              size="sm"
              onPress={() => saveGoal(settings.readingGoal - 1)}
            />
            <TextInput
              className="flex-1 rounded-xl border border-line bg-paper h-10 px-3 text-center text-[16px] text-ink"
              value={goalInput}
              onChangeText={setGoalInput}
              keyboardType="number-pad"
            />
            <AppButton
              title="+"
              variant="secondary"
              size="sm"
              onPress={() => saveGoal(settings.readingGoal + 1)}
            />
            <AppButton title="Save" size="sm" onPress={handleSaveGoal} />
          </View>
        </View>

        <View className="gap-3">
          <Text className="text-xl font-bold text-ink">Recently viewed</Text>
          {recentlyViewedBooks.length === 0 ? (
            <Text className="text-muted">No books viewed yet</Text>
          ) : (
            recentlyViewedBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                onPress={() =>
                  router.push({
                    pathname: "/books/[id]",
                    params: { id: book.id },
                  })
                }
              />
            ))
          )}
        </View>

        <View className="gap-3 rounded-2xl bg-card p-4 shadow-sm">
          <View className="flex-row items-center justify-between">
            <Text className="text-base font-semibold text-ink">
              Daily reminder
            </Text>
            <Switch
              trackColor={{ true: COLORS.accent, false: COLORS.line }}
              value={settings.reminder}
              onValueChange={handleReminderToggle}
            />
          </View>
          {settings.reminder && (
            <ReminderTimePicker
              currentTime={settings.timeOfDay}
              onChange={(time) => updateSettings({ timeOfDay: time })}
            />
          )}
        </View>

        <AppButton title="Sign out" variant="danger" onPress={signOut} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default Profile;
