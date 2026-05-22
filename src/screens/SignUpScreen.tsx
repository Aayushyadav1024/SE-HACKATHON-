import React, { useState } from 'react';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useTranslation } from 'react-i18next';
import { AppInput } from '../components/AppInput';
import { AppButton } from '../components/AppButton';
import { useAuthStore } from '../store/authStore';
import { Header } from '../components/Header';

const signUpSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type SignUpFormData = z.infer<typeof signUpSchema>;

interface SignUpScreenProps {
  onBack: () => void;
  onNavigateToLogin: () => void;
}

export const SignUpScreen: React.FC<SignUpScreenProps> = ({
  onBack,
  onNavigateToLogin
}) => {
  const { t } = useTranslation();
  const registerUser = useAuthStore(state => state.register);
  const loading = useAuthStore(state => state.loading);
  const error = useAuthStore(state => state.error);
  
  const [role, setRole] = useState<'patient' | 'doctor'>('patient');

  const { control, handleSubmit, formState: { errors } } = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      email: '',
      password: '',
      confirmPassword: ''
    }
  });

  const onSubmit = async (data: SignUpFormData) => {
    try {
      await registerUser(data.email, data.password, role);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-light-bg dark:bg-dark-bg">
      <Header title={t('landing.signup')} onBackPress={onBack} />
      
      <ScrollView className="flex-1 px-6 py-6" showsVerticalScrollIndicator={false}>
        <View className="mb-6">
          <Text className="text-slate-900 dark:text-slate-100 text-2xl font-black">
            Join MedConnect
          </Text>
          <Text className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            Create an account to start consulting with medical experts.
          </Text>
        </View>

        {/* Role Toggle Selector */}
        <View className="mb-6">
          <Text className="text-slate-700 dark:text-slate-300 font-bold mb-2 text-sm">
            Identify Your Profile
          </Text>
          <View className="flex-row gap-3">
            <TouchableOpacity
              className={`flex-1 p-3.5 rounded-2xl border min-h-[50px] items-center justify-center
                ${role === 'patient' 
                  ? 'bg-primary-500 border-primary-500' 
                  : 'bg-white dark:bg-dark-card border-slate-200 dark:border-slate-800'}`}
              onPress={() => setRole('patient')}
            >
              <Text className={`font-bold ${role === 'patient' ? 'text-white' : 'text-slate-700 dark:text-slate-300'}`}>
                {t('auth.role_patient')}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              className={`flex-1 p-3.5 rounded-2xl border min-h-[50px] items-center justify-center
                ${role === 'doctor' 
                  ? 'bg-primary-500 border-primary-500' 
                  : 'bg-white dark:bg-dark-card border-slate-200 dark:border-slate-800'}`}
              onPress={() => setRole('doctor')}
            >
              <Text className={`font-bold ${role === 'doctor' ? 'text-white' : 'text-slate-700 dark:text-slate-300'}`}>
                {t('auth.role_doctor')}
              </Text>
            </TouchableOpacity>
          </View>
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
              placeholder="Minimum 8 characters"
              secureTextEntry
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              error={errors.password?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="confirmPassword"
          render={({ field: { onChange, onBlur, value } }) => (
            <AppInput
              label={t('auth.confirm_password')}
              placeholder="Repeat your password"
              secureTextEntry
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              error={errors.confirmPassword?.message}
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

        <View className="mt-4 gap-4 pb-10">
          <AppButton
            title={t('auth.create_account')}
            onPress={handleSubmit(onSubmit)}
            loading={loading}
            size="lg"
          />

          <TouchableOpacity onPress={onNavigateToLogin}>
            <Text className="text-primary-500 text-sm font-semibold text-center">
              {t('auth.have_account')}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
