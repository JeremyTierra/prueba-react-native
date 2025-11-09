/**
 * Servicio API para Bodegas
 */

import apiClient from './client';
import type { CreateBodegaData, BodegasResponse } from '../types';

export const createBodega = async (data: CreateBodegaData) => {
  const response = await apiClient.post('/bodegas', data);
  return response.data;
};

export const getBodegas = async (empresaId: string): Promise<BodegasResponse> => {
  const response = await apiClient.get(`/bodegas/todos/${empresaId}`);
  return response.data;
};
