/**
 * Pantalla de Creación de Proveedor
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
import { createProveedor } from '../api';
import { COLORS, FONT_SIZES, SPACING } from '../config';
import { useAuth } from '../context/AuthContext';

type Props = NativeStackScreenProps<RootStackParamList, 'ProviderCreate'>;

export const ProviderCreateScreen: React.FC<Props> = ({ navigation }) => {
  const { usuario } = useAuth();
  const empresaId = usuario?.empresa?.idempresa || '';
  const usuarioId = usuario?.iduser || '';

  const [razonsocial, setRazonsocial] = useState('');
  const [identification, setIdentification] = useState('');
  const [direccion, setDireccion] = useState('');
  const [email, setEmail] = useState('');
  const [telefono, setTelefono] = useState('');
  const [contacto, setContacto] = useState('');
  const [loading, setLoading] = useState(false);
  
  const [errors, setErrors] = useState<{
    razonsocial?: string;
    identification?: string;
    direccion?: string;
    email?: string;
    telefono?: string;
    contacto?: string;
  }>({});
  
  const [touched, setTouched] = useState<{
    razonsocial?: boolean;
    identification?: boolean;
    direccion?: boolean;
    email?: boolean;
    telefono?: boolean;
    contacto?: boolean;
  }>({});

  const validate = () => {
    const newErrors: typeof errors = {};

    if (!razonsocial.trim()) {
      newErrors.razonsocial = 'La razón social es requerida';
    } else if (razonsocial.trim().length < 3) {
      newErrors.razonsocial = 'La razón social debe tener al menos 3 caracteres';
    }

    if (!identification.trim()) {
      newErrors.identification = 'La identificación es requerida';
    }

    if (!direccion.trim()) {
      newErrors.direccion = 'La dirección es requerida';
    }

    if (!email.trim()) {
      newErrors.email = 'El email es requerido';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'El email no es válido';
    }

    if (!telefono.trim()) {
      newErrors.telefono = 'El teléfono es requerido';
    } else if (!/^\d{9,15}$/.test(telefono)) {
      newErrors.telefono = 'El teléfono debe tener entre 9 y 15 dígitos';
    }

    if (!contacto.trim()) {
      newErrors.contacto = 'El contacto es requerido';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    setTouched({
      razonsocial: true,
      identification: true,
      direccion: true,
      email: true,
      telefono: true,
      contacto: true,
    });

    if (!validate()) {
      return;
    }

    setLoading(true);
    try {
      await createProveedor({
        razonsocial: razonsocial.trim(),
        identification: identification.trim(),
        direccion: direccion.trim(),
        email: email.trim().toLowerCase(),
        telefono: telefono.trim(),
        contacto: contacto.trim(),
        empresa: empresaId,
        usuario: usuarioId,
        productos: [], // Array vacío por defecto
      });

      Alert.alert('Éxito', 'Proveedor creado exitosamente');
      
      // Limpiar formulario
      setRazonsocial('');
      setIdentification('');
      setDireccion('');
      setEmail('');
      setTelefono('');
      setContacto('');
      setTouched({});
      setErrors({});
    } catch (error: any) {
      let message = 'Error al crear el proveedor';
      
      if (error.response?.data?.message) {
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
          <Text style={styles.title}>Crear Proveedor</Text>
          <Text style={styles.subtitle}>
            Registra un proveedor para tus productos
          </Text>
        </View>

        <View style={styles.form}>
          <FormInput
            label="Razón Social"
            value={razonsocial}
            onChangeText={setRazonsocial}
            onBlur={() => setTouched({ ...touched, razonsocial: true })}
            error={errors.razonsocial}
            touched={touched.razonsocial}
            placeholder="Ej: Distribuidora XYZ S.A."
            autoCapitalize="words"
          />

          <FormInput
            label="Identificación (RUC/DNI)"
            value={identification}
            onChangeText={setIdentification}
            onBlur={() => setTouched({ ...touched, identification: true })}
            error={errors.identification}
            touched={touched.identification}
            placeholder="0993350508001"
            keyboardType="default"
          />

          <FormInput
            label="Dirección"
            value={direccion}
            onChangeText={setDireccion}
            onBlur={() => setTouched({ ...touched, direccion: true })}
            error={errors.direccion}
            touched={touched.direccion}
            placeholder="Av. Principal 123"
            autoCapitalize="words"
          />

          <FormInput
            label="Email"
            value={email}
            onChangeText={setEmail}
            onBlur={() => setTouched({ ...touched, email: true })}
            error={errors.email}
            touched={touched.email}
            placeholder="proveedor@ejemplo.com"
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <FormInput
            label="Teléfono"
            value={telefono}
            onChangeText={setTelefono}
            onBlur={() => setTouched({ ...touched, telefono: true })}
            error={errors.telefono}
            touched={touched.telefono}
            placeholder="0987654321"
            keyboardType="phone-pad"
            maxLength={15}
          />

          <FormInput
            label="Persona de Contacto"
            value={contacto}
            onChangeText={setContacto}
            onBlur={() => setTouched({ ...touched, contacto: true })}
            error={errors.contacto}
            touched={touched.contacto}
            placeholder="Nombre del contacto"
            autoCapitalize="words"
          />
        </View>

        <View style={styles.footer}>
          <PrimaryButton
            title="Crear Proveedor"
            onPress={handleSubmit}
            loading={loading}
            disabled={loading}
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
    marginBottom: SPACING.lg,
  },
  footer: {
    marginTop: SPACING.lg,
  },
});
