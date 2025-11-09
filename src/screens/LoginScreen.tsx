/**
 * Pantalla de Login
 * Permite al usuario autenticarse
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types';
import { FormInput, PrimaryButton } from '../components';
import { login as loginApi } from '../api';
import { useAuth } from '../context';
import { COLORS, FONT_SIZES, SPACING } from '../config';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export const LoginScreen: React.FC<Props> = ({ navigation }) => {
  const { login } = useAuth();
  
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  
  const [errors, setErrors] = useState<{
    correo?: string;
    password?: string;
  }>({});
  
  const [touched, setTouched] = useState<{
    correo?: boolean;
    password?: boolean;
  }>({});

  const validate = () => {
    const newErrors: typeof errors = {};

    if (!correo.trim()) {
      newErrors.correo = 'El correo es requerido';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
      newErrors.correo = 'El correo no es válido';
    }

    if (!password) {
      newErrors.password = 'La contraseña es requerida';
    } else if (password.length < 6) {
      newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    setTouched({ correo: true, password: true });

    if (!validate()) {
      return;
    }

    setLoading(true);
    try {
      const response = await loginApi({
        email: correo.trim().toLowerCase(),
        password,
      });

      // Guardar token y usuario en el contexto
      await login(response.data.token, response.data.user);

     // Preguntar al usuario qué desea hacer
     Alert.alert(
       '¡Bienvenido!',
       '¿Qué deseas hacer?',
       [
         {
           text: 'Ir al inicio',
           onPress: () => {
             navigation.reset({
               index: 0,
               routes: [{ name: 'Home' }],
             });
           },
         },
         {
           text: 'Crear nueva empresa',
           onPress: () => {
             navigation.reset({
               index: 0,
               routes: [{ name: 'CompanyCreate' }],
             });
           },
           style: 'default',
         },
       ],
       { cancelable: false }
       );

    } catch (error: any) {
      let message = 'Error al iniciar sesión';
      
      if (error.response?.data?.message) {
        // Si message es un array, unir los mensajes
        if (Array.isArray(error.response.data.message)) {
          message = error.response.data.message.join('\n');
        } else {
          message = error.response.data.message;
        }
      }
      
      Alert.alert('Error', message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Text style={styles.title}>Iniciar Sesión</Text>
          <Text style={styles.subtitle}>
            Ingresa tus credenciales para acceder
          </Text>
        </View>

        <View style={styles.form}>
          <FormInput
            label="Correo Electrónico"
            value={correo}
            onChangeText={setCorreo}
            onBlur={() => setTouched({ ...touched, correo: true })}
            error={errors.correo}
            touched={touched.correo}
            placeholder="ejemplo@correo.com"
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
          />

          <FormInput
            label="Contraseña"
            value={password}
            onChangeText={setPassword}
            onBlur={() => setTouched({ ...touched, password: true })}
            error={errors.password}
            touched={touched.password}
            placeholder="Tu contraseña"
            secureTextEntry={true}
            autoCapitalize="none"
          />

          <PrimaryButton
            title="Iniciar Sesión"
            onPress={handleLogin}
            loading={loading}
            style={styles.submitButton}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    flexGrow: 1,
    padding: SPACING.lg,
    justifyContent: 'center',
  },
  header: {
    marginBottom: SPACING.xl,
  },
  title: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  subtitle: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textLight,
  },
  form: {
    flex: 1,
  },
  submitButton: {
    marginTop: SPACING.lg,
  },
});
