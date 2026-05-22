import apiClient from './client';
import { User, PatientProfile, DoctorProfile, Appointment, AIResponse, Consultation } from '../types';

export const authService = {
  register: async (email: string, password: string, role: 'patient' | 'doctor') => {
    const response = await apiClient.post<{ success: boolean; token?: string; role?: string }>('/auth/register', {
      email,
      password,
      role
    });
    return response.data;
  },

  login: async (email: string, password: string) => {
    const response = await apiClient.post<{
      success: boolean;
      data: {
        userId: string;
        token: string;
        role: 'patient' | 'doctor' | 'admin';
        onboarding_complete: boolean;
      }
    }>('/auth/login', { email, password });
    return response.data;
  }
};

export const patientService = {
  submitProfile: async (profile: PatientProfile) => {
    const response = await apiClient.post<{ success: boolean }>('/patients/profile', profile);
    return response.data;
  }
};

export const doctorService = {
  submitProfile: async (profile: DoctorProfile) => {
    const response = await apiClient.post<{ success: boolean }>('/doctors/profile', profile);
    return response.data;
  }
};

export const aiService = {
  sendChatMessage: async (message: string) => {
    const response = await apiClient.post<AIResponse>('/ai/chat', { message });
    return response.data;
  }
};

export const appointmentService = {
  bookAppointment: async (appointmentData: {
    doctorId: string;
    specialization: string;
    scheduledTime: string;
  }) => {
    const response = await apiClient.post<{ success: boolean; appointment: Appointment }>('/appointments', appointmentData);
    return response.data;
  }
};
