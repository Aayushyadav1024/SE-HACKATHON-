import React from 'react';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useAppointmentStore } from '../store/appointmentStore';
import { Header } from '../components/Header';

export const AdminDashboardScreen: React.FC = () => {
  const { t } = useTranslation();
  const pendingApprovals = useAppointmentStore(state => state.pendingDoctorApprovals);
  const approveDoctor = useAppointmentStore(state => state.approveDoctor);
  const rejectDoctor = useAppointmentStore(state => state.rejectDoctor);

  // Platform Metrics
  const metrics = [
    { title: t('admin_dashboard.total_patients'), count: '1,420', change: '+12% this week', icon: '👥', color: 'bg-teal-500' },
    { title: t('admin_dashboard.total_doctors'), count: '84', change: '+3% this week', icon: '🩺', color: 'bg-sky-500' },
    { title: t('admin_dashboard.appointments'), count: '320', change: '+8% this week', icon: '📅', color: 'bg-emerald-500' },
    { title: 'AI Diagnostics Run', count: '4,105', change: '+24% this week', icon: '🤖', color: 'bg-indigo-500' }
  ];

  // Mock Master User List
  const allUsers = [
    { name: 'Ramesh Kumar', email: 'ramesh.k@gmail.com', role: 'Patient', registered: '12 May 2026' },
    { name: 'Dr. Anand Verma', email: 'anand.verma@medconnect.app', role: 'Doctor', registered: '01 May 2026' },
    { name: 'Dr. Sunita Rao', email: 'sunita.rao@medconnect.app', role: 'Doctor', registered: '05 May 2026' },
    { name: 'Babli Devi', email: 'babli.devi@yahoo.com', role: 'Patient', registered: '18 May 2026' }
  ];

  return (
    <SafeAreaView className="flex-1 bg-slate-50 dark:bg-dark-bg">
      <Header title={t('admin_dashboard.title')} showLogout />

      <ScrollView className="flex-1 px-8 py-6" showsVerticalScrollIndicator={false}>
        {/* Top welcome */}
        <View className="mb-6">
          <Text className="text-slate-900 dark:text-slate-100 text-3xl font-black">
            MedConnect Control Panel
          </Text>
          <Text className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            Real-time analytics telemetry, credentials audit, and medical approvals platform.
          </Text>
        </View>

        {/* METRICS GRID: Responsive Web Grid (renders in rows on mobile, side-by-side on Web) */}
        <View className="flex-row flex-wrap justify-between gap-4 mb-8">
          {metrics.map((m, idx) => (
            <View 
              key={idx} 
              className="flex-1 min-w-[220px] bg-white dark:bg-dark-card border border-slate-100 dark:border-slate-800 p-5 rounded-3xl shadow-sm"
            >
              <View className="flex-row justify-between items-center mb-3">
                <Text className="text-slate-400 text-xs font-bold uppercase tracking-wider">{m.title}</Text>
                <View className={`w-8 h-8 rounded-xl ${m.color} items-center justify-center`}>
                  <Text className="text-white text-base">{m.icon}</Text>
                </View>
              </View>
              <Text className="text-slate-900 dark:text-slate-100 text-3xl font-black">{m.count}</Text>
              <Text className="text-emerald-500 text-xs font-bold mt-1.5">{m.change}</Text>
            </View>
          ))}
        </View>

        {/* BOTTOM SECTIONS: APPROVALS & USERS (Web row side-by-side) */}
        <View className="flex-row flex-wrap justify-between gap-6 pb-12">
          
          {/* Section 1: Doctor approvals table */}
          <View className="flex-1 min-w-[320px] bg-white dark:bg-dark-card border border-slate-100 dark:border-slate-800 rounded-3xl p-5 shadow-sm">
            <Text className="text-slate-900 dark:text-slate-100 font-extrabold text-lg mb-4">
              🛡️ {t('admin_dashboard.doctor_approvals')}
            </Text>

            {pendingApprovals.length > 0 ? (
              pendingApprovals.map((doc) => (
                <View 
                  key={doc.id}
                  className="p-4 mb-3 border border-slate-50 dark:border-slate-800 rounded-2xl flex-row justify-between items-center"
                >
                  <View className="flex-1">
                    <Text className="text-slate-800 dark:text-slate-200 font-bold text-base">
                      {doc.name}
                    </Text>
                    <Text className="text-slate-500 text-xs font-medium">
                      Specialty: {doc.specialization} • {doc.experience} Yrs Exp
                    </Text>
                    <View className="flex-row items-center gap-1.5 mt-1.5">
                      <View className={`w-2.5 h-2.5 rounded-full ${doc.status === 'approved' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                      <Text className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        {doc.status}
                      </Text>
                    </View>
                  </View>

                  {doc.status === 'pending' ? (
                    <View className="flex-row gap-2">
                      <TouchableOpacity 
                        className="bg-emerald-500 px-3 py-1.5 rounded-xl flex-row items-center justify-center min-h-[36px]"
                        onPress={() => approveDoctor(doc.id)}
                      >
                        <Text className="text-white text-xs font-bold">Approve</Text>
                      </TouchableOpacity>
                      <TouchableOpacity 
                        className="bg-rose-50 px-3 py-1.5 rounded-xl border border-rose-200 flex-row items-center justify-center min-h-[36px]"
                        onPress={() => rejectDoctor(doc.id)}
                      >
                        <Text className="text-rose-600 text-xs font-bold">Reject</Text>
                      </TouchableOpacity>
                    </View>
                  ) : (
                    <Text className="text-emerald-500 text-xs font-bold">Approved ✓</Text>
                  )}
                </View>
              ))
            ) : (
              <View className="p-10 border border-slate-50 rounded-2xl items-center justify-center">
                <Text className="text-slate-400 text-sm font-semibold italic text-center">
                  No pending doctor approval requests.
                </Text>
              </View>
            )}
          </View>

          {/* Section 2: All Users table */}
          <View className="flex-1 min-w-[320px] bg-white dark:bg-dark-card border border-slate-100 dark:border-slate-800 rounded-3xl p-5 shadow-sm">
            <Text className="text-slate-900 dark:text-slate-100 font-extrabold text-lg mb-4">
              👥 Registered Users catalog
            </Text>

            <View className="border border-slate-100 dark:border-slate-800 rounded-2xl overflow-hidden">
              {allUsers.map((item, idx) => (
                <View 
                  key={idx}
                  className={`p-3.5 flex-row justify-between items-center border-b border-slate-50 dark:border-slate-800
                    ${idx % 2 === 0 ? 'bg-slate-50/40 dark:bg-slate-800/10' : ''}`}
                >
                  <View>
                    <Text className="text-slate-850 dark:text-slate-100 font-bold text-sm">
                      {item.name}
                    </Text>
                    <Text className="text-slate-400 text-[10px]">
                      {item.email}
                    </Text>
                  </View>

                  <View className="items-end">
                    <View className={`px-2.5 py-0.5 rounded-full ${item.role === 'Doctor' ? 'bg-sky-50 dark:bg-sky-950/20' : 'bg-teal-50 dark:bg-teal-950/20'}`}>
                      <Text className={`text-[10px] font-bold uppercase tracking-wider ${item.role === 'Doctor' ? 'text-sky-600' : 'text-teal-600'}`}>
                        {item.role}
                      </Text>
                    </View>
                    <Text className="text-slate-400 text-[9px] mt-1">
                      Joined {item.registered}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          </View>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
