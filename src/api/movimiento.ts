/**
 * Servicio API para Movimientos
 */

import apiClient from './client';
import type { CreateMovimientoData, MovimientoResponse } from '../types';

export const createMovimiento = async (data: CreateMovimientoData): Promise<MovimientoResponse> => {
  const response = await apiClient.post('/movimiento', data);
  return response.data;
};

export const getMovimientos = async (empresaId: string) => {
  const response = await apiClient.get(`/movimiento/todos/${empresaId}`);
  return response.data;
};
