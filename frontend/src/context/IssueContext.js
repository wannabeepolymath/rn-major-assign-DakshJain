import React, { createContext, useContext, useState, useCallback } from 'react';
import { issueApi } from '../api/issueApi';

const IssueContext = createContext(null);

export const useIssues = () => {
  const context = useContext(IssueContext);
  if (!context) {
    throw new Error('useIssues must be used within an IssueProvider');
  }
  return context;
};

export const IssueProvider = ({ children }) => {
  const [issues, setIssues] = useState([]);
  const [currentIssue, setCurrentIssue] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    total: 0,
  });
  const [filters, setFilters] = useState({
    status: '',
    category: '',
    priority: '',
  });
  const [stats, setStats] = useState(null);

  const fetchIssues = useCallback(async (params = {}) => {
    try {
      setLoading(true);
      setError(null);
      const queryParams = {
        ...filters,
        ...params,
        page: params.page || 1,
      };
      // Remove empty filters
      Object.keys(queryParams).forEach(
        (key) => !queryParams[key] && delete queryParams[key]
      );

      const response = await issueApi.getIssues(queryParams);
      
      if (response.success) {
        setIssues(response.data);
        setPagination({
          currentPage: response.currentPage,
          totalPages: response.totalPages,
          total: response.total,
        });
      }
      return response;
    } catch (err) {
      setError(err.message);
      return { success: false, message: err.message };
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const fetchIssue = async (id) => {
    try {
      setLoading(true);
      setError(null);
      const response = await issueApi.getIssue(id);
      
      if (response.success) {
        setCurrentIssue(response.data);
      }
      return response;
    } catch (err) {
      setError(err.message);
      return { success: false, message: err.message };
    } finally {
      setLoading(false);
    }
  };

  const createIssue = async (issueData) => {
    try {
      setLoading(true);
      setError(null);
      const response = await issueApi.createIssue(issueData);
      
      if (response.success) {
        setIssues((prev) => [response.data, ...prev]);
      }
      return response;
    } catch (err) {
      setError(err.message);
      return { success: false, message: err.message };
    } finally {
      setLoading(false);
    }
  };

  const updateIssue = async (id, issueData) => {
    try {
      setLoading(true);
      setError(null);
      const response = await issueApi.updateIssue(id, issueData);
      
      if (response.success) {
        setIssues((prev) =>
          prev.map((issue) => (issue._id === id ? response.data : issue))
        );
        if (currentIssue?._id === id) {
          setCurrentIssue(response.data);
        }
      }
      return response;
    } catch (err) {
      setError(err.message);
      return { success: false, message: err.message };
    } finally {
      setLoading(false);
    }
  };

  const deleteIssue = async (id) => {
    try {
      setLoading(true);
      setError(null);
      const response = await issueApi.deleteIssue(id);
      
      if (response.success) {
        setIssues((prev) => prev.filter((issue) => issue._id !== id));
      }
      return response;
    } catch (err) {
      setError(err.message);
      return { success: false, message: err.message };
    } finally {
      setLoading(false);
    }
  };

  const updateIssueStatus = async (id, status) => {
    try {
      setLoading(true);
      setError(null);
      const response = await issueApi.updateStatus(id, status);
      
      if (response.success) {
        setIssues((prev) =>
          prev.map((issue) => (issue._id === id ? response.data : issue))
        );
        if (currentIssue?._id === id) {
          setCurrentIssue(response.data);
        }
      }
      return response;
    } catch (err) {
      setError(err.message);
      return { success: false, message: err.message };
    } finally {
      setLoading(false);
    }
  };

  const addRemark = async (id, text) => {
    try {
      setLoading(true);
      setError(null);
      const response = await issueApi.addRemark(id, text);
      
      if (response.success) {
        setIssues((prev) =>
          prev.map((issue) => (issue._id === id ? response.data : issue))
        );
        if (currentIssue?._id === id) {
          setCurrentIssue(response.data);
        }
      }
      return response;
    } catch (err) {
      setError(err.message);
      return { success: false, message: err.message };
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await issueApi.getStats();
      
      if (response.success) {
        setStats(response.data);
      }
      return response;
    } catch (err) {
      setError(err.message);
      return { success: false, message: err.message };
    } finally {
      setLoading(false);
    }
  };

  const updateFilters = (newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  const clearFilters = () => {
    setFilters({ status: '', category: '', priority: '' });
  };

  const value = {
    issues,
    currentIssue,
    loading,
    error,
    pagination,
    filters,
    stats,
    fetchIssues,
    fetchIssue,
    createIssue,
    updateIssue,
    deleteIssue,
    updateIssueStatus,
    addRemark,
    fetchStats,
    updateFilters,
    clearFilters,
  };

  return (
    <IssueContext.Provider value={value}>{children}</IssueContext.Provider>
  );
};

