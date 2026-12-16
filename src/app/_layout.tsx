import BooksProvider from "@/context/BooksContext";
import { SettingsProvider } from "@/context/SettingsContext";
import { Stack } from "expo-router";
import { useContext } from "react";
import { ActivityIndicator } from "react-native";
import "../../global.css";
import AuthProvider, { AuthContext } from "../context/AuthContext";

const RootNavigator = () => {
  const { loading, session } = useContext(AuthContext);

  if (loading) {
    return <ActivityIndicator />;
  }

  return (
    <Stack>
      <Stack.Protected guard={session === null}>
        <Stack.Screen name="login" options={{ title: "Login" }} />
      </Stack.Protected>

      <Stack.Protected guard={session !== null}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="books/[id]" options={{ title: "BookName" }} />
        <Stack.Screen
          name="scan"
          options={{ presentation: "modal", title: "Scan" }}
        />
        <Stack.Screen name="books/[id]/review" options={{ title: "Review" }} />
      </Stack.Protected>
    </Stack>
  );
};

export default function RootLayout() {
  return (
    <AuthProvider>
      <SettingsProvider>
        <BooksProvider>
          <RootNavigator />
        </BooksProvider>
      </SettingsProvider>
    </AuthProvider>
  );
}
