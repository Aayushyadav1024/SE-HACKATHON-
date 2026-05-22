import React, { useState, useEffect } from 'react';
import { View, SafeAreaView } from 'react-native';
import { useAuthStore } from '../store/authStore';
import { useLanguageStore } from '../store/languageStore';
import { LoadingSpinner } from '../components/LoadingSpinner';

// Import All 13 Screens
import { LandingScreen } from '../screens/LandingScreen';
import { LoginScreen } from '../screens/LoginScreen';
import { SignUpScreen } from '../screens/SignUpScreen';
import { PatientOnboardingScreen } from '../screens/PatientOnboardingScreen';
import { DoctorOnboardingScreen } from '../screens/DoctorOnboardingScreen';
import { PatientDashboardScreen } from '../screens/PatientDashboardScreen';
import { AIChatScreen } from '../screens/AIChatScreen';
import { BookAppointmentScreen } from '../screens/BookAppointmentScreen';
import { PastConsultationsScreen } from '../screens/PastConsultationsScreen';
import { DoctorDashboardScreen } from '../screens/DoctorDashboardScreen';
import { PreCallPatientScreen } from '../screens/PreCallPatientScreen';
import { PostCallEntryScreen } from '../screens/PostCallEntryScreen';
import { AdminDashboardScreen } from '../screens/AdminDashboardScreen';

export const AppNavigator: React.FC = () => {
  const { isAuthenticated, user, initializeAuth } = useAuthStore();
  const { initializeLanguage } = useLanguageStore();
  const [appReady, setAppReady] = useState(false);

  // Navigations Screen States
  const [currentScreen, setCurrentScreen] = useState<string>('Landing');
  
  // Navigation Params
  const [selectedAppointmentId, setSelectedAppointmentId] = useState<string>('');

  // Bootstrap Auth Token Persistence & Languages Spoken
  useEffect(() => {
    const bootstrapApp = async () => {
      await initializeAuth();
      await initializeLanguage();
      setAppReady(true);
    };
    bootstrapApp();
  }, []);

  // Role-based Stack Guard Transitions
  useEffect(() => {
    if (isAuthenticated && user) {
      if (user.role === 'patient') {
        if (user.onboarding_complete) {
          setCurrentScreen('PatientDashboard');
        } else {
          setCurrentScreen('PatientOnboarding');
        }
      } else if (user.role === 'doctor') {
        if (user.onboarding_complete) {
          setCurrentScreen('DoctorDashboard');
        } else {
          setCurrentScreen('DoctorOnboarding');
        }
      } else if (user.role === 'admin') {
        setCurrentScreen('AdminDashboard');
      }
    } else {
      setCurrentScreen('Landing');
    }
  }, [isAuthenticated, user?.onboarding_complete, user?.role]);

  if (!appReady) {
    return <LoadingSpinner message="Initializing MedConnect..." />;
  }

  // Navigation handlers
  const navigateTo = (screenName: string) => {
    setCurrentScreen(screenName);
  };

  return (
    <View className="flex-1 bg-light-bg dark:bg-dark-bg">
      {/* ---------------------------------------------------- */}
      {/* UNAUTHENTICATED STACK                                */}
      {/* ---------------------------------------------------- */}
      {currentScreen === 'Landing' && (
        <LandingScreen
          onNavigateToLogin={() => navigateTo('Login')}
          onNavigateToSignUp={() => navigateTo('SignUp')}
        />
      )}

      {currentScreen === 'Login' && (
        <LoginScreen
          onBack={() => navigateTo('Landing')}
          onNavigateToSignUp={() => navigateTo('SignUp')}
        />
      )}

      {currentScreen === 'SignUp' && (
        <SignUpScreen
          onBack={() => navigateTo('Landing')}
          onNavigateToLogin={() => navigateTo('Login')}
        />
      )}

      {/* ---------------------------------------------------- */}
      {/* PROFILE ONBOARDING STACK (PROTECTED)                 */}
      {/* ---------------------------------------------------- */}
      {currentScreen === 'PatientOnboarding' && (
        <PatientOnboardingScreen />
      )}

      {currentScreen === 'DoctorOnboarding' && (
        <DoctorOnboardingScreen />
      )}

      {/* ---------------------------------------------------- */}
      {/* PATIENT CLIENT WORKSPACE STACK (PROTECTED)           */}
      {/* ---------------------------------------------------- */}
      {currentScreen === 'PatientDashboard' && (
        <PatientDashboardScreen
          onNavigateToAIChat={() => navigateTo('AIChat')}
          onNavigateToBooking={() => navigateTo('BookAppointment')}
          onNavigateToMeet={(meetUrl) => {
            console.log('Opening consultation room url:', meetUrl);
            alert('Opening Telehealth Video Consultation Jitsi Call...\nRoom: medconnect-telehealth-session');
          }}
        />
      )}

      {currentScreen === 'AIChat' && (
        <AIChatScreen
          onBack={() => navigateTo('PatientDashboard')}
          onNavigateToBooking={() => navigateTo('BookAppointment')}
        />
      )}

      {currentScreen === 'BookAppointment' && (
        <BookAppointmentScreen
          onBack={() => navigateTo('PatientDashboard')}
        />
      )}

      {currentScreen === 'PastConsultations' && (
        <PastConsultationsScreen
          onBack={() => navigateTo('PatientDashboard')}
        />
      )}

      {/* ---------------------------------------------------- */}
      {/* DOCTOR CLINICAL WORKSPACE STACK (PROTECTED)          */}
      {/* ---------------------------------------------------- */}
      {currentScreen === 'DoctorDashboard' && (
        <DoctorDashboardScreen
          onNavigateToPreCall={(apptId) => {
            setSelectedAppointmentId(apptId);
            navigateTo('PreCallPatient');
          }}
          onNavigateToMeet={(apptId) => {
            setSelectedAppointmentId(apptId);
            console.log('Connecting Jitsi call room for appt:', apptId);
            alert('Consultation call started. Click OK when consultation is completed to record prescription.');
            navigateTo('PostCallEntry');
          }}
        />
      )}

      {currentScreen === 'PreCallPatient' && (
        <PreCallPatientScreen
          appointmentId={selectedAppointmentId}
          onBack={() => navigateTo('DoctorDashboard')}
          onJoinMeet={() => {
            alert('Consultation call started. Click OK when consultation is completed to record prescription.');
            navigateTo('PostCallEntry');
          }}
        />
      )}

      {currentScreen === 'PostCallEntry' && (
        <PostCallEntryScreen
          appointmentId={selectedAppointmentId}
          onFinishSubmit={() => navigateTo('DoctorDashboard')}
        />
      )}

      {/* ---------------------------------------------------- */}
      {/* ADMIN CONTROL PANEL STACK (PROTECTED)                 */}
      {/* ---------------------------------------------------- */}
      {currentScreen === 'AdminDashboard' && (
        <AdminDashboardScreen />
      )}
    </View>
  );
};
