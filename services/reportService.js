// services/reportService.js
import api from './api';
import { API_ENDPOINTS } from '../config/api';

class ReportService {
  async createReport(reportData) {
    try {
      return await api.post(API_ENDPOINTS.CREATE_REPORT, reportData);
    } catch (error) {
      throw error;
    }
  }

  async getReports(params = {}) {
    try {
      const queryParams = new URLSearchParams();
      
      if (params.page) queryParams.append('page', params.page);
      if (params.limit) queryParams.append('limit', params.limit);
      if (params.status) queryParams.append('status', params.status);
      if (params.type) queryParams.append('type', params.type);
      
      const url = `${API_ENDPOINTS.GET_REPORTS}?${queryParams.toString()}`;
      return await api.get(url);
    } catch (error) {
      throw error;
    }
  }

  async getReportById(id) {
    try {
      return await api.get(API_ENDPOINTS.GET_REPORT(id));
    } catch (error) {
      throw error;
    }
  }

  async uploadMedia(reportId, mediaData) {
    try {
      const formData = new FormData();
      
      if (mediaData.images) {
        mediaData.images.forEach((image, index) => {
          formData.append('images', {
            uri: image.uri,
            type: image.type || 'image/jpeg',
            name: image.name || `image_${index}.jpg`
          });
        });
      }
      
      if (mediaData.videos) {
        mediaData.videos.forEach((video, index) => {
          formData.append('videos', {
            uri: video.uri,
            type: video.type || 'video/mp4',
            name: video.name || `video_${index}.mp4`
          });
        });
      }
      
      return await api.post(`/reports/${reportId}/media`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
    } catch (error) {
      throw error;
    }
  }
}

export default new ReportService();