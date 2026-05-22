import React, { useState } from 'react';
import { View, Text, SafeAreaView, ScrollView } from 'react-native';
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
import { PatientProfile } from '../types';

const step1Schema = z.object({
  full_name: z.string().min(2, 'Name is too short'),
  age: z.coerce.number().min(1, 'Invalid age').max(120, 'Invalid age'),
  gender: z.string().min(1, 'Please select gender'),
  location_district: z.string().min(2, 'District is required'),
  location_state: z.string().min(2, 'State is required'),
  language_preference: z.string().min(1, 'Preferred language is required'),
});

const step2Schema = z.object({
  blood_group: z.string().min(1, 'Select blood group'),
  known_conditions: z.string().optional(),
  allergies: z.string().optional(),
  current_medications: z.string().optional(),
});

type Step1Data = z.infer<typeof step1Schema>;
type Step2Data = z.infer<typeof step2Schema>;

export const PatientOnboardingScreen: React.FC = () => {
  const { t } = useTranslation();
  const [step, setStep] = useState(0);
  const submitProfile = useAuthStore(state => state.submitPatientOnboarding);
  const loading = useAuthStore(state => state.loading);
  const error = useAuthStore(state => state.error);

  const [formData, setFormData] = useState<Partial<PatientProfile>>({
    full_name: '',
    age: 0,
    gender: '',
    location_district: '',
    location_state: '',
    language_preference: '',
    blood_group: '',
    known_conditions: '',
    allergies: '',
    current_medications: ''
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
      age: formData.age || 0,
      gender: formData.gender || '',
      location_district: formData.location_district || '',
      location_state: formData.location_state || '',
      language_preference: formData.language_preference || ''
    }
  });

  const { control: c2, handleSubmit: h2, formState: { errors: e2 } } = useForm<Step2Data>({
    resolver: zodResolver(step2Schema),
    values: {
      blood_group: formData.blood_group || '',
      known_conditions: formData.known_conditions || '',
      allergies: formData.allergies || '',
      current_medications: formData.current_medications || ''
    }
  });

  const onStep1Submit = (data: Step1Data) => {
    setFormData(prev => ({ ...prev, ...data }));
    setStep(1);
  };

  const onStep2Submit = (data: Step2Data) => {
    setFormData(prev => ({ ...prev, ...data }));
    setStep(2);
  };

  const onConfirmSubmit = async () => {
    try {
      await submitProfile(formData as PatientProfile);
    } catch (e) {
      console.error(e);
    }
  };

  const genderOptions = [
    { label: 'Male', value: 'Male' },
    { label: 'Female', value: 'Female' },
    { label: 'Other', value: 'Other' }
  ];

  const languageOptions = [
    { label: 'English', value: 'en' },
    { label: 'Hindi', value: 'hi' },
    { label: 'Marathi', value: 'mr' },
    { label: 'Tamil', value: 'ta' },
    { label: 'Telugu', value: 'te' },
    { label: 'Bengali', value: 'bn' }
  ];

  const bloodOptions = [
    { label: 'A+', value: 'A+' },
    { label: 'A-', value: 'A-' },
    { label: 'B+', value: 'B+' },
    { label: 'B-', value: 'B-' },
    { label: 'O+', value: 'O+' },
    { label: 'O-', value: 'O-' },
    { label: 'AB+', value: 'AB+' },
    { label: 'AB-', value: 'AB-' }
  ];

  return (
    <SafeAreaView className="flex-1 bg-light-bg dark:bg-dark-bg">
      <Header title={t('onboarding.patient_title')} />
      <Stepper steps={steps} currentStep={step} />

      <ScrollView className="flex-1 px-6 py-4" showsVerticalScrollIndicator={false}>
        {step === 0 && (
          <View className="pb-10">
            <Text className="text-slate-800 dark:text-slate-200 text-lg font-bold mb-4">
              General Demographics
            </Text>

            <Controller
              control={c1}
              name="full_name"
              render={({ field: { onChange, onBlur, value } }) => (
                <AppInput
                  label={t('onboarding.full_name')}
                  placeholder="Enter full name"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={e1.full_name?.message}
                />
              )}
            />

            <View className="flex-row gap-4">
              <View className="flex-1">
                <Controller
                  control={c1}
                  name="age"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <AppInput
                      label={t('onboarding.age')}
                      placeholder="e.g. 24"
                      keyboardType="numeric"
                      onBlur={onBlur}
                      onChangeText={onChange}
                      value={value ? String(value) : ''}
                      error={e1.age?.message}
                    />
                  )}
                />
              </View>

              <View className="flex-1">
                <Controller
                  control={c1}
                  name="gender"
                  render={({ field: { onChange, value } }) => (
                    <AppDropdown
                      label={t('onboarding.gender')}
                      options={genderOptions}
                      selectedValue={value}
                      onValueChange={onChange}
                      error={e1.gender?.message}
                    />
                  )}
                />
              </View>
            </View>

            <View className="flex-row gap-4">
              <View className="flex-1">
                <Controller
                  control={c1}
                  name="location_district"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <AppInput
                      label={t('onboarding.district')}
                      placeholder="District"
                      onBlur={onBlur}
                      onChangeText={onChange}
                      value={value}
                      error={e1.location_district?.message}
                    />
                  )}
                />
              </View>

              <View className="flex-1">
                <Controller
                  control={c1}
                  name="location_state"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <AppInput
                      label={t('onboarding.state')}
                      placeholder="State"
                      onBlur={onBlur}
                      onChangeText={onChange}
                      value={value}
                      error={e1.location_state?.message}
                    />
                  )}
                />
              </View>
            </View>

            <Controller
              control={c1}
              name="language_preference"
              render={({ field: { onChange, value } }) => (
                <AppDropdown
                  label={t('onboarding.lang_pref')}
                  options={languageOptions}
                  selectedValue={value}
                  onValueChange={onChange}
                  error={e1.language_preference?.message}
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
              Medical Credentials
            </Text>

            <Controller
              control={c2}
              name="blood_group"
              render={({ field: { onChange, value } }) => (
                <AppDropdown
                  label={t('onboarding.blood_group')}
                  options={bloodOptions}
                  selectedValue={value}
                  onValueChange={onChange}
                  error={e2.blood_group?.message}
                />
              )}
            />

            <Controller
              control={c2}
              name="known_conditions"
              render={({ field: { onChange, onBlur, value } }) => (
                <AppInput
                  label={t('onboarding.known_conditions')}
                  placeholder="e.g. Diabetes, Hypertension"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  multiline
                  numberOfLines={2}
                />
              )}
            />

            <Controller
              control={c2}
              name="allergies"
              render={({ field: { onChange, onBlur, value } }) => (
                <AppInput
                  label={t('onboarding.allergies')}
                  placeholder="e.g. Peanuts, Penicillin"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  multiline
                  numberOfLines={2}
                />
              )}
            />

            <Controller
              control={c2}
              name="current_medications"
              render={({ field: { onChange, onBlur, value } }) => (
                <AppInput
                  label={t('onboarding.current_medications')}
                  placeholder="e.g. Metformin 500mg daily"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  multiline
                  numberOfLines={2}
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
            <Text className="text-slate-800 dark:text-slate-200 text-lg font-bold mb-4">
              Confirm Profile Details
            </Text>

            {/* Summary Confirmation Card */}
            <View className="p-5 bg-white dark:bg-dark-card border border-slate-100 dark:border-slate-800 rounded-3xl shadow-sm mb-6">
              <Text className="text-primary-600 dark:text-primary-400 font-bold mb-3 border-b border-slate-50 dark:border-slate-800 pb-2 text-base">
                👤 General Information
              </Text>
              <View className="gap-2 mb-4">
                <Text className="text-slate-700 dark:text-slate-300 text-sm"><Text className="font-semibold text-slate-500">Name:</Text> {formData.full_name}</Text>
                <Text className="text-slate-700 dark:text-slate-300 text-sm"><Text className="font-semibold text-slate-500">Age / Gender:</Text> {formData.age} / {formData.gender}</Text>
                <Text className="text-slate-700 dark:text-slate-300 text-sm"><Text className="font-semibold text-slate-500">District / State:</Text> {formData.location_district}, {formData.location_state}</Text>
                <Text className="text-slate-700 dark:text-slate-300 text-sm"><Text className="font-semibold text-slate-500">Language:</Text> {formData.language_preference}</Text>
              </View>

              <Text className="text-primary-600 dark:text-primary-400 font-bold mb-3 border-b border-slate-50 dark:border-slate-800 pb-2 text-base">
                🏥 Medical Record Summary
              </Text>
              <View className="gap-2">
                <Text className="text-slate-700 dark:text-slate-300 text-sm"><Text className="font-semibold text-slate-500">Blood Group:</Text> {formData.blood_group}</Text>
                <Text className="text-slate-700 dark:text-slate-300 text-sm"><Text className="font-semibold text-slate-500">Conditions:</Text> {formData.known_conditions || 'None'}</Text>
                <Text className="text-slate-700 dark:text-slate-300 text-sm"><Text className="font-semibold text-slate-500">Allergies:</Text> {formData.allergies || 'None'}</Text>
                <Text className="text-slate-700 dark:text-slate-300 text-sm"><Text className="font-semibold text-slate-500">Medications:</Text> {formData.current_medications || 'None'}</Text>
              </View>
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
                <AppButton title={t('common.confirm')} onPress={onConfirmSubmit} loading={loading} />
              </View>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};
