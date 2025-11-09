/**
 * Servicio API para Categorías
 */

import apiClient from './client';
import type { CreateCategoriaData, CategoriasResponse } from '../types';

export const createCategoria = async (data: CreateCategoriaData) => {
  const response = await apiClient.post('/categorias', data);
  return response.data;
};

export const getCategorias = async (empresaId: string): Promise<CategoriasResponse> => {
  const response = await apiClient.get(`/categorias/busca/${empresaId}`);
  return response.data;
};
