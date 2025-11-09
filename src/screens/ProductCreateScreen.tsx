/**
 * Pantalla de Creación de Producto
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
  Switch,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types';
import { FormInput, PrimaryButton } from '../components';
import { createProducto, getCategorias, getProveedores, getBodegas } from '../api';
import { COLORS, FONT_SIZES, SPACING } from '../config';
import { useAuth } from '../context/AuthContext';
import { Picker } from '@react-native-picker/picker';

type Props = NativeStackScreenProps<RootStackParamList, 'ProductCreate'>;

export const ProductCreateScreen: React.FC<Props> = ({ navigation }) => {
  const { usuario } = useAuth();
  const usuarioId = usuario?.iduser || '';
  const empresaId = usuario?.empresa?.idempresa || '';

  const [codigoprincipal, setCodigoprincipal] = useState('');
  const [codigoauxiliar, setCodigoauxiliar] = useState('');
  const [nombre, setNombre] = useState('');
  const [gravaiva, setGravaiva] = useState(true);
  const [gravaice, setGravaice] = useState(false);
  const [imagen, setImagen] = useState('');
  const [margen, setMargen] = useState('0');
  const [categoriaId, setCategoriaId] = useState('');
  const [proveedorId, setProveedorId] = useState('');
  const [bodegaId, setBodegaId] = useState('');
  
  const [categorias, setCategorias] = useState<any[]>([]);
  const [proveedores, setProveedores] = useState<any[]>([]);
  const [bodegas, setBodegas] = useState<any[]>([]);
  
  const [loading, setLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(true);
  
  const [errors, setErrors] = useState<{
    codigoprincipal?: string;
    codigoauxiliar?: string;
    nombre?: string;
    margen?: string;
    categoria?: string;
    proveedor?: string;
    bodega?: string;
  }>({});
  
  const [touched, setTouched] = useState<{
    codigoprincipal?: boolean;
    codigoauxiliar?: boolean;
    nombre?: boolean;
    margen?: boolean;
  }>({});

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [catResponse, provResponse, bodResponse] = await Promise.all([
        getCategorias(empresaId),
        getProveedores(empresaId),
        getBodegas(empresaId),
      ]);
      
      setCategorias(catResponse.data || []);
      setProveedores(provResponse.data || []);
      setBodegas(bodResponse.data || []);
    } catch (error: any) {
      Alert.alert('Error', 'No se pudieron cargar los datos necesarios');
    } finally {
      setLoadingData(false);
    }
  };

  const validate = () => {
    const newErrors: typeof errors = {};

    if (!codigoprincipal.trim()) {
      newErrors.codigoprincipal = 'El código principal es requerido';
    }

    if (!codigoauxiliar.trim()) {
      newErrors.codigoauxiliar = 'El código auxiliar es requerido';
    }

    if (!nombre.trim()) {
      newErrors.nombre = 'El nombre es requerido';
    } else if (nombre.trim().length < 3) {
      newErrors.nombre = 'El nombre debe tener al menos 3 caracteres';
    }

    const margenNum = parseFloat(margen);
    if (!margen.trim() || isNaN(margenNum)) {
      newErrors.margen = 'El margen es requerido';
    } else if (margenNum < 0) {
      newErrors.margen = 'El margen debe ser mayor o igual a 0';
    }

    if (!categoriaId) {
      newErrors.categoria = 'Selecciona una categoría';
    }

    if (!proveedorId) {
      newErrors.proveedor = 'Selecciona un proveedor';
    }

    if (!bodegaId) {
      newErrors.bodega = 'Selecciona una bodega';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    setTouched({
      codigoprincipal: true,
      codigoauxiliar: true,
      nombre: true,
      margen: true,
    });

    if (!validate()) {
      return;
    }

    setLoading(true);
    try {
      await createProducto({
        codigoprincipal: codigoprincipal.trim(),
        codigoauxiliar: codigoauxiliar.trim(),
        nombre: nombre.trim(),
        gravaiva,
        gravaice,
        categoria: categoriaId,
        usuario: usuarioId,
        imagen: imagen.trim() || '',
        margen: parseFloat(margen),
        bodega: [bodegaId],
        proveedor: [proveedorId],
      });

      Alert.alert('Éxito', 'Producto creado exitosamente');
      
      // Limpiar formulario
      setCodigoprincipal('');
      setCodigoauxiliar('');
      setNombre('');
      setGravaiva(true);
      setGravaice(false);
      setImagen('');
      setMargen('0');
      setCategoriaId('');
      setProveedorId('');
      setBodegaId('');
      setTouched({});
      setErrors({});
    } catch (error: any) {
      let message = 'Error al crear el producto';
      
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
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Cargando datos...</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Crear Producto</Text>
          <Text style={styles.subtitle}>
            Registra un nuevo producto para tu restaurante
          </Text>
        </View>

        <View style={styles.form}>
          <FormInput
            label="Código Principal"
            value={codigoprincipal}
            onChangeText={setCodigoprincipal}
            onBlur={() => setTouched({ ...touched, codigoprincipal: true })}
            error={errors.codigoprincipal}
            touched={touched.codigoprincipal}
            placeholder="PROD001"
            autoCapitalize="characters"
          />

          <FormInput
            label="Código Auxiliar"
            value={codigoauxiliar}
            onChangeText={setCodigoauxiliar}
            onBlur={() => setTouched({ ...touched, codigoauxiliar: true })}
            error={errors.codigoauxiliar}
            touched={touched.codigoauxiliar}
            placeholder="AUX001"
            autoCapitalize="characters"
          />

          <FormInput
            label="Nombre del Producto"
            value={nombre}
            onChangeText={setNombre}
            onBlur={() => setTouched({ ...touched, nombre: true })}
            error={errors.nombre}
            touched={touched.nombre}
            placeholder="Ej: Hamburguesa Clásica"
            autoCapitalize="words"
          />

          <FormInput
            label="Margen (%)"
            value={margen}
            onChangeText={setMargen}
            onBlur={() => setTouched({ ...touched, margen: true })}
            error={errors.margen}
            touched={touched.margen}
            placeholder="15"
            keyboardType="decimal-pad"
          />

          <FormInput
            label="URL de Imagen (opcional)"
            value={imagen}
            onChangeText={setImagen}
            placeholder="https://ejemplo.com/imagen.jpg"
            autoCapitalize="none"
          />

          <View style={styles.switchContainer}>
            <Text style={styles.switchLabel}>Grava IVA</Text>
            <Switch
              value={gravaiva}
              onValueChange={setGravaiva}
              trackColor={{ false: COLORS.textLight, true: COLORS.primary }}
              thumbColor={COLORS.white}
            />
          </View>

          <View style={styles.switchContainer}>
            <Text style={styles.switchLabel}>Grava ICE</Text>
            <Switch
              value={gravaice}
              onValueChange={setGravaice}
              trackColor={{ false: COLORS.textLight, true: COLORS.primary }}
              thumbColor={COLORS.white}
            />
          </View>

          <View style={styles.pickerContainer}>
            <Text style={styles.label}>Categoría</Text>
            <View style={styles.pickerWrapper}>
              <Picker
                selectedValue={categoriaId}
                onValueChange={(value) => setCategoriaId(value)}
                style={styles.picker}
              >
                <Picker.Item label="Selecciona una categoría" value="" />
                {categorias.map((cat) => (
                  <Picker.Item key={cat.idcategoria} label={cat.nombre} value={cat.idcategoria} />
                ))}
              </Picker>
            </View>
            {errors.categoria && <Text style={styles.errorText}>{errors.categoria}</Text>}
          </View>

          <View style={styles.pickerContainer}>
            <Text style={styles.label}>Proveedor</Text>
            <View style={styles.pickerWrapper}>
              <Picker
                selectedValue={proveedorId}
                onValueChange={(value) => setProveedorId(value)}
                style={styles.picker}
              >
                <Picker.Item label="Selecciona un proveedor" value="" />
                {proveedores.map((prov) => (
                  <Picker.Item key={prov.idproveedor} label={prov.razonsocial} value={prov.idproveedor} />
                ))}
              </Picker>
            </View>
            {errors.proveedor && <Text style={styles.errorText}>{errors.proveedor}</Text>}
          </View>

          <View style={styles.pickerContainer}>
            <Text style={styles.label}>Bodega</Text>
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
            title="Crear Producto"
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
  loadingText: {
    marginTop: SPACING.md,
    fontSize: FONT_SIZES.md,
    color: COLORS.text,
  },
  scrollView: {
    flex: 1,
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
    marginBottom: SPACING.xs,
  },
  subtitle: {
    fontSize: FONT_SIZES.md,
    color: COLORS.text,
  },
  form: {
    marginBottom: SPACING.lg,
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: SPACING.md,
    borderRadius: 8,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  switchLabel: {
    fontSize: FONT_SIZES.md,
    color: COLORS.text,
    fontWeight: '500',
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
    width: '100%',
  },
  errorText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.error,
    marginTop: SPACING.xs,
  },
  footer: {
    marginTop: SPACING.md,
  },
});
