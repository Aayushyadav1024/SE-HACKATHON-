import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import i18n from '../translations/i18n';

interface LanguageState {
  currentLanguage: string;
  changeLanguage: (lang: string) => Promise<void>;
  initializeLanguage: () => Promise<void>;
}

export const useLanguageStore = create<LanguageState>((set) => ({
  currentLanguage: 'en',

  initializeLanguage: async () => {
    try {
      const lang = await AsyncStorage.getItem('lang');
      if (lang) {
        await i18n.changeLanguage(lang);
        set({ currentLanguage: lang });
      }
    } catch (e) {
      console.warn('Error reading language from AsyncStorage', e);
    }
  },

  changeLanguage: async (lang: string) => {
    try {
      await AsyncStorage.setItem('lang', lang);
      await i18n.changeLanguage(lang);
      set({ currentLanguage: lang });
    } catch (e) {
      console.error('Error saving language preference', e);
    }
  }
}));
