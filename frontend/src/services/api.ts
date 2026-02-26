import axios from 'axios';
import { AuthResponse, Incident, IncidentStats, User } from '../types';

const API_URL = '/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const register = async (name: string, email: string, password: string): Promise<AuthResponse> => {
  const response = await api.post('/auth/register', { name, email, password });
  return response.data;
};

export const login = async (email: string, password: string): Promise<AuthResponse> => {
  const response = await api.post('/auth/login', { email, password });
  return response.data;
};

export const getUsers = async (): Promise<User[]> => {
  const response = await api.get('/auth/users');
  return response.data;
};

// Incident API
export const createIncident = async (title: string, description: string): Promise<{ incident: Incident }> => {
  const response = await api.post('/incidents', { title, description });
  return response.data;
};

export const getMyIncidents = async (): Promise<Incident[]> => {
  const response = await api.get('/incidents/my');
  return response.data;
};

export const getAllIncidents = async (): Promise<Incident[]> => {
  const response = await api.get('/incidents');
  return response.data;
};

export const updateIncident = async (id: number, status?: string, assigned_to?: number | null): Promise<{ incident: Incident }> => {
  const response = await api.put(`/incidents/${id}`, { status, assigned_to });
  return response.data;
};

export const deleteIncident = async (id: number): Promise<void> => {
  await api.delete(`/incidents/${id}`);
};

export const getIncidentStats = async (): Promise<IncidentStats> => {
  const response = await api.get('/incidents/stats');
  return response.data;
};

export default api;
