import React, { useState } from 'react';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useAppointmentStore } from '../store/appointmentStore';
import { Header } from '../components/Header';
import { EmptyState } from '../components/EmptyState';

interface PastConsultationsScreenProps {
  onBack?: () => void; // Optional if navigated from back button
}

export const PastConsultationsScreen: React.FC<PastConsultationsScreenProps> = ({
  onBack
}) => {
  const { t } = useTranslation();
  const consultations = useAppointmentStore(state => state.consultations);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const filteredConsultations = consultations.filter((cons) => 
    cons.doctor.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cons.specialization.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <SafeAreaView className="flex-1 bg-light-bg dark:bg-dark-bg">
      <Header title={t('consultations.title')} onBackPress={onBack} />
      
      <View className="px-6 pt-4 pb-2">
        {/* Search input for accessibility */}
        <TextInput
          className="w-full min-h-[48px] px-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-dark-card text-slate-850 dark:text-slate-100 text-sm"
          placeholder="🔍 Search past consultations or prescriptions..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor="#94a3b8"
        />
      </View>

      <ScrollView className="flex-1 px-6 py-2" showsVerticalScrollIndicator={false}>
        {filteredConsultations.length > 0 ? (
          filteredConsultations.map((item) => {
            const isExpanded = expandedId === item.id;
            return (
              <View 
                key={item.id} 
                className="mb-4 bg-white dark:bg-dark-card rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden"
              >
                <TouchableOpacity
                  className="p-4 flex-row justify-between items-center"
                  onPress={() => toggleExpand(item.id)}
                  activeOpacity={0.7}
                >
                  <View className="flex-1">
                    <Text className="text-slate-900 dark:text-slate-100 font-extrabold text-base">
                      {item.doctor}
                    </Text>
                    <Text className="text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider mt-0.5">
                      {item.specialization} • {item.date}
                    </Text>
                  </View>
                  <Text className="text-primary-500 font-bold text-lg">
                    {isExpanded ? '▲' : '▼'}
                  </Text>
                </TouchableOpacity>

                {isExpanded && (
                  <View className="p-4 bg-slate-50 dark:bg-slate-800/40 border-t border-slate-100 dark:border-slate-800">
                    <View className="mb-4">
                      <Text className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider mb-1.5">
                        📋 Consultation Summary
                      </Text>
                      <Text className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
                        {item.consultation_summary}
                      </Text>
                    </View>

                    <View className="p-4 bg-primary-50/50 dark:bg-slate-800 rounded-2xl border border-primary-100/50">
                      <Text className="text-primary-700 dark:text-primary-400 text-xs font-bold uppercase tracking-wider mb-2">
                        💊 Prescription Details
                      </Text>
                      <Text className="text-slate-800 dark:text-slate-100 font-bold text-sm leading-relaxed whitespace-pre-line">
                        {item.prescription}
                      </Text>
                    </View>
                  </View>
                )}
              </View>
            );
          })
        ) : (
          <EmptyState
            title="No Consultations Found"
            description="We couldn't find any consultations matching your search."
            illustration="📋"
          />
        )}
        <View className="pb-10" />
      </ScrollView>
    </SafeAreaView>
  );
};
