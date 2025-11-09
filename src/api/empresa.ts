/**
 * Servicio de Empresas
 * Maneja las operaciones CRUD de empresas
 */

import apiClient from './client';
import type { CreateEmpresaData, EmpresaResponse } from '../types';

/**
 * Crear una nueva empresa
 * POST /api/v1/empresa
 */
export const createEmpresa = async (data: CreateEmpresaData): Promise<EmpresaResponse> => {
  const response = await apiClient.post<EmpresaResponse>('/empresa', data);
  return response.data;
};

/**
 * Obtener todas las empresas (opcional)
 * GET /api/v1/empresa
 */
export const getEmpresas = async (): Promise<EmpresaResponse> => {
  const response = await apiClient.get<EmpresaResponse>('/empresa');
  return response.data;
};
