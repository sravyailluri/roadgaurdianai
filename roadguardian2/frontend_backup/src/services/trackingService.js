import api from './api';

export const trackingService = {
  analyzeImageTracking: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await api.post('/analyze/image', formData, {
      timeout: 60000,
    });
    return response.data;
  },

  analyzeVideoTracking: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await api.post('/analyze/video', formData, {
      timeout: 300000,
    });
    return response.data;
  }
};

export default trackingService;
