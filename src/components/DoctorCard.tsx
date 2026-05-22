import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

interface Doctor {
  id: string;
  name: string;
  specialization: string;
  experience: number;
  languages: string[];
  rating: number;
  bio: string;
  slots: string[];
}

interface DoctorCardProps {
  doctor: Doctor;
  onPress?: () => void;
  selected?: boolean;
}

export const DoctorCard: React.FC<DoctorCardProps> = ({
  doctor,
  onPress,
  selected = false
}) => {
  return (
    <TouchableOpacity
      className={`p-4 mb-4 rounded-2xl border bg-white dark:bg-dark-card shadow-sm active:opacity-90 transition-all
        ${selected ? 'border-primary-500 ring-2 ring-primary-100 dark:ring-primary-900/30' : 'border-slate-100 dark:border-slate-800'}`}
      onPress={onPress}
      disabled={!onPress}
    >
      <View className="flex-row justify-between items-start mb-2">
        <View className="flex-1">
          <Text className="text-slate-900 dark:text-slate-100 text-lg font-bold">
            {doctor.name}
          </Text>
          <Text className="text-primary-600 dark:text-primary-400 text-sm font-semibold mt-0.5 uppercase tracking-wide">
            {doctor.specialization}
          </Text>
        </View>

        <View className="bg-primary-50 dark:bg-slate-800 px-2.5 py-1 rounded-lg flex-row items-center">
          <Text className="text-primary-700 dark:text-primary-400 text-xs font-bold">
            ★ {doctor.rating}
          </Text>
        </View>
      </View>

      <Text className="text-slate-600 dark:text-slate-400 text-sm mb-3.5 leading-relaxed" numberOfLines={2}>
        {doctor.bio}
      </Text>

      <View className="flex-row flex-wrap gap-2 mb-3">
        <View className="bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-xl">
          <Text className="text-slate-700 dark:text-slate-300 text-xs font-medium">
            {doctor.experience} yrs exp
          </Text>
        </View>
        
        {doctor.languages.map((lang, idx) => (
          <View key={idx} className="bg-secondary-50 dark:bg-sky-950/40 px-3 py-1.5 rounded-xl">
            <Text className="text-secondary-600 dark:text-secondary-400 text-xs font-medium">
              {lang}
            </Text>
          </View>
        ))}
      </View>

      {onPress ? (
        <View className="border-t border-slate-50 dark:border-slate-800 pt-3 flex-row justify-between items-center">
          <Text className="text-slate-500 dark:text-slate-500 text-xs font-medium">
            Available Slots: {doctor.slots.length}
          </Text>
          <Text className="text-primary-500 font-bold text-sm">
            {selected ? 'Selected' : 'Select Doctor →'}
          </Text>
        </View>
      ) : null}
    </TouchableOpacity>
  );
};
