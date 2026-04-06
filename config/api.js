import { Platform } from 'react-native';

const getBaseUrl = () => {
  if (__DEV__) {
    // For Android Emulator
    if (Platform.OS === 'android') {
      return 'http://10.0.2.2:5000/api';
    }
    // For iOS Simulator
    return 'http://localhost:5000/api';
  }
  return 'https://your-production-api.com/api';
};

export const API_BASE_URL = getBaseUrl();
export const API_ENDPOINTS = {
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  // ... other endpoints
};