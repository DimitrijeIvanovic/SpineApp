import { Stack } from "expo-router";
import "../../global.css";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="books/[id]" options={{ title: "BookName" }} />
      <Stack.Screen name="login" options={{ title: "Login" }} />
      <Stack.Screen
        name="scan"
        options={{ presentation: "modal", title: "Scan" }}
      />
      <Stack.Screen name="books/[id]/review" options={{ title: "Review" }} />
    </Stack>
  );
}
