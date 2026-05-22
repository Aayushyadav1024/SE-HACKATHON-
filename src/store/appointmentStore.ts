import { create } from 'zustand';
import { Appointment, Consultation, DoctorProfile } from '../types';
import { appointmentService } from '../api/services';

interface MockDoctor {
  id: string;
  name: string;
  specialization: string;
  experience: number;
  languages: string[];
  rating: number;
  bio: string;
  slots: string[];
}

interface AppointmentState {
  specialties: string[];
  doctors: MockDoctor[];
  appointments: Appointment[];
  consultations: Consultation[];
  pendingDoctorApprovals: { id: string; name: string; specialization: string; experience: number; status: string }[];
  activeStep: number;
  selectedSpecialty: string | null;
  selectedDoctor: MockDoctor | null;
  selectedSlot: string | null;
  loading: boolean;
  error: string | null;

  setStep: (step: number) => void;
  selectSpecialty: (specialty: string) => void;
  selectDoctor: (doctor: MockDoctor) => void;
  selectSlot: (slot: string) => void;
  resetBookingFlow: () => void;
  bookAppointment: () => Promise<void>;
  addConsultationRecord: (doctorId: string, doctorName: string, specialization: string, prescription: string, summary: string) => void;
  approveDoctor: (id: string) => void;
  rejectDoctor: (id: string) => void;
}

