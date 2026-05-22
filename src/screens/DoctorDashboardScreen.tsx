import React, { useState } from 'react';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '../store/authStore';
import { useAppointmentStore } from '../store/appointmentStore';
import { AppointmentCard } from '../components/AppointmentCard';
import { BottomTabBar } from '../components/BottomTabBar';
import { Header } from '../components/Header';
import { EmptyState } from '../components/EmptyState';

interface DoctorDashboardScreenProps {
  onNavigateToPreCall: (appointmentId: string) => void;
  onNavigateToMeet: (appointmentId: string) => void;
}

export const DoctorDashboardScreen: React.FC<DoctorDashboardScreenProps> = ({
  onNavigateToPreCall,
  onNavigateToMeet
}) => {
  const { t } = useTranslation();
  const user = useAuthStore(state => state.user);
  const doctorProfile = useAuthStore(state => state.doctorProfile);
  const appointments = useAppointmentStore(state => state.appointments);
  const consultations = useAppointmentStore(state => state.consultations);

  const [activeTab, setActiveTab] = useState('dashboard');

  const doctorName = doctorProfile?.full_name || user?.email.split('@')[0] || 'Doctor';

  // Filter appointments for Doctor Dashboard
  // In a real app, these would be fetched from server based on Doctor ID.
  const todayAppointments = appointments.filter(a => a.scheduled_time.toLowerCase().includes('today'));
  const upcomingAppointments = appointments.filter(a => !a.scheduled_time.toLowerCase().includes('today'));

  const tabs = [
    { key: 'dashboard', label: t('doctor_dashboard.tabs.dashboard'), icon: '📊' },
    { key: 'history', label: t('doctor_dashboard.tabs.history'), icon: '📋' },
    { key: 'profile', label: t('doctor_dashboard.tabs.profile'), icon: '👤' }
  ];

  return (
    <SafeAreaView className="flex-1 bg-light-bg dark:bg-dark-bg justify-between">
      <View className="flex-1">
        <Header title={t('doctor_dashboard.title')} showLogout />

        <ScrollView className="flex-1 px-6 py-4" showsVerticalScrollIndicator={false}>
          {/* TAB 1: DASHBOARD VIEW */}
          {activeTab === 'dashboard' && (
            <View className="pb-10">
              {/* Profile welcome */}
              <View className="mb-6 bg-primary-500 p-5 rounded-3xl shadow-sm">
                <Text className="text-white text-2xl font-black">
                  Hi, {doctorName}
                </Text>
                <Text className="text-primary-100 text-xs font-semibold uppercase tracking-wider mt-1">
                  🩺 Specialty: {doctorProfile?.specialization || 'General Medicine'}
                </Text>
              </View>

              {/* Today's Queue */}
              <View className="mb-6">
                <Text className="text-slate-800 dark:text-slate-200 text-lg font-extrabold mb-3">
                  {t('doctor_dashboard.today')}
                </Text>
                
                {todayAppointments.length > 0 ? (
                  todayAppointments.map((appt) => (
                    <AppointmentCard
                      key={appt.id}
                      appointment={appt}
                      role="doctor"
                      onJoinMeet={() => onNavigateToMeet(appt.id)}
                      onPatientInfo={() => onNavigateToPreCall(appt.id)}
                    />
                  ))
                ) : (
                  <View className="p-5 bg-white dark:bg-dark-card rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm items-center justify-center">
                    <Text className="text-slate-400 text-sm font-semibold italic">
                      No consultation bookings lined up for today.
                    </Text>
                  </View>
                )}
              </View>

              {/* Upcoming Queue */}
              <View className="mb-6">
                <Text className="text-slate-800 dark:text-slate-200 text-lg font-extrabold mb-3">
                  {t('doctor_dashboard.upcoming')}
                </Text>
                
                {upcomingAppointments.length > 0 ? (
                  upcomingAppointments.map((appt) => (
                    <AppointmentCard
                      key={appt.id}
                      appointment={appt}
                      role="doctor"
                      onJoinMeet={() => onNavigateToMeet(appt.id)}
                      onPatientInfo={() => onNavigateToPreCall(appt.id)}
                    />
                  ))
                ) : (
                  <View className="p-5 bg-white dark:bg-dark-card rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm items-center justify-center">
                    <Text className="text-slate-400 text-sm font-semibold italic text-center">
                      No future consultations scheduled yet.
                    </Text>
                  </View>
                )}
              </View>
            </View>
          )}

          {/* TAB 2: CONSULTATION HISTORY VIEW */}
          {activeTab === 'history' && (
            <View className="pb-10">
              <Text className="text-slate-800 dark:text-slate-200 text-lg font-bold mb-4">
                Clinical Consultation History
              </Text>
              
              {consultations.length > 0 ? (
                consultations.map((cons) => (
                  <View key={cons.id} className="mb-4 p-4 bg-white dark:bg-dark-card rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm">
                    <Text className="text-slate-900 dark:text-slate-100 font-bold text-base">
                      Patient ID: {cons.id}
                    </Text>
                    <Text className="text-slate-500 text-xs font-semibold mb-3">
                      📅 Consulted on: {cons.date}
                    </Text>
                    
                    <View className="mb-3">
                      <Text className="text-slate-400 text-xs font-bold uppercase tracking-wider">Summary Notes</Text>
                      <Text className="text-slate-700 dark:text-slate-300 text-sm mt-1 leading-relaxed">{cons.consultation_summary}</Text>
                    </View>

                    <View className="bg-slate-50 dark:bg-slate-800 p-3.5 rounded-xl border border-slate-100">
                      <Text className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider">Prescribed medicines</Text>
                      <Text className="text-slate-850 dark:text-slate-200 text-sm font-semibold mt-1 whitespace-pre-line leading-relaxed">{cons.prescription}</Text>
                    </View>
                  </View>
                ))
              ) : (
                <EmptyState
                  title="No consultations recorded"
                  description="You haven't recorded any patient consultations yet."
                />
              )}
            </View>
          )}

          {/* TAB 3: PROFILE & SCHEDULE VIEW */}
          {activeTab === 'profile' && (
            <View className="pb-10">
              <Text className="text-slate-800 dark:text-slate-200 text-lg font-bold mb-4">
                Doctor Profile Details
              </Text>

              {/* Bio & Details card */}
              <View className="p-5 bg-white dark:bg-dark-card border border-slate-100 dark:border-slate-800 rounded-3xl shadow-sm mb-6">
                <Text className="text-slate-900 dark:text-slate-100 text-lg font-extrabold mb-1">
                  {doctorName}
                </Text>
                <Text className="text-primary-600 dark:text-primary-400 text-xs font-bold uppercase tracking-wider mb-4">
                  {doctorProfile?.specialization || 'General Medicine Specialist'}
                </Text>

                <View className="gap-3.5">
                  <View>
                    <Text className="text-slate-400 text-xs font-bold uppercase tracking-wider">Registration Number</Text>
                    <Text className="text-slate-800 dark:text-slate-200 text-sm font-semibold mt-0.5">{doctorProfile?.registration_number || 'MCI-87654'}</Text>
                  </View>
                  <View>
                    <Text className="text-slate-400 text-xs font-bold uppercase tracking-wider">Phone Contact</Text>
                    <Text className="text-slate-850 dark:text-slate-200 text-sm font-semibold mt-0.5">{doctorProfile?.phone || '+91 9876543210'}</Text>
                  </View>
                  <View>
                    <Text className="text-slate-400 text-xs font-bold uppercase tracking-wider">Languages Spoken</Text>
                    <Text className="text-slate-850 dark:text-slate-200 text-sm font-semibold mt-0.5">{doctorProfile?.languages_spoken?.join(', ') || 'English, Hindi, Marathi'}</Text>
                  </View>
                  <View>
                    <Text className="text-slate-400 text-xs font-bold uppercase tracking-wider">Short Bio</Text>
                    <Text className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mt-0.5">{doctorProfile?.bio || 'Dedicated medical professional helping rural communities access virtual healthcare diagnostics easily.'}</Text>
                  </View>
                </View>
              </View>
            </View>
          )}
        </ScrollView>
      </View>

      {/* Tabs */}
      <BottomTabBar
        tabs={tabs}
        activeTab={activeTab}
        onTabPress={setActiveTab}
      />
    </SafeAreaView>
  );
};
