import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface Entity {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  address?: string;
  createdAt: string;
}

export interface CreateEntityData {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  address?: string;
}

export const fetchEntities = async (): Promise<Entity[]> => {
  const response = await api.get<Entity[]>('/entities');
  return response.data;
};

export const createEntity = async (data: CreateEntityData): Promise<Entity> => {
  const response = await api.post<Entity>('/entities', data);
  return response.data;
};

