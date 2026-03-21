// config/api.js
export const API_BASE_URL = __DEV__ 
  ? 'http://localhost:5000/api'  // Android emulator
  : 'https://your-production-api.com/api';

// For physical device, use your computer's IP
// export const API_BASE_URL = 'http://192.168.1.100:5000/api';

export const API_ENDPOINTS = {
  // Auth endpoints
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  LOGOUT: '/auth/logout',
  REFRESH_TOKEN: '/auth/refresh-token',
  FORGOT_PASSWORD: '/auth/forgot-password',
  RESET_PASSWORD: '/auth/reset-password',
  VERIFY_EMAIL: '/auth/verify-email',
  
  // User endpoints
  GET_PROFILE: '/users/profile',
  UPDATE_PROFILE: '/users/profile',
  UPDATE_LOCATION: '/users/location',
  GET_USER: (id) => `/users/${id}`,
  
  // Threat endpoints
  GET_THREATS: '/threats',
  GET_THREAT: (id) => `/threats/${id}`,
  CREATE_THREAT: '/threats',
  UPDATE_THREAT: (id) => `/threats/${id}`,
  DELETE_THREAT: (id) => `/threats/${id}`,
  VERIFY_THREAT: (id) => `/threats/${id}/verify`,
  
  // Alert endpoints
  GET_ALERTS: '/alerts',
  GET_ALERT: (id) => `/alerts/${id}`,
  MARK_ALERT_READ: (id) => `/alerts/${id}/read`,
  
  // Emergency endpoints
  TRIGGER_EMERGENCY: '/emergency/trigger',
  GET_EMERGENCY_CONTACTS: '/emergency/contacts',
  ADD_EMERGENCY_CONTACT: '/emergency/contacts',
  UPDATE_EMERGENCY_CONTACT: (id) => `/emergency/contacts/${id}`,
  DELETE_EMERGENCY_CONTACT: (id) => `/emergency/contacts/${id}`,
  
  // Report endpoints
  CREATE_REPORT: '/reports',
  GET_REPORTS: '/reports',
  GET_REPORT: (id) => `/reports/${id}`,
  
  // Notification endpoints
  GET_NOTIFICATIONS: '/notifications',
  MARK_NOTIFICATION_READ: (id) => `/notifications/${id}/read`,
  MARK_ALL_READ: '/notifications/read-all',
};