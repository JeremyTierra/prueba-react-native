/**
 * App Principal
 * Punto de entrada de la aplicación con providers y navegación
 */

/**
 * App Principal
 * Punto de entrada de la aplicación con providers y navegación
 */

import React from 'react';
import { AuthProvider } from './src/context';
import { AppNavigator } from './src/navigation';

export default function App(): React.JSX.Element {
  return (
    <AuthProvider>
      <AppNavigator />
    </AuthProvider>
  );
}
