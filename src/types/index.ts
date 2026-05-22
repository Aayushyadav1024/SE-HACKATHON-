export interface User {
  userId: string;
  email: string;
  role: 'patient' | 'doctor' | 'admin';
  onboarding_complete: boolean;
  token?: string;
}

export interface PatientProfile {
  full_name: string;
  age: number;
  gender: string;
  location_district: string;
  location_state: string;
  language_preference: string;
  blood_group: string;
  known_conditions: string;
  allergies: string;
  current_medications: string;
}

export interface AvailabilitySlot {
  from: string; // e.g. "09:00"
  to: string;   // e.g. "17:00"
}

export interface DoctorProfile {
  full_name: string;
  phone: string;
  languages_spoken: string[];
  registration_number: string;
  specialization: string;
  years_experience: number;
  bio: string;
  availability_slots: Record<string, AvailabilitySlot[]>; // e.g. { "Mon": [{ from: "09:00", to: "12:00" }] }
}

export interface Appointment {
  id: string;
  doctor_name: string;
  specialization: string;
  scheduled_time: string;
  patient_name?: string;
  patient_id?: string;
  status: 'pending' | 'approved' | 'completed';
}

export interface Consultation {
  id: string;
  doctor: string;
  specialization: string;
  date: string;
  consultation_summary: string;
  prescription: string;
}

export interface Message {
  id: string;
  sender: 'patient' | 'ai';
  content: string;
  timestamp: string;
  suggest_booking?: boolean;
}

export interface AIResponse {
  reply: string;
  suggest_booking: boolean;
}
