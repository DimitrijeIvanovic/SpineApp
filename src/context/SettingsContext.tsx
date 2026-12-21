import {
  cancelReminder,
  scheduleDailyReminder,
} from "@/services/notifications";
import {
  DEFAULT_SETTINGS,
  loadSettings,
  saveSettings,
} from "@/services/storage";
import { createContext, ReactNode, useEffect, useState } from "react";
import type { Settings } from "../../types/types";

const MAX_RECENTLY_VIEWED = 5;

interface ISettingsContext {
  settings: Settings;
  updateSettings: (partialSettings: Partial<Settings>) => void;
  toggleFavorite: (bookId: number) => void;
  addRecentlyViewed: (bookId: number) => void;
}

export const SettingsContext = createContext<ISettingsContext>({
  settings: DEFAULT_SETTINGS,
  updateSettings: () => {},
  toggleFavorite: () => {},
  addRecentlyViewed: () => {},
});

export const SettingsProvider = ({ children }: { children: ReactNode }) => {
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [loaded, setLoaded] = useState<boolean>(false);

  useEffect(() => {
    const load = async () => {
      try {
        const savedSettings = await loadSettings();
        setSettings(savedSettings);
      } catch (e) {
        if (e instanceof Error) {
          console.error(e.message);
        } else {
          console.log("Something went wrong when loading the settings.");
        }
      } finally {
        setLoaded(true);
      }
    };
    load();
  }, []);

  useEffect(() => {
    if (loaded === false) {
      return;
    }
    saveSettings(settings).catch((e) => console.error(e.message));
  }, [settings, loaded]);

  useEffect(() => {
    if (!loaded) {
      return;
    }
    if (settings.reminder) {
      scheduleDailyReminder(settings.timeOfDay).catch(console.error);
    } else {
      cancelReminder().catch(console.error);
    }
  }, [settings.reminder, settings.timeOfDay, loaded]);

  const updateSettings = (partialSettings: Partial<Settings>) => {
    setSettings((current) => ({ ...current, ...partialSettings }));
  };

  const toggleFavorite = (bookId: number) => {
    let newFavorites: number[];
    if (!settings.favoriteBookIds.includes(bookId)) {
      newFavorites = [...settings.favoriteBookIds, bookId];
    } else {
      newFavorites = settings.favoriteBookIds.filter((id) => id !== bookId);
    }
    updateSettings({ favoriteBookIds: newFavorites });
  };

  const addRecentlyViewed = (bookId: number) => {
    const withoutCurrentBook = settings.recentlyViewedIds.filter(
      (id) => id !== bookId,
    );

    const newBookList: number[] = [bookId, ...withoutCurrentBook];

    const limitedNewBookList: number[] = newBookList.slice(
      0,
      MAX_RECENTLY_VIEWED,
    );

    updateSettings({ recentlyViewedIds: limitedNewBookList });
  };

  return (
    <SettingsContext.Provider
      value={{
        settings: settings,
        updateSettings: updateSettings,
        toggleFavorite: toggleFavorite,
        addRecentlyViewed: addRecentlyViewed,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
};
