/**
 * Pantalla de Creación de Precio
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ActivityIndicator,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types';
import { FormInput, PrimaryButton } from '../components';
import { createPrecio, getProductos } from '../api';
import { COLORS, FONT_SIZES, SPACING } from '../config';
import { useAuth } from '../context/AuthContext';
import { Picker } from '@react-native-picker/picker';

type Props = NativeStackScreenProps<RootStackParamList, 'PriceCreate'>;

export const PriceCreateScreen: React.FC<Props> = ({ navigation }) => {
  const { usuario } = useAuth();
  const empresaId = usuario?.empresa?.idempresa || '';
  const usuarioId = usuario?.iduser || '';

  const [valor, setValor] = useState('');
  const [productoId, setProductoId] = useState('');
  
  const [productos, setProductos] = useState<any[]>([]);
  
  const [loading, setLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(true);
  
  const [errors, setErrors] = useState<{
    valor?: string;
    producto?: string;
  }>({});
  
  const [touched, setTouched] = useState<{
    valor?: boolean;
  }>({});

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await getProductos(empresaId);
      setProductos(response.data || []);
    } catch (error: any) {
      Alert.alert('Error', 'No se pudieron cargar los productos');
    } finally {
      setLoadingData(false);
    }
  };

  const validate = () => {
    const newErrors: typeof errors = {};

    if (!valor.trim()) {
      newErrors.valor = 'El precio es requerido';
    } else if (isNaN(parseFloat(valor)) || parseFloat(valor) <= 0) {
      newErrors.valor = 'El precio debe ser un número mayor a 0';
    }

    if (!productoId) {
      newErrors.producto = 'Selecciona un producto';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    setTouched({ valor: true });

    if (!validate()) {
      return;
    }

    setLoading(true);
    try {
      await createPrecio({
        valor: parseFloat(valor),
        enuso: true,
        usuario: usuarioId,
        empresa: empresaId,
      });

      Alert.alert('Éxito', 'Precio creado exitosamente');
      
      setValor('');
      setProductoId('');
      setTouched({});
      setErrors({});
    } catch (error: any) {
      let message = 'Error al crear el precio';
      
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

  if (loadingData) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Cargando productos...</Text>
      </View>
    );
  }

  if (productos.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>
          No hay productos disponibles. Crea un producto primero.
        </Text>
        <PrimaryButton
          title="Volver"
          onPress={() => navigation.goBack()}
        />
      </View>
    );
  }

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
          <Text style={styles.title}>Crear Precio</Text>
          <Text style={styles.subtitle}>
            Registra un nuevo precio de producto
          </Text>
        </View>

        <View style={styles.form}>
          <View style={styles.pickerContainer}>
            <Text style={styles.label}>Producto</Text>
            <View style={styles.pickerWrapper}>
              <Picker
                selectedValue={productoId}
                onValueChange={(value) => setProductoId(value)}
                style={styles.picker}
              >
                <Picker.Item label="Selecciona un producto" value="" />
                {productos.map((prod) => (
                  <Picker.Item key={prod.idproducto} label={prod.nombre} value={prod.idproducto} />
                ))}
              </Picker>
            </View>
            {errors.producto && <Text style={styles.errorText}>{errors.producto}</Text>}
          </View>

          <FormInput
            label="Nuevo Precio"
            value={valor}
            onChangeText={setValor}
            onBlur={() => setTouched({ ...touched, valor: true })}
            error={errors.valor}
            touched={touched.valor}
            placeholder="7.50"
            keyboardType="decimal-pad"
          />
        </View>

        <View style={styles.footer}>
          <PrimaryButton
            title="Crear Precio"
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
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.lg,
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
  pickerContainer: {
    marginBottom: SPACING.md,
  },
  label: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  pickerWrapper: {
    backgroundColor: COLORS.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
  },
  picker: {
    height: 50,
  },
  errorText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.error,
    marginTop: SPACING.xs,
    textAlign: 'center',
  },
  loadingText: {
    marginTop: SPACING.md,
    fontSize: FONT_SIZES.md,
    color: COLORS.textLight,
  },
  footer: {
    marginTop: SPACING.lg,
  },
});
