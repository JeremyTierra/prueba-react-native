/**
 * Servicio API para Productos
 */

import apiClient from './client';
import type { CreateProductoData, ProductoResponse, ProductosResponse } from '../types';

export const createProducto = async (data: CreateProductoData): Promise<ProductoResponse> => {
  const response = await apiClient.post('/producto', data);
  return response.data;
};

export const getProductos = async (empresaId: string): Promise<ProductosResponse> => {
  const response = await apiClient.get(`/producto/todos/${empresaId}`);
  return response.data;
};

export const getProductosPOS = async (empresaId: string): Promise<ProductosResponse> => {
  const response = await apiClient.get(`/producto/pos/${empresaId}`);
  return response.data;
};
