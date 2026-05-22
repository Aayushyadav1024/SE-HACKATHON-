import React, { useState } from 'react';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useTranslation } from 'react-i18next';
import { AppInput } from '../components/AppInput';
import { AppDropdown } from '../components/AppDropdown';
import { AppButton } from '../components/AppButton';
import { Stepper } from '../components/Stepper';
import { useAuthStore } from '../store/authStore';
import { Header } from '../components/Header';
import { DoctorProfile } from '../types';

const step1Schema = z.object({
  full_name: z.string().min(2, 'Name is too short'),
  phone: z.string().min(10, 'Invalid phone number'),
  languages_spoken: z.string().min(2, 'Enter at least one language')
});

const step2Schema = z.object({
  registration_number: z.string().min(4, 'Registration number is required'),
  specialization: z.string().min(1, 'Specialization is required'),
  years_experience: z.coerce.number().min(1, 'Must be at least 1 year'),
  bio: z.string().min(10, 'Biography is too short')
});

type Step1Data = z.infer<typeof step1Schema>;
type Step2Data = z.infer<typeof step2Schema>;

export const DoctorOnboardingScreen: React.FC = () => {
  const { t } = useTranslation();
  const [step, setStep] = useState(0);
  const [isOnboardingSubmitted, setIsOnboardingSubmitted] = useState(false);
  const [isSimulatedApproved, setIsSimulatedApproved] = useState(false);
  const submitProfile = useAuthStore(state => state.submitDoctorOnboarding);
  const loading = useAuthStore(state => state.loading);
  const error = useAuthStore(state => state.error);

  const [formData, setFormData] = useState<Partial<DoctorProfile>>({
    full_name: '',
    phone: '',
    languages_spoken: [],
    registration_number: '',
    specialization: '',
    years_experience: 0,
    bio: '',
    availability_slots: {}
  });

  const [selectedDays, setSelectedDays] = useState<string[]>(['Mon', 'Wed', 'Fri']);
  const [slotsByDay, setSlotsByDay] = useState<Record<string, { from: string; to: string }>>({
    Mon: { from: '09:00 AM', to: '05:00 PM' },
    Tue: { from: '09:00 AM', to: '05:00 PM' },
    Wed: { from: '09:00 AM', to: '05:00 PM' },
    Thu: { from: '09:00 AM', to: '05:00 PM' },
    Fri: { from: '09:00 AM', to: '05:00 PM' },
    Sat: { from: '10:00 AM', to: '02:00 PM' },
    Sun: { from: '10:00 AM', to: '02:00 PM' }
  });

  const steps = [
    t('onboarding.step_1'),
    t('onboarding.step_2'),
    t('onboarding.step_3')
  ];

  // Forms
  const { control: c1, handleSubmit: h1, formState: { errors: e1 } } = useForm<Step1Data>({
    resolver: zodResolver(step1Schema),
    values: {
      full_name: formData.full_name || '',
      phone: formData.phone || '',
      languages_spoken: formData.languages_spoken?.join(', ') || ''
    }
  });

  const { control: c2, handleSubmit: h2, formState: { errors: e2 } } = useForm<Step2Data>({
    resolver: zodResolver(step2Schema),
    values: {
      registration_number: formData.registration_number || '',
      specialization: formData.specialization || '',
      years_experience: formData.years_experience || 0,
      bio: formData.bio || ''
    }
  });

  const onStep1Submit = (data: Step1Data) => {
    setFormData(prev => ({
      ...prev,
      full_name: data.full_name,
      phone: data.phone,
      languages_spoken: data.languages_spoken.split(',').map(s => s.trim())
    }));
    setStep(1);
  };

  const onStep2Submit = (data: Step2Data) => {
    setFormData(prev => ({ ...prev, ...data }));
    setStep(2);
  };

  const toggleDay = (day: string) => {
    if (selectedDays.includes(day)) {
      setSelectedDays(selectedDays.filter(d => d !== day));
    } else {
      setSelectedDays([...selectedDays, day]);
    }
  };

  const onFinalSubmit = async () => {
    try {
      const slots: Record<string, { from: string; to: string }[]> = {};
      selectedDays.forEach(day => {
        slots[day] = [slotsByDay[day]];
      });

      const finalProfile: DoctorProfile = {
        ...(formData as Omit<DoctorProfile, 'availability_slots'>),
        availability_slots: slots
      } as DoctorProfile;

      await submitProfile(finalProfile);
      setIsOnboardingSubmitted(true);
    } catch (e) {
      console.error(e);
    }
  };

  const bypassApprovalAndLogin = async () => {
    // Set onboarding complete to true globally to bypass Pending Approval
    const userStore = useAuthStore.getState();
    await AsyncStorage.setItem('onboarding_complete', 'true');
    if (userStore.user) {
      useAuthStore.setState({
        user: { ...userStore.user, onboarding_complete: true }
      });
    }
  };

  const specialties = [
    { label: 'General Medicine', value: 'General Medicine' },
    { label: 'Pediatrics', value: 'Pediatrics' },
    { label: 'Dermatology', value: 'Dermatology' },
    { label: 'Gynaecology', value: 'Gynaecology' },
    { label: 'Cardiology', value: 'Cardiology' },
    { label: 'Orthopaedics', value: 'Orthopaedics' }
  ];

  const daysOfWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  if (isOnboardingSubmitted) {
    return (
      <SafeAreaView className="flex-1 bg-light-bg dark:bg-dark-bg justify-between p-6">
        <View className="flex-1 items-center justify-center">
          <View className="w-20 h-20 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900 rounded-full items-center justify-center mb-6">
            <Text className="text-4xl">⏳</Text>
          </View>

          <Text className="text-slate-900 dark:text-slate-100 font-extrabold text-2xl mb-3 text-center">
            {t('onboarding.pending_approval')}
          </Text>
          
          <Text className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed text-center px-4 mb-8">
            {t('onboarding.pending_msg')}
          </Text>

          {/* Quick simulator trigger bypass */}
          <View className="p-4 bg-primary-50 dark:bg-slate-800 rounded-2xl w-full max-w-xs border border-primary-100 dark:border-slate-700">
            <Text className="text-primary-700 dark:text-primary-400 font-bold text-center text-xs mb-2 uppercase tracking-wide">
              🔒 Developer Sandbox Simulator
            </Text>
            <Text className="text-slate-600 dark:text-slate-400 text-xs text-center mb-4 leading-relaxed">
              Skip waiting for admin approval and jump into the Doctor Dashboard view.
            </Text>
            <AppButton
              title="Simulate Admin Approval"
              onPress={bypassApprovalAndLogin}
              variant="outline"
              size="sm"
            />
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-light-bg dark:bg-dark-bg">
      <Header title={t('onboarding.doctor_title')} />
      <Stepper steps={steps} currentStep={step} />

      <ScrollView className="flex-1 px-6 py-4" showsVerticalScrollIndicator={false}>
        {step === 0 && (
          <View className="pb-10">
            <Text className="text-slate-800 dark:text-slate-200 text-lg font-bold mb-4">
              Professional Demographics
            </Text>

            <Controller
              control={c1}
              name="full_name"
              render={({ field: { onChange, onBlur, value } }) => (
                <AppInput
                  label={t('onboarding.full_name')}
                  placeholder="e.g. Dr. Jane Doe"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={e1.full_name?.message}
                />
              )}
            />

            <Controller
              control={c1}
              name="phone"
              render={({ field: { onChange, onBlur, value } }) => (
                <AppInput
                  label={t('onboarding.phone')}
                  placeholder="e.g. 9876543210"
                  keyboardType="phone-pad"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={e1.phone?.message}
                />
              )}
            />

            <Controller
              control={c1}
              name="languages_spoken"
              render={({ field: { onChange, onBlur, value } }) => (
                <AppInput
                  label={t('onboarding.languages_spoken')}
                  placeholder="e.g. English, Hindi, Marathi (comma separated)"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={e1.languages_spoken?.message}
                />
              )}
            />

            <View className="mt-4">
              <AppButton title={t('common.next')} onPress={h1(onStep1Submit)} />
            </View>
          </View>
        )}

        {step === 1 && (
          <View className="pb-10">
            <Text className="text-slate-800 dark:text-slate-200 text-lg font-bold mb-4">
              Credentials & Spec
            </Text>

            <Controller
              control={c2}
              name="registration_number"
              render={({ field: { onChange, onBlur, value } }) => (
                <AppInput
                  label={t('onboarding.reg_number')}
                  placeholder="e.g. MCI-98765"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={e2.registration_number?.message}
                />
              )}
            />

            <Controller
              control={c2}
              name="specialization"
              render={({ field: { onChange, value } }) => (
                <AppDropdown
                  label={t('onboarding.specialization')}
                  options={specialties}
                  selectedValue={value}
                  onValueChange={onChange}
                  error={e2.specialization?.message}
                />
              )}
            />

            <Controller
              control={c2}
              name="years_experience"
              render={({ field: { onChange, onBlur, value } }) => (
                <AppInput
                  label={t('onboarding.experience')}
                  placeholder="e.g. 10"
                  keyboardType="numeric"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value ? String(value) : ''}
                  error={e2.years_experience?.message}
                />
              )}
            />

            <Controller
              control={c2}
              name="bio"
              render={({ field: { onChange, onBlur, value } }) => (
                <AppInput
                  label={t('onboarding.bio')}
                  placeholder="Tell patients about your medical background..."
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  multiline
                  numberOfLines={4}
                  error={e2.bio?.message}
                />
              )}
            />

            <View className="flex-row gap-3 mt-6">
              <View className="flex-1">
                <AppButton title={t('common.back')} onPress={() => setStep(0)} variant="outline" />
              </View>
              <View className="flex-1">
                <AppButton title={t('common.next')} onPress={h2(onStep2Submit)} />
              </View>
            </View>
          </View>
        )}

        {step === 2 && (
          <View className="pb-10">
            <Text className="text-slate-800 dark:text-slate-200 text-lg font-bold mb-2">
              {t('onboarding.availability')}
            </Text>
            <Text className="text-slate-500 dark:text-slate-400 text-xs mb-4">
              Select the active days and select hour ranges for your calendar.
            </Text>

            {/* Schedule Selector */}
            <View className="mb-6">
              {daysOfWeek.map((day) => {
                const isActive = selectedDays.includes(day);
                return (
                  <View 
                    key={day} 
                    className={`p-3.5 mb-3 rounded-2xl border flex-row items-center justify-between bg-white dark:bg-dark-card
                      ${isActive ? 'border-primary-200' : 'border-slate-100 dark:border-slate-800'}`}
                  >
                    <TouchableOpacity 
                      className="flex-row items-center gap-3"
                      onPress={() => toggleDay(day)}
                    >
                      <View className={`w-5 h-5 rounded-md border items-center justify-center ${isActive ? 'bg-primary-500 border-primary-500' : 'border-slate-300'}`}>
                        {isActive ? <Text className="text-white text-xs font-bold">✓</Text> : null}
                      </View>
                      <Text className={`font-bold text-base ${isActive ? 'text-slate-900 dark:text-slate-100' : 'text-slate-400'}`}>
                        {day}
                      </Text>
                    </TouchableOpacity>

                    {isActive ? (
                      <View className="flex-row items-center gap-2">
                        <View className="bg-slate-50 dark:bg-slate-800 px-3 py-1.5 rounded-xl border border-slate-100">
                          <Text className="text-slate-700 dark:text-slate-300 text-xs font-semibold">
                            {slotsByDay[day]?.from || '09:00 AM'}
                          </Text>
                        </View>
                        <Text className="text-slate-400 text-xs font-medium">to</Text>
                        <View className="bg-slate-50 dark:bg-slate-800 px-3 py-1.5 rounded-xl border border-slate-100">
                          <Text className="text-slate-700 dark:text-slate-300 text-xs font-semibold">
                            {slotsByDay[day]?.to || '05:00 PM'}
                          </Text>
                        </View>
                      </View>
                    ) : (
                      <Text className="text-slate-400 text-xs font-medium italic">Unavailable</Text>
                    )}
                  </View>
                );
              })}
            </View>

            {error ? (
              <View className="bg-rose-50 dark:bg-rose-950/20 p-3 rounded-xl mb-4 border border-rose-100 dark:border-rose-900/30">
                <Text className="text-rose-600 dark:text-rose-400 text-xs font-semibold text-center">{error}</Text>
              </View>
            ) : null}

            <View className="flex-row gap-3">
              <View className="flex-1">
                <AppButton title={t('common.back')} onPress={() => setStep(1)} variant="outline" />
              </View>
              <View className="flex-1">
                <AppButton title={t('common.submit')} onPress={onFinalSubmit} loading={loading} />
              </View>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};
