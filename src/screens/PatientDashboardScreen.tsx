import React, { useState } from 'react';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '../store/authStore';
import { useAppointmentStore } from '../store/appointmentStore';
import { AppointmentCard } from '../components/AppointmentCard';
import { Header } from '../components/Header';

interface PatientDashboardScreenProps {
  onNavigateToAIChat: () => void;
  onNavigateToBooking: () => void;
  onNavigateToMeet: (meetUrl: string) => void;
}

export const PatientDashboardScreen: React.FC<PatientDashboardScreenProps> = ({
  onNavigateToAIChat,
  onNavigateToBooking,
  onNavigateToMeet
}) => {
  const { t } = useTranslation();
  const user = useAuthStore(state => state.user);
  const patientProfile = useAuthStore(state => state.patientProfile);
  const appointments = useAppointmentStore(state => state.appointments);
  const consultations = useAppointmentStore(state => state.consultations);

  const [expandedConsultationId, setExpandedConsultationId] = useState<string | null>(null);

  const patientName = patientProfile?.full_name || user?.email.split('@')[0] || 'Patient';

  const toggleExpand = (id: string) => {
    if (expandedConsultationId === id) {
      setExpandedConsultationId(null);
    } else {
      setExpandedConsultationId(id);
    }
  };

  const handleJoinMeet = () => {
    // Navigate or link to video room
    onNavigateToMeet('https://meet.jit.si/medconnect-telehealth-session');
  };

  return (
    <SafeAreaView className="flex-1 bg-light-bg dark:bg-dark-bg">
      <Header title="MedConnect Dashboard" showLogout />
      
      <ScrollView className="flex-1 px-6 py-4" showsVerticalScrollIndicator={false}>
        {/* Greetings Section */}
        <View className="mb-6 flex-row justify-between items-center bg-primary-500 p-5 rounded-3xl shadow-sm">
          <View>
            <Text className="text-white text-2xl font-black">
              {t('patient_dashboard.greeting', { name: patientName })}
            </Text>
            <Text className="text-primary-100 text-xs font-semibold uppercase tracking-wider mt-1">
              ❤️ Active Medical Health Account
            </Text>
          </View>
          <Text className="text-4xl">👋</Text>
        </View>

        {/* Upcoming Appointments */}
        <View className="mb-6">
          <Text className="text-slate-800 dark:text-slate-200 text-lg font-extrabold mb-3">
            {t('patient_dashboard.upcoming')}
          </Text>
          {appointments.length > 0 ? (
            <AppointmentCard
              appointment={appointments[0]}
              role="patient"
              onJoinMeet={handleJoinMeet}
            />
          ) : (
            <View className="p-5 bg-white dark:bg-dark-card rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm items-center justify-center">
              <Text className="text-slate-400 text-sm font-semibold italic">
                No upcoming consultations scheduled.
              </Text>
            </View>
          )}
        </View>

        {/* Quick Action Buttons */}
        <View className="mb-6">
          <Text className="text-slate-800 dark:text-slate-200 text-lg font-extrabold mb-3">
            {t('patient_dashboard.quick_actions')}
          </Text>
          <View className="flex-row gap-4">
            {/* Quick Action 1: Chat with AI */}
            <TouchableOpacity
              className="flex-1 bg-white dark:bg-dark-card p-4 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm items-center"
              onPress={onNavigateToAIChat}
              activeOpacity={0.8}
            >
              <View className="w-12 h-12 rounded-full bg-primary-50 dark:bg-slate-800 items-center justify-center mb-3">
                <Text className="text-2xl">🤖</Text>
              </View>
              <Text className="text-slate-850 dark:text-slate-100 font-bold text-sm text-center">
                {t('patient_dashboard.chat_ai')}
              </Text>
            </TouchableOpacity>

            {/* Quick Action 2: Book Appointment */}
            <TouchableOpacity
              className="flex-1 bg-white dark:bg-dark-card p-4 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm items-center"
              onPress={onNavigateToBooking}
              activeOpacity={0.8}
            >
              <View className="w-12 h-12 rounded-full bg-secondary-50 dark:bg-slate-800 items-center justify-center mb-3">
                <Text className="text-2xl">📅</Text>
              </View>
              <Text className="text-slate-855 dark:text-slate-100 font-bold text-sm text-center">
                {t('patient_dashboard.book_appt')}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Recent Consultations History */}
        <View className="mb-10">
          <Text className="text-slate-800 dark:text-slate-200 text-lg font-extrabold mb-3">
            {t('patient_dashboard.recent_consults')}
          </Text>
          
          {consultations.length > 0 ? (
            consultations.map((consultation) => {
              const isExpanded = expandedConsultationId === consultation.id;
              return (
                <View 
                  key={consultation.id} 
                  className="mb-4 bg-white dark:bg-dark-card rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden"
                >
                  <TouchableOpacity
                    className="p-4 flex-row justify-between items-center"
                    onPress={() => toggleExpand(consultation.id)}
                    activeOpacity={0.7}
                  >
                    <View>
                      <Text className="text-slate-900 dark:text-slate-100 font-bold text-base">
                        {consultation.doctor}
                      </Text>
                      <Text className="text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider mt-0.5">
                        {consultation.specialization} • {consultation.date}
                      </Text>
                    </View>
                    <Text className="text-primary-500 font-bold text-lg">
                      {isExpanded ? '▲' : '▼'}
                    </Text>
                  </TouchableOpacity>

                  {isExpanded && (
                    <View className="p-4 bg-slate-50 dark:bg-slate-800/40 border-t border-slate-100 dark:border-slate-800">
                      <View className="mb-3.5">
                        <Text className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider">
                          📋 {t('consultations.summary')}
                        </Text>
                        <Text className="text-slate-850 dark:text-slate-350 text-sm mt-1 leading-relaxed">
                          {consultation.consultation_summary}
                        </Text>
                      </View>

                      <View className="bg-primary-50/50 dark:bg-slate-800 p-3.5 rounded-xl border border-primary-100/50">
                        <Text className="text-primary-700 dark:text-primary-400 text-xs font-bold uppercase tracking-wider">
                          💊 {t('consultations.prescription')}
                        </Text>
                        <Text className="text-slate-800 dark:text-slate-200 text-sm font-semibold mt-1.5 leading-relaxed whitespace-pre-line">
                          {consultation.prescription}
                        </Text>
                      </View>
                    </View>
                  )}
                </View>
              );
            })
          ) : (
            <View className="p-6 bg-white dark:bg-dark-card rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm items-center justify-center">
              <Text className="text-slate-400 text-sm font-medium italic">
                {t('consultations.no_consultations')}
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
