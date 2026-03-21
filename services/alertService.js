// services/alertService.js
import api from './api';
import { API_ENDPOINTS } from '../config/api';

class AlertService {
  async getAlerts(params = {}) {
    try {
      const queryParams = new URLSearchParams();
      
      if (params.page) queryParams.append('page', params.page);
      if (params.limit) queryParams.append('limit', params.limit);
      if (params.unreadOnly) queryParams.append('unreadOnly', params.unreadOnly);
      if (params.type) queryParams.append('type', params.type);
      
      const url = `${API_ENDPOINTS.GET_ALERTS}?${queryParams.toString()}`;
      return await api.get(url);
    } catch (error) {
      throw error;
    }
  }

  async getAlertById(id) {
    try {
      return await api.get(API_ENDPOINTS.GET_ALERT(id));
    } catch (error) {
      throw error;
    }
  }

  async markAsRead(id) {
    try {
      return await api.post(API_ENDPOINTS.MARK_ALERT_READ(id));
    } catch (error) {
      throw error;
    }
  }

  async markAllAsRead() {
    try {
      return await api.post('/alerts/read-all');
    } catch (error) {
      throw error;
    }
  }

  async getUnreadCount() {
    try {
      const response = await api.get('/alerts/unread-count');
      return response.count;
    } catch (error) {
      throw error;
    }
  }
}

export default new AlertService();