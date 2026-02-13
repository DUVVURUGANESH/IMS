import api from './api';

const stockService = {
  getAllStockReceived: async (params = {}) => {
    const response = await api.get('/stock-received', { params });
    return response.data;
  },

  addStockReceived: async (stockData) => {
    const response = await api.post('/stock-received', stockData);
    return response.data;
  },

  getAllIssues: async (params = {}) => {
    const response = await api.get('/issues', { params });
    return response.data;
  },

  issueItem: async (issueData) => {
    const response = await api.post('/issues', issueData);
    return response.data;
  },

  returnItem: async (issueId, returnData) => {
    const response = await api.put(`/issues/${issueId}/return`, returnData);
    return response.data;
  },

  getUserHistory: async (idNumber) => {
    const response = await api.get(`/issues/user/${idNumber}`);
    return response.data;
  },
};

export default stockService;
