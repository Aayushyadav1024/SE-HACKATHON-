import React from 'react';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useTranslation } from 'react-i18next';
import { AppInput } from '../components/AppInput';
import { AppButton } from '../components/AppButton';
import { useAuthStore } from '../store/authStore';
import { Header } from '../components/Header';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required')
});

type LoginFormData = z.infer<typeof loginSchema>;

interface LoginScreenProps {
  onBack: () => void;
  onNavigateToSignUp: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({
  onBack,
  onNavigateToSignUp
}) => {
  const { t } = useTranslation();
  const loginUser = useAuthStore(state => state.login);
  const loading = useAuthStore(state => state.loading);
  const error = useAuthStore(state => state.error);

  const { control, handleSubmit, formState: { errors } } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: ''
    }
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      await loginUser(data.email, data.password);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-light-bg dark:bg-dark-bg">
      <Header title={t('landing.login')} onBackPress={onBack} />
      
      <ScrollView className="flex-1 px-6 py-6" showsVerticalScrollIndicator={false}>
        <View className="mb-6">
          <Text className="text-slate-900 dark:text-slate-100 text-2xl font-black">
            Welcome Back
          </Text>
          <Text className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            Access your tele-medicine workspace and consultations instantly.
          </Text>
        </View>

        {/* Inputs */}
        <Controller
          control={control}
          name="email"
          render={({ field: { onChange, onBlur, value } }) => (
            <AppInput
              label={t('auth.email')}
              placeholder="e.g. name@domain.com"
              keyboardType="email-address"
              autoCapitalize="none"
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              error={errors.email?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="password"
          render={({ field: { onChange, onBlur, value } }) => (
            <AppInput
              label={t('auth.password')}
              placeholder="Enter password"
              secureTextEntry
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              error={errors.password?.message}
            />
          )}
        />

        {error ? (
          <View className="bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/30 p-3 rounded-xl my-4">
            <Text className="text-rose-600 dark:text-rose-400 text-xs font-semibold text-center">
              {error}
            </Text>
          </View>
        ) : null}

        <View className="mt-8 gap-4 pb-10">
          <AppButton
            title={t('auth.login_button')}
            onPress={handleSubmit(onSubmit)}
            loading={loading}
            size="lg"
          />

          <TouchableOpacity onPress={onNavigateToSignUp}>
            <Text className="text-primary-500 text-sm font-semibold text-center">
              {t('auth.no_account')}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
