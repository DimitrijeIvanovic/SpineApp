import { COLORS } from "@/constants/colors";
import AuthProvider, { AuthContext } from "@/context/AuthContext";
import BooksProvider from "@/context/BooksContext";
import { SettingsProvider } from "@/context/SettingsContext";
import * as Notifications from "expo-notifications";
import { Stack } from "expo-router";
import { useContext } from "react";
import { ActivityIndicator, View } from "react-native";
import "../../global.css";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

const RootNavigator = () => {
  const { loading, session } = useContext(AuthContext);

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-paper">
        <ActivityIndicator color={COLORS.accent} />
      </View>
    );
  }

  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: COLORS.paper },
        headerTintColor: COLORS.accent,
        headerTitleStyle: { color: COLORS.ink },
        headerShadowVisible: false,
        headerBackButtonDisplayMode: "minimal",
        contentStyle: { backgroundColor: COLORS.paper },
      }}
    >
      <Stack.Protected guard={session === null}>
        <Stack.Screen name="login" options={{ title: "Login" }} />
      </Stack.Protected>

      <Stack.Protected guard={session !== null}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="books/[id]" options={{ title: "Book" }} />
        <Stack.Screen
          name="scan"
          options={{ presentation: "modal", title: "Scan" }}
        />
        <Stack.Screen name="books/[id]/review" options={{ title: "Review" }} />
      </Stack.Protected>
    </Stack>
  );
};

const RootLayout = () => {
  return (
    <AuthProvider>
      <SettingsProvider>
        <BooksProvider>
          <RootNavigator />
        </BooksProvider>
      </SettingsProvider>
    </AuthProvider>
  );
};

export default RootLayout;
