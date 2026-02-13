import api from './api';

const analyticsService = {
  getOverview: async () => {
    const response = await api.get('/analytics/overview');
    return response.data;
  },

  getLowStockItems: async () => {
    const response = await api.get('/analytics/low-stock');
    return response.data;
  },

  getMostIssuedItems: async (limit = 10) => {
    const response = await api.get('/analytics/most-issued', { params: { limit } });
    return response.data;
  },

  getPendingReturns: async () => {
    const response = await api.get('/analytics/pending-returns');
    return response.data;
  },

  getMonthlyStockData: async (months = 6) => {
    const response = await api.get('/analytics/monthly-stock', { params: { months } });
    return response.data;
  },

  getUserCategoryUsage: async () => {
    const response = await api.get('/analytics/user-category-usage');
    return response.data;
  },

  getReorderRecommendations: async () => {
    const response = await api.get('/analytics/reorder-recommendations');
    return response.data;
  },
};

export default analyticsService;
