/**
 * Pantalla de Creación de Empresa
 * Primera pantalla del flujo de registro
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
import { createEmpresa } from '../api';
import { COLORS, FONT_SIZES, SPACING } from '../config';

type Props = NativeStackScreenProps<RootStackParamList, 'CompanyCreate'>;

export const CompanyCreateScreen: React.FC<Props> = ({ navigation }) => {
  const [razonsocial, setRazonsocial] = useState('');
  const [ruc, setRuc] = useState('');
  const [contacto, setContacto] = useState('');
  const [telefono, setTelefono] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{
    razonsocial?: string;
    ruc?: string;
    contacto?: string;
    telefono?: string;
  }>({});
  const [touched, setTouched] = useState<{
    razonsocial?: boolean;
    ruc?: boolean;
    contacto?: boolean;
    telefono?: boolean;
  }>({});

  const validate = () => {
    const newErrors: typeof errors = {};

    if (!razonsocial.trim()) {
      newErrors.razonsocial = 'La razón social es requerida';
    } else if (razonsocial.trim().length < 3) {
      newErrors.razonsocial = 'La razón social debe tener al menos 3 caracteres';
    }

    if (!ruc.trim()) {
      newErrors.ruc = 'El RUC es requerido';
    } else if (!/^\d{11}$/.test(ruc)) {
      newErrors.ruc = 'El RUC debe tener 11 dígitos';
    }

    if (!contacto.trim()) {
      newErrors.contacto = 'El contacto es requerido';
    } else if (contacto.trim().length < 3) {
      newErrors.contacto = 'El contacto debe tener al menos 3 caracteres';
    }

    if (!telefono.trim()) {
      newErrors.telefono = 'El teléfono es requerido';
    } else if (!/^\d{7,15}$/.test(telefono.replace(/\s/g, ''))) {
      newErrors.telefono = 'El teléfono debe tener entre 7 y 15 dígitos';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    // Marcar todos los campos como tocados
    setTouched({ razonsocial: true, ruc: true, contacto: true, telefono: true });

    if (!validate()) {
      return;
    }

    setLoading(true);
    try {
      const response = await createEmpresa({
        razonsocial: razonsocial.trim(),
        ruc: ruc.trim(),
        contacto: contacto.trim(),
        telefono: telefono.trim(),
      });

      // Navegar a Roles sin mostrar alert
      navigation.navigate('Roles', { empresaId: response.data.idempresa });
    } catch (error: any) {
      let message = 'Error al crear la empresa';
      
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
          <Text style={styles.title}>Crear Empresa</Text>
          <Text style={styles.subtitle}>
            Ingresa los datos de tu empresa para comenzar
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
            placeholder="Ej: Restaurant Don José S.A.C."
            autoCapitalize="words"
          />

          <FormInput
            label="RUC"
            value={ruc}
            onChangeText={setRuc}
            onBlur={() => setTouched({ ...touched, ruc: true })}
            error={errors.ruc}
            touched={touched.ruc}
            placeholder="12345678901"
            keyboardType="numeric"
            maxLength={11}
          />

          <FormInput
            label="Contacto"
            value={contacto}
            onChangeText={setContacto}
            onBlur={() => setTouched({ ...touched, contacto: true })}
            error={errors.contacto}
            touched={touched.contacto}
            placeholder="Ej: Juan Pérez"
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

          <PrimaryButton
            title="Crear Empresa"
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
  textArea: {
    height: 80,
    paddingTop: SPACING.md,
  },
  submitButton: {
    marginTop: SPACING.lg,
  },
});
