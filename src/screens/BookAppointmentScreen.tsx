import React from 'react';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useAppointmentStore } from '../store/appointmentStore';
import { DoctorCard } from '../components/DoctorCard';
import { AppButton } from '../components/AppButton';
import { Stepper } from '../components/Stepper';
import { Header } from '../components/Header';

interface BookAppointmentScreenProps {
  onBack: () => void;
}

export const BookAppointmentScreen: React.FC<BookAppointmentScreenProps> = ({
  onBack
}) => {
  const { t } = useTranslation();
  
  const specialties = useAppointmentStore(state => state.specialties);
  const doctors = useAppointmentStore(state => state.doctors);
  const appointments = useAppointmentStore(state => state.appointments);
  const activeStep = useAppointmentStore(state => state.activeStep);
  const selectedSpecialty = useAppointmentStore(state => state.selectedSpecialty);
  const selectedDoctor = useAppointmentStore(state => state.selectedDoctor);
  const selectedSlot = useAppointmentStore(state => state.selectedSlot);
  const loading = useAppointmentStore(state => state.loading);
  const error = useAppointmentStore(state => state.error);

  const setStep = useAppointmentStore(state => state.setStep);
  const selectSpecialty = useAppointmentStore(state => state.selectSpecialty);
  const selectDoctor = useAppointmentStore(state => state.selectDoctor);
  const selectSlot = useAppointmentStore(state => state.selectSlot);
  const bookAppointment = useAppointmentStore(state => state.bookAppointment);
  const resetBookingFlow = useAppointmentStore(state => state.resetBookingFlow);

  const steps = [
    t('booking.choose_specialty'),
    t('booking.choose_doctor'),
    t('booking.choose_slot')
  ];

  const filteredDoctors = doctors.filter(
    (doc) => doc.specialization === selectedSpecialty
  );

  const handleFinish = () => {
    resetBookingFlow();
    onBack();
  };

  return (
    <SafeAreaView className="flex-1 bg-light-bg dark:bg-dark-bg">
      <Header 
        title={t('booking.title')} 
        onBackPress={activeStep === 3 ? undefined : () => {
          if (activeStep === 0) {
            resetBookingFlow();
            onBack();
          } else {
            setStep(activeStep - 1);
          }
        }} 
      />
      
      {activeStep < 3 ? <Stepper steps={steps} currentStep={activeStep} /> : null}

      <ScrollView className="flex-1 px-6 py-4" showsVerticalScrollIndicator={false}>
        {/* STEP 1: CHOOSE SPECIALTY */}
        {activeStep === 0 && (
          <View className="pb-10">
            <Text className="text-slate-800 dark:text-slate-200 text-lg font-bold mb-4">
              Select Medical Specialty
            </Text>

            <View className="flex-row flex-wrap gap-4 justify-between">
              {specialties.map((spec) => (
                <TouchableOpacity
                  key={spec}
                  className="w-[47%] bg-white dark:bg-dark-card p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm items-center justify-center min-h-[110px]"
                  onPress={() => selectSpecialty(spec)}
                  activeOpacity={0.7}
                >
                  <Text className="text-3xl mb-2">
                    {spec === 'General Medicine' ? '🩺' :
                     spec === 'Pediatrics' ? '👶' :
                     spec === 'Dermatology' ? '🧴' :
                     spec === 'Gynaecology' ? '🤰' :
                     spec === 'Cardiology' ? '❤️' : '🦴'}
                  </Text>
                  <Text className="text-slate-800 dark:text-slate-200 font-bold text-sm text-center">
                    {spec}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* STEP 2: CHOOSE DOCTOR */}
        {activeStep === 1 && (
          <View className="pb-10">
            <Text className="text-slate-800 dark:text-slate-200 text-lg font-bold mb-1">
              Available Specialists
            </Text>
            <Text className="text-slate-500 dark:text-slate-400 text-xs mb-4">
              Showing matching profiles in {selectedSpecialty}
            </Text>

            {filteredDoctors.length > 0 ? (
              filteredDoctors.map((doc) => (
                <DoctorCard
                  key={doc.id}
                  doctor={doc}
                  onPress={() => selectDoctor(doc)}
                />
              ))
            ) : (
              <View className="p-10 bg-white dark:bg-dark-card rounded-2xl items-center justify-center border border-slate-100">
                <Text className="text-slate-400 text-sm font-semibold italic text-center">
                  No active doctors available in this category currently.
                </Text>
              </View>
            )}
          </View>
        )}

        {/* STEP 3: CHOOSE SLOT & CONFIRM */}
        {activeStep === 2 && selectedDoctor && (
          <View className="pb-10">
            <Text className="text-slate-850 dark:text-slate-200 text-lg font-bold mb-1">
              Select Time & Confirm
            </Text>
            <Text className="text-slate-500 dark:text-slate-400 text-xs mb-4">
              Choose an active consultant slot for Dr. {selectedDoctor.name.split(' ').slice(1).join(' ')}
            </Text>

            {/* Doctor mini recap card */}
            <View className="p-4 bg-white dark:bg-dark-card border border-slate-100 dark:border-slate-800 rounded-2xl mb-5 flex-row items-center gap-3">
              <View className="w-12 h-12 bg-primary-50 rounded-2xl items-center justify-center">
                <Text className="text-2xl">👨‍⚕️</Text>
              </View>
              <View>
                <Text className="text-slate-900 dark:text-slate-100 font-bold text-base">
                  {selectedDoctor.name}
                </Text>
                <Text className="text-slate-500 text-xs font-semibold uppercase tracking-wider">
                  {selectedDoctor.specialization} • {selectedDoctor.experience} Yrs Exp
                </Text>
              </View>
            </View>

            {/* Slot selector grid */}
            <View className="flex-row flex-wrap gap-3 mb-6">
              {selectedDoctor.slots.map((slot) => {
                const isSelected = slot === selectedSlot;
                return (
                  <TouchableOpacity
                    key={slot}
                    className={`py-3 px-4 rounded-xl border flex-row items-center justify-center min-w-[29%] min-h-[46px]
                      ${isSelected 
                        ? 'bg-primary-500 border-primary-500' 
                        : 'bg-white dark:bg-dark-card border-slate-200 dark:border-slate-800'}`}
                    onPress={() => selectSlot(slot)}
                  >
                    <Text className={`font-bold text-sm ${isSelected ? 'text-white' : 'text-slate-700 dark:text-slate-350'}`}>
                      {slot}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {error ? (
              <View className="bg-rose-50 p-3 rounded-xl mb-4 border border-rose-100">
                <Text className="text-rose-600 text-xs font-semibold text-center">{error}</Text>
              </View>
            ) : null}

            <View className="gap-3 mt-6">
              <AppButton
                title={t('booking.title')}
                onPress={bookAppointment}
                loading={loading}
                disabled={!selectedSlot}
                size="lg"
              />
              <AppButton
                title={t('common.back')}
                onPress={() => setStep(1)}
                variant="outline"
              />
            </View>
          </View>
        )}

        {/* STEP 4: SUCCESS CONFIRMATION SCREEN */}
        {activeStep === 3 && selectedDoctor && selectedSlot && (
          <View className="items-center justify-center py-10 pb-16">
            <View className="w-20 h-20 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900 rounded-full items-center justify-center mb-6">
              <Text className="text-4xl">✓</Text>
            </View>

            <Text className="text-slate-900 dark:text-slate-100 font-extrabold text-2xl mb-2 text-center">
              {t('booking.booking_success')}
            </Text>
            
            <Text className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed text-center max-w-[280px] mb-6">
              {t('booking.success_details')}
            </Text>

            {/* Success Summary Receipt Card */}
            <View className="w-full max-w-sm p-5 bg-white dark:bg-dark-card border border-slate-100 dark:border-slate-800 rounded-3xl shadow-sm mb-8">
              <View className="border-b border-slate-50 dark:border-slate-800 pb-3 mb-3">
                <Text className="text-slate-500 text-xs font-bold uppercase tracking-wider">
                  Consultation Booking Receipt
                </Text>
              </View>
              
              <View className="gap-2.5">
                <Text className="text-slate-700 dark:text-slate-350 text-sm">
                  <Text className="font-semibold text-slate-500">Doctor:</Text> {selectedDoctor.name}
                </Text>
                <Text className="text-slate-700 dark:text-slate-350 text-sm">
                  <Text className="font-semibold text-slate-500">Specialty:</Text> {selectedDoctor.specialization}
                </Text>
                <Text className="text-slate-700 dark:text-slate-350 text-sm">
                  <Text className="font-semibold text-slate-500">Scheduled Time:</Text> Tomorrow at {selectedSlot}
                </Text>
                <Text className="text-slate-700 dark:text-slate-350 text-sm">
                  <Text className="font-semibold text-slate-500">Channel:</Text> MedConnect Virtual Meeting Room
                </Text>
              </View>
            </View>

            <AppButton
              title="Go to Dashboard"
              onPress={handleFinish}
              variant="primary"
              size="md"
              style={{ width: '100%', maxWidth: 280 }}
            />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};
