import { SettingsContext } from "@/context/SettingsContext";
import { useContext } from "react";
import { Button, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AuthContext } from "../../context/AuthContext";

export default function Profile() {
  const { signOut } = useContext(AuthContext);
  const { settings, updateSettings } = useContext(SettingsContext);

  return (
    <SafeAreaView>
      <Button title="Sign Out" onPress={signOut} />
      <Text>{settings.readingGoal}</Text>
      <Button
        title="Test"
        onPress={() => updateSettings({ readingGoal: 20 })}
      ></Button>
    </SafeAreaView>
  );
}
