import React from 'react';
import { View, Text, SafeAreaView, ScrollView } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useTranslation } from 'react-i18next';
import { Header } from '../components/Header';
import { AppInput } from '../components/AppInput';
import { AppButton } from '../components/AppButton';
import { useAppointmentStore } from '../store/appointmentStore';

const postCallSchema = z.object({
  prescription: z.string().min(5, 'Prescription detail must be recorded'),
  consultation_summary: z.string().min(5, 'Consultation summary must be recorded')
});

type PostCallFormData = z.infer<typeof postCallSchema>;

interface PostCallEntryScreenProps {
  appointmentId: string;
  onFinishSubmit: () => void;
}

export const PostCallEntryScreen: React.FC<PostCallEntryScreenProps> = ({
  appointmentId,
  onFinishSubmit
}) => {
  const { t } = useTranslation();
  const addConsultationRecord = useAppointmentStore(state => state.addConsultationRecord);

  const { control, handleSubmit, formState: { errors } } = useForm<PostCallFormData>({
    resolver: zodResolver(postCallSchema),
    defaultValues: {
      prescription: '',
      consultation_summary: ''
    }
  });

  const onSubmit = (data: PostCallFormData) => {
    try {
      // Add recorded consult profile to global histories
      addConsultationRecord(
        appointmentId,
        'Ramesh Kumar', // In real app, resolved from patient ID
        'General Medicine',
        data.prescription,
        data.consultation_summary
      );
      onFinishSubmit();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-light-bg dark:bg-dark-bg justify-between">
      <View className="flex-1">
        <Header title={t('post_call.title')} />

        <ScrollView className="flex-1 px-6 py-5" showsVerticalScrollIndicator={false}>
          <View className="mb-5">
            <Text className="text-slate-900 dark:text-slate-100 text-xl font-extrabold">
              Complete Consultation Record
            </Text>
            <Text className="text-slate-500 text-xs mt-0.5 leading-relaxed">
              Record prescription medicines, dosage rules, and clinical summary notes for the patient.
            </Text>
          </View>

          {/* Form Fields */}
          <Controller
            control={control}
            name="consultation_summary"
            render={({ field: { onChange, onBlur, value } }) => (
              <AppInput
                label={t('post_call.summary')}
                placeholder="e.g. Patient presented with seasonal viral cold, mild chest congestion. Rest and warm fluids advised."
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                multiline
                numberOfLines={5}
                style={{ minHeight: 120, textAlignVertical: 'top' }}
                error={errors.consultation_summary?.message}
              />
            )}
          />

          <Controller
            control={control}
            name="prescription"
            render={({ field: { onChange, onBlur, value } }) => (
              <AppInput
                label={t('post_call.prescription')}
                placeholder="e.g. Tab Amoxicillin 500mg - thrice daily for 5 days after food. Cough Syrup - 10ml thrice daily for 3 days."
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                multiline
                numberOfLines={6}
                style={{ minHeight: 140, textAlignVertical: 'top' }}
                error={errors.prescription?.message}
              />
            )}
          />
        </ScrollView>
      </View>

      {/* Action Submit */}
      <View className="p-4 bg-white dark:bg-dark-card border-t border-slate-100 dark:border-slate-800">
        <AppButton 
          title={t('post_call.submit')} 
          onPress={handleSubmit(onSubmit)} 
          variant="primary"
          size="lg"
        />
      </View>
    </SafeAreaView>
  );
};
