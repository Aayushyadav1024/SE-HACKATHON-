import React from 'react';
import { View, Text, SafeAreaView, ScrollView } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Header } from '../components/Header';
import { AppButton } from '../components/AppButton';

interface PreCallPatientScreenProps {
  appointmentId: string;
  onBack: () => void;
  onJoinMeet: () => void;
}

export const PreCallPatientScreen: React.FC<PreCallPatientScreenProps> = ({
  appointmentId,
  onBack,
  onJoinMeet
}) => {
  const { t } = useTranslation();

  // Mock patient information for clinical presentation
  const patientData = {
    name: 'Ramesh Kumar',
    age: 48,
    gender: 'Male',
    location: 'Pune District, Maharashtra',
    language: 'Marathi',
    bloodGroup: 'O+',
    conditions: 'Type-2 Diabetes Mellitus, Mild Hypertension',
    allergies: 'Penicillin (triggers hives)',
    medications: 'Tab Metformin 500mg (twice daily), Tab Amlodipine 5mg (once daily)',
    aiSummary: 'Patient describes experiencing localized chest congestion and dry coughing for 4 days. Denies breathing shortness. MedAssist AI flagged a mild bronchial infection and advised a general consultation to prescribe appropriate antibiotics.',
    lastPrescription: 'Tab Paracetamol 650mg (SOS for fever), Cough Syrup (10ml thrice daily for 5 days).'
  };

  return (
    <SafeAreaView className="flex-1 bg-light-bg dark:bg-dark-bg justify-between">
      <View className="flex-1">
        <Header title={t('pre_call.title')} onBackPress={onBack} />

        <ScrollView className="flex-1 px-6 py-4" showsVerticalScrollIndicator={false}>
          {/* Patient Header Box */}
          <View className="p-5 bg-white dark:bg-dark-card border border-slate-100 dark:border-slate-800 rounded-3xl shadow-sm mb-5 flex-row justify-between items-center">
            <View>
              <Text className="text-slate-900 dark:text-slate-100 text-xl font-extrabold">{patientData.name}</Text>
              <Text className="text-slate-500 text-xs font-semibold uppercase tracking-wider mt-0.5">
                {patientData.gender} • {patientData.age} Yrs • Blood Group: {patientData.bloodGroup}
              </Text>
              <Text className="text-slate-400 text-xs mt-1">📍 {patientData.location}</Text>
            </View>
            <View className="w-12 h-12 bg-primary-50 rounded-2xl items-center justify-center">
              <Text className="text-2xl">👤</Text>
            </View>
          </View>

          {/* AI Clinical Summary (Visual highlight) */}
          <View className="p-5 bg-teal-50/50 dark:bg-teal-950/20 border border-teal-200/50 dark:border-teal-900/30 rounded-3xl shadow-sm mb-5">
            <Text className="text-primary-700 dark:text-primary-400 text-sm font-bold uppercase tracking-wider mb-2">
              ✨ MedAssist AI Consult Summary
            </Text>
            <Text className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed whitespace-pre-line font-medium">
              {patientData.aiSummary}
            </Text>
          </View>

          {/* EMR Medical details cards */}
          <View className="p-5 bg-white dark:bg-dark-card border border-slate-100 dark:border-slate-800 rounded-3xl shadow-sm mb-5">
            <Text className="text-slate-900 dark:text-slate-100 font-extrabold text-base mb-4 border-b border-slate-50 pb-2">
              📋 Patient Medical Background
            </Text>

            <View className="gap-4">
              <View>
                <Text className="text-slate-400 text-xs font-bold uppercase tracking-wider">Known Conditions</Text>
                <Text className="text-slate-850 dark:text-slate-200 text-sm font-semibold mt-1 leading-relaxed">{patientData.conditions}</Text>
              </View>
              
              <View>
                <Text className="text-rose-500 text-xs font-bold uppercase tracking-wider">Known Allergies ⚠️</Text>
                <Text className="text-slate-850 dark:text-slate-200 text-sm font-semibold mt-1 leading-relaxed">{patientData.allergies}</Text>
              </View>

              <View>
                <Text className="text-slate-400 text-xs font-bold uppercase tracking-wider">Current Medications</Text>
                <Text className="text-slate-850 dark:text-slate-200 text-sm font-semibold mt-1 leading-relaxed">{patientData.medications}</Text>
              </View>
            </View>
          </View>

          {/* Last Prescription details */}
          <View className="p-5 bg-white dark:bg-dark-card border border-slate-100 dark:border-slate-800 rounded-3xl shadow-sm mb-10">
            <Text className="text-slate-950 dark:text-slate-100 font-extrabold text-base mb-3 border-b border-slate-50 pb-2">
              💊 Last Prescribed Rx (15 May 2026)
            </Text>
            <Text className="text-slate-800 dark:text-slate-200 text-sm font-semibold leading-relaxed whitespace-pre-line bg-slate-50 dark:bg-slate-800 p-3.5 rounded-xl border border-slate-100">
              {patientData.lastPrescription}
            </Text>
          </View>
        </ScrollView>
      </View>

      {/* Join Meet Bottom Button */}
      <View className="p-4 bg-white dark:bg-dark-card border-t border-slate-100 dark:border-slate-800">
        <AppButton 
          title={t('pre_call.join_meet')} 
          onPress={onJoinMeet}
          variant="primary"
          size="lg"
        />
      </View>
    </SafeAreaView>
  );
};
