import ReminderTimePicker from "@/components/ReminderTimePicker";
import { BooksContext } from "@/context/BooksContext";
import { SettingsContext } from "@/context/SettingsContext";
import { useContext, useEffect, useState } from "react";
import { Alert, Button, Switch, Text, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AuthContext } from "../../context/AuthContext";

export default function Profile() {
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

  const currentYear = new Date().getFullYear();

  const booksReadThisYear = books.filter(
    (b) =>
      b.status === "read" &&
      b.finished_at !== null &&
      new Date(b.finished_at).getFullYear() === currentYear,
  );

  const readThisYearCount = booksReadThisYear.length;

  return (
    <SafeAreaView>
      <Button title="Sign Out" onPress={signOut} />
      <Text>Daily reminder</Text>
      <Switch
        value={settings.reminder}
        onValueChange={(enabled) => updateSettings({ reminder: enabled })}
      />
      {settings.reminder && (
        <ReminderTimePicker
          currentTime={settings.timeOfDay}
          onChange={(time) => updateSettings({ timeOfDay: time })}
        />
      )}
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
    </SafeAreaView>
  );
}
