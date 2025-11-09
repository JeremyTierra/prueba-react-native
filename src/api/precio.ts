/**
 * Servicio API para Precios
 */

import apiClient from './client';
import type { CreatePrecioData, PrecioResponse } from '../types';

export const createPrecio = async (data: CreatePrecioData): Promise<PrecioResponse> => {
  const response = await apiClient.post('/precios', data);
  return response.data;
};

export const getPrecios = async (empresaId: string) => {
  const response = await apiClient.get(`/precios/buscatodos/${empresaId}`);
  return response.data;
};
