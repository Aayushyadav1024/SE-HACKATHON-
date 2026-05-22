import React from 'react';
import { View, Text } from 'react-native';
import { AppButton } from './AppButton';
import { Appointment } from '../types';

interface AppointmentCardProps {
  appointment: Appointment;
  role: 'patient' | 'doctor';
  onJoinMeet: () => void;
  onPatientInfo?: () => void; // Required for doctors
}

export const AppointmentCard: React.FC<AppointmentCardProps> = ({
  appointment,
  role,
  onJoinMeet,
  onPatientInfo
}) => {
  const isApproved = appointment.status === 'approved';

  return (
    <View className="p-4 mb-4 rounded-2xl bg-white dark:bg-dark-card border border-slate-100 dark:border-slate-800 shadow-sm">
      <View className="flex-row justify-between items-center mb-3">
        <View className="flex-1">
          <Text className="text-slate-900 dark:text-slate-100 text-lg font-bold">
            {role === 'patient' ? appointment.doctor_name : appointment.patient_name}
          </Text>
          <Text className="text-primary-600 dark:text-primary-400 text-sm font-semibold uppercase tracking-wider">
            {appointment.specialization}
          </Text>
        </View>

        <View className={`px-3 py-1 rounded-full ${isApproved ? 'bg-emerald-50 dark:bg-emerald-950/30' : 'bg-amber-50 dark:bg-amber-950/30'}`}>
          <Text className={`text-xs font-bold ${isApproved ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}`}>
            {isApproved ? 'Confirmed' : 'Pending Approval'}
          </Text>
        </View>
      </View>

      <View className="bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl mb-4">
        <Text className="text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">
          Scheduled Time
        </Text>
        <Text className="text-slate-800 dark:text-slate-200 text-base font-bold mt-1">
          📅 {appointment.scheduled_time}
        </Text>
      </View>

      <View className="flex-row gap-3">
        {role === 'doctor' && onPatientInfo ? (
          <View className="flex-1">
            <AppButton
              title="Patient Info"
              onPress={onPatientInfo}
              variant="outline"
              size="sm"
            />
          </View>
        ) : null}

        <View className="flex-1">
          <AppButton
            title="Join Meet"
            onPress={onJoinMeet}
            variant="primary"
            size="sm"
            disabled={!isApproved}
          />
        </View>
      </View>
    </View>
  );
};
