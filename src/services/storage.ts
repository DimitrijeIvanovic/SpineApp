import AsyncStorage from "@react-native-async-storage/async-storage";
import type { Settings } from "../../types/types";

const SETTINGS_KEY = "spineapp-settings";

export const DEFAULT_SETTINGS: Settings = {
  readingGoal: 10,
  sorting: "added_at",
  reminder: false,
  timeOfDay: "10:00",
  favoriteBookIds: [],
  recentlyViewedIds: [],
};

export const loadSettings = async (): Promise<Settings> => {
  const text = await AsyncStorage.getItem(SETTINGS_KEY);
  if (!text) {
    return DEFAULT_SETTINGS;
  }
  return { ...DEFAULT_SETTINGS, ...JSON.parse(text) };
};

export const saveSettings = async (settings: Settings): Promise<void> => {
  const text = JSON.stringify(settings);
  await AsyncStorage.setItem(SETTINGS_KEY, text);
};
