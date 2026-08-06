import api from './api';

export const dashboardService = {
  getSummary: async () => {
    const response = await api.get('/dashboard');
    return response.data;
  },
  
  uploadMedia: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await api.post('/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  }
};

export default dashboardService;
