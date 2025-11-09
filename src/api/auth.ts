/**
 * Servicio de Autenticación
 * Maneja login y autenticación de usuarios
 */

import apiClient from './client';
import type { LoginData, LoginResponse } from '../types';

/**
 * Iniciar sesión
 * POST /api/v1/auth
 */
export const login = async (credentials: LoginData): Promise<LoginResponse> => {
  const response = await apiClient.post<LoginResponse>('/auth', credentials);
  return response.data;
};
