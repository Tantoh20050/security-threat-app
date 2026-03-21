// services/emergencyService.js
import api from './api';
import { API_ENDPOINTS } from '../config/api';
import * as Location from 'expo-location';

class EmergencyService {
  async triggerEmergency(emergencyData = {}) {
    try {
      // Get current location
      const { status } = await Location.requestForegroundPermissionsAsync();
      let location = emergencyData.location;

      if (status === 'granted' && !location) {
        const currentLocation = await Location.getCurrentPositionAsync({});
        location = {
          lat: currentLocation.coords.latitude,
          lng: currentLocation.coords.longitude
        };
      }

      const data = {
        ...emergencyData,
        location,
        timestamp: new Date().toISOString()
      };

      return await api.post(API_ENDPOINTS.TRIGGER_EMERGENCY, data);
    } catch (error) {
      throw error;
    }
  }

  async getEmergencyContacts() {
    try {
      return await api.get(API_ENDPOINTS.GET_EMERGENCY_CONTACTS);
    } catch (error) {
      throw error;
    }
  }

  async addEmergencyContact(contactData) {
    try {
      return await api.post(API_ENDPOINTS.ADD_EMERGENCY_CONTACT, contactData);
    } catch (error) {
      throw error;
    }
  }

  async updateEmergencyContact(id, contactData) {
    try {
      return await api.put(API_ENDPOINTS.UPDATE_EMERGENCY_CONTACT(id), contactData);
    } catch (error) {
      throw error;
    }
  }

  async deleteEmergencyContact(id) {
    try {
      return await api.delete(API_ENDPOINTS.DELETE_EMERGENCY_CONTACT(id));
    } catch (error) {
      throw error;
    }
  }

  async setPrimaryContact(id) {
    try {
      return await api.post(`/emergency/contacts/${id}/primary`);
    } catch (error) {
      throw error;
    }
  }

  async testEmergencyContacts() {
    try {
      return await api.post('/emergency/test');
    } catch (error) {
      throw error;
    }
  }
}

export default new EmergencyService();