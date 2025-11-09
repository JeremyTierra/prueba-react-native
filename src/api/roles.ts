/**
 * Servicio de Roles
 * Maneja la consulta de roles del sistema
 */

import apiClient from './client';
import type { RolesResponse } from '../types';

/**
 * Obtener todos los roles disponibles
 * GET /api/v1/roles
 */
export const getRoles = async (): Promise<RolesResponse> => {
  const response = await apiClient.get<RolesResponse>('/roles');
  return response.data;
};
