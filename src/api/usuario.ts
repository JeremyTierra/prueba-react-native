/**
 * Servicio de Usuarios
 * Maneja las operaciones de usuarios
 */

import apiClient from './client';
import type { CreateUsuarioData, UsuarioResponse } from '../types';

/**
 * Crear un nuevo usuario
 * POST /api/v1/usuarios
 */
export const createUsuario = async (data: CreateUsuarioData): Promise<UsuarioResponse> => {
  const response = await apiClient.post<UsuarioResponse>('/usuarios', data);
  return response.data;
};

/**
 * Obtener todos los usuarios (opcional)
 * GET /api/v1/usuarios
 */
export const getUsuarios = async (): Promise<UsuarioResponse> => {
  const response = await apiClient.get<UsuarioResponse>('/usuarios');
  return response.data;
};
