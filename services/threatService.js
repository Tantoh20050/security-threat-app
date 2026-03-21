// services/threatService.js
import api from './api';
import { API_ENDPOINTS } from '../config/api';

class ThreatService {
  async getThreats(params = {}) {
    try {
      const queryParams = new URLSearchParams();
      
      if (params.page) queryParams.append('page', params.page);
      if (params.limit) queryParams.append('limit', params.limit);
      if (params.severity) queryParams.append('severity', params.severity);
      if (params.type) queryParams.append('type', params.type);
      if (params.status) queryParams.append('status', params.status);
      if (params.lat && params.lng) {
        queryParams.append('lat', params.lat);
        queryParams.append('lng', params.lng);
        if (params.radius) queryParams.append('radius', params.radius);
      }
      
      const url = `${API_ENDPOINTS.GET_THREATS}?${queryParams.toString()}`;
      return await api.get(url);
    } catch (error) {
      throw error;
    }
  }

  async getThreatById(id) {
    try {
      return await api.get(API_ENDPOINTS.GET_THREAT(id));
    } catch (error) {
      throw error;
    }
  }

  async createThreat(threatData) {
    try {
      // threatData should include: title, description, type, severity, location
      return await api.post(API_ENDPOINTS.CREATE_THREAT, threatData);
    } catch (error) {
      throw error;
    }
  }

  async updateThreat(id, threatData) {
    try {
      return await api.put(API_ENDPOINTS.UPDATE_THREAT(id), threatData);
    } catch (error) {
      throw error;
    }
  }

  async deleteThreat(id) {
    try {
      return await api.delete(API_ENDPOINTS.DELETE_THREAT(id));
    } catch (error) {
      throw error;
    }
  }

  async verifyThreat(id) {
    try {
      return await api.post(API_ENDPOINTS.VERIFY_THREAT(id));
    } catch (error) {
      throw error;
    }
  }

  async getNearbyThreats(latitude, longitude, radius = 5000) {
    return this.getThreats({
      lat: latitude,
      lng: longitude,
      radius,
      limit: 50
    });
  }
}

export default new ThreatService();