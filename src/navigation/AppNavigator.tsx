/**
 * Stack Navigator Principal
 * Configuración de navegación de la aplicación
 */

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types';
import {
  CompanyCreateScreen,
  RolesScreen,
  UserCreateScreen,
  LoginScreen,
  HomeScreen,
  CategoryCreateScreen,
  ProviderCreateScreen,
  WarehouseCreateScreen,
  ProductCreateScreen,
  MovementCreateScreen,
  PriceCreateScreen,
} from '../screens';
import { COLORS } from '../config';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        // @ts-ignore - Evitar error de id requerido por tipos de React Navigation
        initialRouteName="Login"
        screenOptions={{
          headerStyle: {
            backgroundColor: COLORS.primary,
          },
          headerTintColor: COLORS.white,
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{
            title: 'Iniciar Sesión',
            headerLeft: () => null,
          }}
        />

        <Stack.Screen
          name="CompanyCreate"
          component={CompanyCreateScreen}
          options={{ title: 'Nueva Empresa' }}
        />
        
        <Stack.Screen
          name="Roles"
          component={RolesScreen}
          options={{ title: 'Seleccionar Rol' }}
        />
        
        <Stack.Screen
          name="UserCreate"
          component={UserCreateScreen}
          options={{ title: 'Crear Usuario' }}
        />
        
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{
            title: 'Inicio',
            headerLeft: () => null,
          }}
        />
        
        <Stack.Screen
          name="CategoryCreate"
          component={CategoryCreateScreen}
          options={{ title: 'Crear Categoría' }}
        />
        
        <Stack.Screen
          name="ProviderCreate"
          component={ProviderCreateScreen}
          options={{ title: 'Crear Proveedor' }}
        />
        
        <Stack.Screen
          name="WarehouseCreate"
          component={WarehouseCreateScreen}
          options={{ title: 'Crear Bodega' }}
        />
        
        <Stack.Screen
          name="ProductCreate"
          component={ProductCreateScreen}
          options={{ title: 'Crear Producto' }}
        />
        
        <Stack.Screen
          name="MovementCreate"
          component={MovementCreateScreen}
          options={{ title: 'Entrada de Inventario' }}
        />
        
        <Stack.Screen
          name="PriceCreate"
          component={PriceCreateScreen}
          options={{ title: 'Actualizar Precio' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
