/**
 * Pantalla de Creación de Usuario
 * Tercera pantalla del flujo de registro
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
import { createUsuario } from '../api';
import { COLORS, FONT_SIZES, SPACING } from '../config';

type Props = NativeStackScreenProps<RootStackParamList, 'UserCreate'>;

export const UserCreateScreen: React.FC<Props> = ({ navigation, route }) => {
  const { empresaId, rolId } = route.params;
  
  const [identificacion, setIdentificacion] = useState('');
  const [nombres, setNombres] = useState('');
  const [apellidos, setApellidos] = useState('');
  const [telefono, setTelefono] = useState('');
  const [email, setEmail] = useState('');
  const [direccion, setDireccion] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  
  const [errors, setErrors] = useState<{
    identificacion?: string;
    nombres?: string;
    apellidos?: string;
    telefono?: string;
    email?: string;
    direccion?: string;
    password?: string;
    confirmPassword?: string;
  }>({});
  
  const [touched, setTouched] = useState<{
    identificacion?: boolean;
    nombres?: boolean;
    apellidos?: boolean;
    telefono?: boolean;
    email?: boolean;
    direccion?: boolean;
    password?: boolean;
    confirmPassword?: boolean;
  }>({});

  const validate = () => {
    const newErrors: typeof errors = {};

    if (!identificacion.trim()) {
      newErrors.identificacion = 'La identificación es requerida';
    } else if (identificacion.trim().length < 5) {
      newErrors.identificacion = 'La identificación debe tener al menos 5 caracteres';
    }

    if (!nombres.trim()) {
      newErrors.nombres = 'El nombre es requerido';
    } else if (nombres.trim().length < 2) {
      newErrors.nombres = 'El nombre debe tener al menos 2 caracteres';
    }

    if (!apellidos.trim()) {
      newErrors.apellidos = 'El apellido es requerido';
    } else if (apellidos.trim().length < 2) {
      newErrors.apellidos = 'El apellido debe tener al menos 2 caracteres';
    }

    if (!telefono.trim()) {
      newErrors.telefono = 'El teléfono es requerido';
    } else if (!/^\d{9,15}$/.test(telefono)) {
      newErrors.telefono = 'El teléfono debe tener entre 9 y 15 dígitos';
    }

    if (!email.trim()) {
      newErrors.email = 'El correo es requerido';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'El correo no es válido';
    }

    if (!direccion.trim()) {
      newErrors.direccion = 'La dirección es requerida';
    }

    if (!password) {
      newErrors.password = 'La contraseña es requerida';
    } else if (password.length < 6) {
      newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = 'Confirma tu contraseña';
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Las contraseñas no coinciden';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    setTouched({
      identificacion: true,
      nombres: true,
      apellidos: true,
      telefono: true,
      email: true,
      direccion: true,
      password: true,
      confirmPassword: true,
    });

    if (!validate()) {
      return;
    }

    setLoading(true);
    try {
      await createUsuario({
        identificacion: identificacion.trim(),
        nombres: nombres.trim(),
        apellidos: apellidos.trim(),
        telefono: telefono.trim(),
        email: email.trim().toLowerCase(),
        direccion: direccion.trim(),
        password,
        role: rolId,
        empresa: empresaId,
      });

      // Preguntar al usuario qué quiere hacer
      Alert.alert(
        '¡Usuario creado exitosamente!',
        '¿Qué deseas hacer ahora?',
        [
          {
            text: 'Continuar con cuenta actual',
            onPress: () => {
              navigation.reset({
                index: 0,
                routes: [{ name: 'Home' }],
              });
            },
          },
          {
            text: 'Iniciar sesión con nueva cuenta',
            onPress: () => {
              navigation.reset({
                index: 0,
                routes: [{ name: 'Login' }],
              });
            },
            style: 'default',
          },
        ],
        { cancelable: false }
      );
    } catch (error: any) {
      let message = 'Error al crear el usuario';
      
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
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Crear Usuario</Text>
          <Text style={styles.subtitle}>
            Completa tus datos para finalizar el registro
          </Text>
        </View>

        <View style={styles.form}>
          <FormInput
            label="Identificación"
            value={identificacion}
            onChangeText={setIdentificacion}
            onBlur={() => setTouched({ ...touched, identificacion: true })}
            error={errors.identificacion}
            touched={touched.identificacion}
            placeholder="Ej: 1234567890"
            keyboardType="default"
          />

          <FormInput
            label="Nombres"
            value={nombres}
            onChangeText={setNombres}
            onBlur={() => setTouched({ ...touched, nombres: true })}
            error={errors.nombres}
            touched={touched.nombres}
            placeholder="Ej: Juan Carlos"
            autoCapitalize="words"
          />

          <FormInput
            label="Apellidos"
            value={apellidos}
            onChangeText={setApellidos}
            onBlur={() => setTouched({ ...touched, apellidos: true })}
            error={errors.apellidos}
            touched={touched.apellidos}
            placeholder="Ej: Pérez González"
            autoCapitalize="words"
          />

          <FormInput
            label="Teléfono"
            value={telefono}
            onChangeText={setTelefono}
            onBlur={() => setTouched({ ...touched, telefono: true })}
            error={errors.telefono}
            touched={touched.telefono}
            placeholder="987654321"
            keyboardType="phone-pad"
            maxLength={15}
          />

          <FormInput
            label="Correo Electrónico"
            value={email}
            onChangeText={setEmail}
            onBlur={() => setTouched({ ...touched, email: true })}
            error={errors.email}
            touched={touched.email}
            placeholder="correo@ejemplo.com"
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <FormInput
            label="Dirección"
            value={direccion}
            onChangeText={setDireccion}
            onBlur={() => setTouched({ ...touched, direccion: true })}
            error={errors.direccion}
            touched={touched.direccion}
            placeholder="Ej: Av. Principal 123"
            autoCapitalize="words"
          />

          <FormInput
            label="Contraseña"
            value={password}
            onChangeText={setPassword}
            onBlur={() => setTouched({ ...touched, password: true })}
            error={errors.password}
            touched={touched.password}
            placeholder="Mínimo 6 caracteres"
            secureTextEntry={true}
            autoCapitalize="none"
          />

          <FormInput
            label="Confirmar Contraseña"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            onBlur={() => setTouched({ ...touched, confirmPassword: true })}
            error={errors.confirmPassword}
            touched={touched.confirmPassword}
            placeholder="Repite tu contraseña"
            secureTextEntry={true}
            autoCapitalize="none"
          />

          <PrimaryButton
            title="Crear Usuario"
            onPress={handleSubmit}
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
