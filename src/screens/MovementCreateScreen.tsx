/**
 * Pantalla de Creación de Movimiento (Entrada de Inventario)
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
import { createMovimiento, getProductos, getBodegas } from '../api';
import { COLORS, FONT_SIZES, SPACING } from '../config';
import { useAuth } from '../context/AuthContext';
import { Picker } from '@react-native-picker/picker';

type Props = NativeStackScreenProps<RootStackParamList, 'MovementCreate'>;

export const MovementCreateScreen: React.FC<Props> = ({ navigation }) => {
  const { usuario } = useAuth();
  const empresaId = usuario?.empresa?.idempresa || '';
  const usuarioId = usuario?.iduser || '';

  const [cantidad, setCantidad] = useState('');
  const [costoUnitario, setCostoUnitario] = useState('');
  const [productoId, setProductoId] = useState('');
  const [bodegaId, setBodegaId] = useState('');
  
  const [productos, setProductos] = useState<any[]>([]);
  const [bodegas, setBodegas] = useState<any[]>([]);
  
  const [loading, setLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(true);
  
  const [errors, setErrors] = useState<{
    cantidad?: string;
    costoUnitario?: string;
    producto?: string;
    bodega?: string;
  }>({});
  
  const [touched, setTouched] = useState<{
    cantidad?: boolean;
    costoUnitario?: boolean;
  }>({});

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [prodResponse, bodResponse] = await Promise.all([
        getProductos(empresaId),
        getBodegas(empresaId),
      ]);
      
      setProductos(prodResponse.data || []);
      setBodegas(bodResponse.data || []);
    } catch (error: any) {
      Alert.alert('Error', 'No se pudieron cargar los datos');
    } finally {
      setLoadingData(false);
    }
  };

  const validate = () => {
    const newErrors: typeof errors = {};

    if (!cantidad.trim()) {
      newErrors.cantidad = 'La cantidad es requerida';
    } else if (isNaN(parseInt(cantidad)) || parseInt(cantidad) <= 0) {
      newErrors.cantidad = 'La cantidad debe ser un número mayor a 0';
    }

    if (!costoUnitario.trim()) {
      newErrors.costoUnitario = 'El costo unitario es requerido';
    } else if (isNaN(parseFloat(costoUnitario)) || parseFloat(costoUnitario) < 0) {
      newErrors.costoUnitario = 'El costo debe ser un número mayor o igual a 0';
    }

    if (!productoId) {
      newErrors.producto = 'Selecciona un producto';
    }

    if (!bodegaId) {
      newErrors.bodega = 'Selecciona una bodega';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    setTouched({ cantidad: true, costoUnitario: true });

    if (!validate()) {
      return;
    }

    setLoading(true);
    try {
      await createMovimiento({
        type: 'ENTRADA',
        quantity: parseInt(cantidad),
        unitCost: parseFloat(costoUnitario),
        product: productoId,
        warehouse: bodegaId,
        empresa: empresaId,
        usuario: usuarioId,
      });

      Alert.alert('Éxito', 'Movimiento de entrada creado exitosamente');
      
      setCantidad('');
      setCostoUnitario('');
      setTouched({});
      setErrors({});
    } catch (error: any) {
      let message = 'Error al crear el movimiento';
      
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
        <Text style={styles.loadingText}>Cargando datos...</Text>
      </View>
    );
  }

  if (productos.length === 0 || bodegas.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>
          {productos.length === 0 
            ? 'No hay productos disponibles. Crea un producto primero.' 
            : 'No hay bodegas disponibles. Crea una bodega primero.'}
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
          <Text style={styles.title}>Entrada de Inventario</Text>
          <Text style={styles.subtitle}>
            Registra la entrada de productos a tu bodega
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
            label="Cantidad"
            value={cantidad}
            onChangeText={setCantidad}
            onBlur={() => setTouched({ ...touched, cantidad: true })}
            error={errors.cantidad}
            touched={touched.cantidad}
            placeholder="20"
            keyboardType="number-pad"
          />

          <FormInput
            label="Costo Unitario"
            value={costoUnitario}
            onChangeText={setCostoUnitario}
            onBlur={() => setTouched({ ...touched, costoUnitario: true })}
            error={errors.costoUnitario}
            touched={touched.costoUnitario}
            placeholder="5.50"
            keyboardType="decimal-pad"
          />

          <View style={styles.pickerContainer}>
            <Text style={styles.label}>Bodega de Destino</Text>
            <View style={styles.pickerWrapper}>
              <Picker
                selectedValue={bodegaId}
                onValueChange={(value) => setBodegaId(value)}
                style={styles.picker}
              >
                <Picker.Item label="Selecciona una bodega" value="" />
                {bodegas.map((bod) => (
                  <Picker.Item key={bod.idbodega} label={bod.nombre} value={bod.idbodega} />
                ))}
              </Picker>
            </View>
            {errors.bodega && <Text style={styles.errorText}>{errors.bodega}</Text>}
          </View>
        </View>

        <View style={styles.footer}>
          <PrimaryButton
            title="Registrar Entrada"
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
