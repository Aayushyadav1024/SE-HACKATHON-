import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useLanguageStore } from '../store/languageStore';

export const LanguageSelector: React.FC = () => {
  const { currentLanguage, changeLanguage } = useLanguageStore();

  const languages = [
    { code: 'en', label: 'English' },
    { code: 'hi', label: 'हिन्दी (Hindi)' },
    { code: 'mr', label: 'मराठी (Marathi)' },
    { code: 'ta', label: 'தமிழ் (Tamil)' },
    { code: 'te', label: 'తెలుగు (Telugu)' },
    { code: 'bn', label: 'বাংলা (Bengali)' }
  ];

  return (
    <View className="w-full my-3">
      <Text className="text-slate-600 dark:text-slate-400 font-semibold mb-2 text-sm text-center uppercase tracking-wider">
        Choose Language / भाषा चुनें
      </Text>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 4, gap: 8 }}
      >
        {languages.map((lang) => {
          const isSelected = lang.code === currentLanguage;
          return (
            <TouchableOpacity
              key={lang.code}
              className={`px-4 py-2.5 rounded-xl border min-h-[44px] flex-row items-center
                ${isSelected 
                  ? 'bg-primary-500 border-primary-500' 
                  : 'bg-white dark:bg-dark-card border-slate-200 dark:border-slate-800'}`}
              onPress={() => changeLanguage(lang.code)}
              activeOpacity={0.7}
            >
              <Text 
                className={`font-semibold text-sm ${isSelected ? 'text-white' : 'text-slate-700 dark:text-slate-300'}`}
              >
                {lang.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};
