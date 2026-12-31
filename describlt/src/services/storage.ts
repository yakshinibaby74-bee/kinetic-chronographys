import AsyncStorage from '@react-native-async-storage/async-storage';
import { DescriptionItem, ThemeMode } from '../types';

const KEYS = {
  DESCRIPTIONS: '@describlt/descriptions',
  THEME_MODE: '@describlt/theme_mode',
} as const;

export const storage = {
  async loadDescriptions(): Promise<DescriptionItem[] | null> {
    try {
      const raw = await AsyncStorage.getItem(KEYS.DESCRIPTIONS);
      if (!raw) return null;
      return JSON.parse(raw) as DescriptionItem[];
    } catch {
      return null;
    }
  },

  async saveDescriptions(items: DescriptionItem[]): Promise<void> {
    try {
      await AsyncStorage.setItem(KEYS.DESCRIPTIONS, JSON.stringify(items));
    } catch {
      // Ignore storage write errors silently in UI layer
    }
  },

  async loadThemeMode(): Promise<ThemeMode | null> {
    try {
      const value = await AsyncStorage.getItem(KEYS.THEME_MODE);
      if (value === 'system' || value === 'light' || value === 'dark') {
        return value;
      }
      return null;
    } catch {
      return null;
    }
  },

  async saveThemeMode(mode: ThemeMode): Promise<void> {
    try {
      await AsyncStorage.setItem(KEYS.THEME_MODE, mode);
    } catch {
      // Ignore storage write errors
    }
  },

  async clearAll(): Promise<void> {
    try {
      await AsyncStorage.multiRemove([KEYS.DESCRIPTIONS, KEYS.THEME_MODE]);
    } catch {
      // Ignore clear errors
    }
  },
};