export const useAppointmentStore = create<AppointmentState>((set, get) => ({
  specialties: [
    'General Medicine',
    'Pediatrics',
    'Dermatology',
    'Gynaecology',
    'Cardiology',
    'Orthopaedics'
  ],

  doctors: [
    {
      id: 'doc_1',
      name: 'Dr. Anand Verma',
      specialization: 'General Medicine',
      experience: 12,
      languages: ['English', 'Hindi', 'Marathi'],
      rating: 4.8,
      bio: 'Dedicated family physician with 12+ years of experience helping rural communities access quality health services.',
      slots: ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM']
    },
    {
      id: 'doc_2',
      name: 'Dr. Sunita Rao',
      specialization: 'Pediatrics',
      experience: 8,
      languages: ['English', 'Telugu', 'Tamil'],
      rating: 4.9,
      bio: 'Child health specialist focused on child growth, nutrition, vaccines, and early development screenings.',
      slots: ['09:30 AM', '10:30 AM', '03:00 PM', '04:00 PM']
    },
    {
      id: 'doc_3',
      name: 'Dr. Rajesh Patel',
      specialization: 'Dermatology',
      experience: 15,
      languages: ['English', 'Hindi', 'Gujarati'],
      rating: 4.7,
      bio: 'Expert in treating skin diseases, infections, allergies, and burns. Passionate about virtual medical access.',
      slots: ['11:00 AM', '12:00 PM', '04:00 PM', '05:00 PM']
    },
    {
      id: 'doc_4',
      name: 'Dr. Meera Sen',
      specialization: 'Gynaecology',
      experience: 10,
      languages: ['English', 'Bengali', 'Hindi'],
      rating: 4.9,
      bio: 'Specialist in maternal care, womens reproductive health, prenatal diagnostics, and wellness programs.',
      slots: ['09:00 AM', '11:30 AM', '02:30 PM', '03:30 PM']
    }
  ],

  appointments: [
    {
      id: 'appt_1',
      doctor_name: 'Dr. Anand Verma',
      specialization: 'General Medicine',
      scheduled_time: 'Today at 03:00 PM',
      patient_name: 'Ramesh Kumar',
      patient_id: 'pat_123',
      status: 'approved'
    },
    {
      id: 'appt_2',
      doctor_name: 'Dr. Sunita Rao',
      specialization: 'Pediatrics',
      scheduled_time: 'Tomorrow at 10:30 AM',
      patient_name: 'Babli Kumar',
      patient_id: 'pat_123',
      status: 'pending'
    }
  ],

  consultations: [
    {
      id: 'cons_1',
      doctor: 'Dr. Anand Verma',
      specialization: 'General Medicine',
      date: '15 May 2026',
      consultation_summary: 'Patient presented with mild seasonal fever, body aches, and dry cough. Recommended standard fluids and rest.',
      prescription: 'Tab Paracetamol 650mg - thrice a day for 3 days.\nTab Cetirizine 10mg - once daily at night for 5 days.'
    },
    {
      id: 'cons_2',
      doctor: 'Dr. Rajesh Patel',
      specialization: 'Dermatology',
      date: '02 May 2026',
      consultation_summary: 'Dry skin rash on left arm accompanied by itching. Diagnosed as mild contact dermatitis.',
      prescription: 'Calamine Lotion - apply twice daily on affected area.\nTab Levocetirizine 5mg - once daily for 5 days.'
    }
  ],

  pendingDoctorApprovals: [
    {
      id: 'doc_app_1',
      name: 'Dr. Vikram Deshmukh',
      specialization: 'Orthopaedics',
      experience: 11,
      status: 'pending'
    },
    {
      id: 'doc_app_2',
      name: 'Dr. Anjali Menon',
      specialization: 'Cardiology',
      experience: 14,
      status: 'pending'
    }
  ],

  activeStep: 0,
  selectedSpecialty: null,
  selectedDoctor: null,
  selectedSlot: null,
  loading: false,
  error: null,

  setStep: (step) => set({ activeStep: step }),
  selectSpecialty: (specialty) => set({ selectedSpecialty: specialty, activeStep: 1 }),
  selectDoctor: (doctor) => set({ selectedDoctor: doctor, activeStep: 2 }),
  selectSlot: (slot) => set({ selectedSlot: slot }),

  resetBookingFlow: () => set({
    activeStep: 0,
    selectedSpecialty: null,
    selectedDoctor: null,
    selectedSlot: null,
    error: null
  }),

  bookAppointment: async () => {
    const { selectedDoctor, selectedSpecialty, selectedSlot } = get();
    if (!selectedDoctor || !selectedSpecialty || !selectedSlot) {
      set({ error: 'Please select doctor, specialty, and slot' });
      return;
    }

    set({ loading: true, error: null });
    try {
      const scheduledTime = `Tomorrow at ${selectedSlot}`;
      let newAppointment: Appointment = {
        id: 'appt_' + Date.now(),
        doctor_name: selectedDoctor.name,
        specialization: selectedSpecialty,
        scheduled_time: scheduledTime,
        patient_name: 'Local Patient',
        patient_id: 'pat_123',
        status: 'approved'
      };

      try {
        const response = await appointmentService.bookAppointment({
          doctorId: selectedDoctor.id,
          specialization: selectedSpecialty,
          scheduledTime
        });
        if (response.success && response.appointment) {
          newAppointment = response.appointment;
        }
      } catch (err) {
        console.warn('Network appointment booking failed. Adding locally.', err);
      }

      set((state) => ({
        appointments: [newAppointment, ...state.appointments],
        loading: false,
        activeStep: 3 // Success step
      }));
    } catch (err: any) {
      set({ error: err.message || 'Failed to book appointment', loading: false });
    }
  },

  addConsultationRecord: (doctorId, doctorName, specialization, prescription, summary) => {
    const newConsultation: Consultation = {
      id: 'cons_' + Date.now(),
      doctor: doctorName,
      specialization,
      date: 'Today',
      consultation_summary: summary,
      prescription
    };

    set((state) => ({
      consultations: [newConsultation, ...state.consultations],
      // Filter out corresponding appointment from doctor queue
      appointments: state.appointments.filter((a) => a.id !== doctorId)
    }));
  },

  approveDoctor: (id) => set((state) => ({
    pendingDoctorApprovals: state.pendingDoctorApprovals.map(doc => 
      doc.id === id ? { ...doc, status: 'approved' } : doc
    )
  })),

  rejectDoctor: (id) => set((state) => ({
    pendingDoctorApprovals: state.pendingDoctorApprovals.filter(doc => doc.id !== id)
  }))
}));
