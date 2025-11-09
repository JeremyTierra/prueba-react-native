/**
 * Pantalla de Creación de Bodega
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
import { createBodega } from '../api';
import { COLORS, FONT_SIZES, SPACING } from '../config';
import { useAuth } from '../context/AuthContext';

type Props = NativeStackScreenProps<RootStackParamList, 'WarehouseCreate'>;

export const WarehouseCreateScreen: React.FC<Props> = ({ navigation }) => {
  const { usuario } = useAuth();
  const empresaId = usuario?.empresa?.idempresa || '';
  const usuarioId = usuario?.iduser || '';

  const [nombre, setNombre] = useState('');
  const [locacion, setLocacion] = useState('');
  const [loading, setLoading] = useState(false);
  
  const [errors, setErrors] = useState<{
    nombre?: string;
    locacion?: string;
  }>({});
  
  const [touched, setTouched] = useState<{
    nombre?: boolean;
    locacion?: boolean;
  }>({});

  const validate = () => {
    const newErrors: typeof errors = {};

    if (!nombre.trim()) {
      newErrors.nombre = 'El nombre es requerido';
    } else if (nombre.trim().length < 3) {
      newErrors.nombre = 'El nombre debe tener al menos 3 caracteres';
    }

    if (!locacion.trim()) {
      newErrors.locacion = 'La locación es requerida';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    setTouched({ nombre: true, locacion: true });

    if (!validate()) {
      return;
    }

    setLoading(true);
    try {
      await createBodega({
        nombre: nombre.trim(),
        locacion: locacion.trim(),
        empresa: empresaId,
        usuario: usuarioId,
      });

      Alert.alert('Éxito', 'Bodega creada exitosamente');
      
      // Limpiar formulario
      setNombre('');
      setLocacion('');
      setTouched({});
      setErrors({});
    } catch (error: any) {
      let message = 'Error al crear la bodega';
      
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
          <Text style={styles.title}>Crear Bodega</Text>
          <Text style={styles.subtitle}>
            Registra una bodega para el inventario
          </Text>
        </View>

        <View style={styles.form}>
          <FormInput
            label="Nombre de la Bodega"
            value={nombre}
            onChangeText={setNombre}
            onBlur={() => setTouched({ ...touched, nombre: true })}
            error={errors.nombre}
            touched={touched.nombre}
            placeholder="Ej: Bodega Principal, Almacén 1"
            autoCapitalize="words"
          />

          <FormInput
            label="Locación"
            value={locacion}
            onChangeText={setLocacion}
            onBlur={() => setTouched({ ...touched, locacion: true })}
            error={errors.locacion}
            touched={touched.locacion}
            placeholder="Ej: Piso 1, Sección A"
            autoCapitalize="words"
          />
        </View>

        <View style={styles.footer}>
          <PrimaryButton
            title="Crear Bodega"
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
