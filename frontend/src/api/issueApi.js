import api, { API_BASE_URL } from './config';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const issueApi = {
  // Create a new issue
  createIssue: async (issueData) => {
    const formData = new FormData();
    formData.append('title', issueData.title);
    formData.append('description', issueData.description);
    formData.append('category', issueData.category);
    
    if (issueData.location) {
      formData.append('location', issueData.location);
    }
    if (issueData.priority) {
      formData.append('priority', issueData.priority);
    }
    if (issueData.image) {
      const filename = issueData.image.split('/').pop();
      const match = /\.(\w+)$/.exec(filename);
      const type = match ? `image/${match[1]}` : 'image/jpeg';
      formData.append('image', {
        uri: issueData.image,
        name: filename,
        type,
      });
    }

    const token = await AsyncStorage.getItem('token');
    const response = await fetch(`${API_BASE_URL}/issues`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'multipart/form-data',
      },
      body: formData,
    });

    const data = await response.json();
    if (!response.ok) {
      throw { message: data.message || 'Failed to create issue' };
    }
    return data;
  },

  // Get all issues with optional filters
  getIssues: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    const response = await api.get(`/issues?${queryString}`);
    return response.data;
  },

  // Get single issue
  getIssue: async (id) => {
    const response = await api.get(`/issues/${id}`);
    return response.data;
  },

  // Update issue
  updateIssue: async (id, issueData) => {
    const formData = new FormData();
    
    if (issueData.title) formData.append('title', issueData.title);
    if (issueData.description) formData.append('description', issueData.description);
    if (issueData.category) formData.append('category', issueData.category);
    if (issueData.location) formData.append('location', issueData.location);
    if (issueData.priority) formData.append('priority', issueData.priority);
    
    if (issueData.image) {
      const filename = issueData.image.split('/').pop();
      const match = /\.(\w+)$/.exec(filename);
      const type = match ? `image/${match[1]}` : 'image/jpeg';
      formData.append('image', {
        uri: issueData.image,
        name: filename,
        type,
      });
    }

    const token = await AsyncStorage.getItem('token');
    const response = await fetch(`${API_BASE_URL}/issues/${id}`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'multipart/form-data',
      },
      body: formData,
    });

    const data = await response.json();
    if (!response.ok) {
      throw { message: data.message || 'Failed to update issue' };
    }
    return data;
  },

  // Delete issue
  deleteIssue: async (id) => {
    const response = await api.delete(`/issues/${id}`);
    return response.data;
  },

  // Update issue status (Admin)
  updateStatus: async (id, status) => {
    const response = await api.put(`/issues/${id}/status`, { status });
    return response.data;
  },

  // Add remark to issue (Admin)
  addRemark: async (id, text) => {
    const response = await api.post(`/issues/${id}/remarks`, { text });
    return response.data;
  },

  // Get statistics (Admin)
  getStats: async () => {
    const response = await api.get('/issues/stats');
    return response.data;
  },
};

