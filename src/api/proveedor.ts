/**
 * Servicio API para Proveedores
 */

import apiClient from './client';
import type { CreateProveedorData, ProveedoresResponse } from '../types';

export const createProveedor = async (data: CreateProveedorData) => {
  const response = await apiClient.post('/proveedores', data);
  return response.data;
};

export const getProveedores = async (empresaId: string): Promise<ProveedoresResponse> => {
  const response = await apiClient.get(`/proveedores/todos/${empresaId}`);
  return response.data;
};
