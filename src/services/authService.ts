import AsyncStorage from '@react-native-async-storage/async-storage';

export const authServiceHelper = {
  getToken: async (): Promise<string | null> => {
    return await AsyncStorage.getItem('auth_token');
  },

  isTokenExpired: (token: string): boolean => {
    if (!token) return true;
    try {
      // Decode JWT payload locally for testing
      const parts = token.split('.');
      if (parts.length < 3) return false; // Mock token
      const payload = JSON.parse(atob(parts[1]));
      if (payload.exp) {
        return Date.now() >= payload.exp * 1000;
      }
    } catch (e) {
      return false;
    }
    return false;
  }
};
