import api from './api';

export const visionService = {
  analyzeImage: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await api.post('/analyze/image', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  analyzeVideo: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await api.post('/analyze/video', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      timeout: 120000, // Extend timeout for video processing
    });
    return response.data;
  },

  getWebcamStreamUrl: () => {
    return '/api/live/webcam';
  },

  getRtspStreamUrl: (rtspUrl) => {
    return `/api/live/rtsp/stream?url=${encodeURIComponent(rtspUrl)}`;
  }
};

export default visionService;
