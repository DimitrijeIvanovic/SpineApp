import BookCard from "@/components/BookCard";
import ReminderTimePicker from "@/components/ReminderTimePicker";
import { AuthContext } from "@/context/AuthContext";
import { BooksContext } from "@/context/BooksContext";
import { SettingsContext } from "@/context/SettingsContext";
import { requestNotificationPermission } from "@/services/notifications";
import { router } from "expo-router";
import { useContext, useEffect, useState } from "react";
import { Alert, Button, Switch, Text, TextInput } from "react-native";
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
    <SafeAreaView>
      <Text>
        {readThisYearCount} / {settings.readingGoal} books read in {currentYear}
      </Text>

      <Button title="-" onPress={() => saveGoal(settings.readingGoal - 1)} />
      <TextInput
        value={goalInput}
        onChangeText={setGoalInput}
        keyboardType="number-pad"
      />
      <Button title="+" onPress={() => saveGoal(settings.readingGoal + 1)} />
      <Button title="Save" onPress={handleSaveGoal} />

      <Text>Recently viewed</Text>
      {recentlyViewedBooks.length === 0 ? (
        <Text>No books viewed yet</Text>
      ) : (
        recentlyViewedBooks.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            onPress={() =>
              router.push({ pathname: "/books/[id]", params: { id: book.id } })
            }
          />
        ))
      )}

      <Text>Daily reminder</Text>
      <Switch value={settings.reminder} onValueChange={handleReminderToggle} />
      {settings.reminder && (
        <ReminderTimePicker
          currentTime={settings.timeOfDay}
          onChange={(time) => updateSettings({ timeOfDay: time })}
        />
      )}

      <Button title="Sign out" onPress={signOut} />
    </SafeAreaView>
  );
};

export default Profile;
