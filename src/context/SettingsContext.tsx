import {
  DEFAULT_SETTINGS,
  loadSettings,
  saveSettings,
} from "@/services/storage";
import { createContext, ReactNode, useEffect, useState } from "react";
import type { Settings } from "../../types/types";

interface ISettingsContext {
  settings: Settings;
  updateSettings: (partialSettings: Partial<Settings>) => void;
}

export const SettingsContext = createContext<ISettingsContext>({
  settings: DEFAULT_SETTINGS,
  updateSettings: () => {},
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

  const updateSettings = (partialSettings: Partial<Settings>) => {
    setSettings((current) => ({ ...current, ...partialSettings }));
  };

  return (
    <SettingsContext.Provider
      value={{
        settings: settings,
        updateSettings: updateSettings,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
};
