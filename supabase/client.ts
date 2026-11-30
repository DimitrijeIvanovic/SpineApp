// Maakt de verbinding met Supabase. Elk ander bestand in supabase/ importeert `supabase` van hier.
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";
import { AppState } from "react-native";
import "react-native-url-polyfill/auto";

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error(
    "Supabase-URL of -key ontbreekt. Controleer je .env-bestand en herstart Expo met `npx expo start -c`.",
  );
}

export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    // Supabase bewaart de login-sessie in AsyncStorage, zodat je ingelogd blijft
    // na het herstarten van de app. Dit is intern in de Supabase-client en
    // staat los van je eigen AsyncStorage-code (favorieten, instellingen).
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

// Ververs de login-sessie alleen terwijl de app op de voorgrond staat
// (aanbevolen in de Expo-gids voor Supabase).
AppState.addEventListener("change", (state) => {
  if (state === "active") {
    supabase.auth.startAutoRefresh();
  } else {
    supabase.auth.stopAutoRefresh();
  }
});
