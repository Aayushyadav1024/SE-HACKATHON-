import React from 'react';
import { View, Text, SafeAreaView, ScrollView } from 'react-native';
import { useTranslation } from 'react-i18next';
import { AppButton } from '../components/AppButton';
import { LanguageSelector } from '../components/LanguageSelector';

interface LandingScreenProps {
  onNavigateToLogin: () => void;
  onNavigateToSignUp: () => void;
}

export const LandingScreen: React.FC<LandingScreenProps> = ({
  onNavigateToLogin,
  onNavigateToSignUp
}) => {
  const { t } = useTranslation();

  return (
    <SafeAreaView className="flex-1 bg-light-bg dark:bg-dark-bg">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="px-6 py-8 justify-between">
        {/* Top Header & Selector */}
        <View className="w-full items-center">
          <LanguageSelector />
        </View>

        {/* Branding & Animated Illustration */}
        <View className="items-center my-8">
          <View className="w-20 h-20 bg-primary-100 dark:bg-primary-950 rounded-3xl items-center justify-center border border-primary-200 dark:border-primary-800 shadow-md">
            <Text className="text-4xl">🏥</Text>
          </View>
          
          <Text className="text-slate-900 dark:text-slate-100 font-extrabold text-3xl mt-4 tracking-tight">
            MedConnect
          </Text>
          <Text className="text-slate-500 dark:text-slate-400 font-medium text-sm mt-1.5 text-center px-4 leading-relaxed">
            {t('landing.tagline')}
          </Text>

          {/* Calming Health Illustration Box */}
          <View className="w-full max-w-sm mt-8 p-6 bg-white dark:bg-dark-card border border-slate-100 dark:border-slate-800 rounded-3xl shadow-sm items-center">
            <Text className="text-5xl mb-4 animate-bounce">👩‍⚕️🧑‍💻📡</Text>
            <Text className="text-slate-700 dark:text-slate-300 text-sm font-semibold text-center leading-relaxed">
              Fast, Reliable Virtual Healthcare & Diagnostics for Rural Families.
            </Text>
          </View>
        </View>

        {/* Buttons / Actions */}
        <View className="w-full gap-3 mt-6">
          <AppButton
            title={t('landing.login')}
            onPress={onNavigateToLogin}
            variant="primary"
            size="lg"
          />
          <AppButton
            title={t('landing.signup')}
            onPress={onNavigateToSignUp}
            variant="outline"
            size="lg"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
