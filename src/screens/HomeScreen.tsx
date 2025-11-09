/**
 * Pantalla de Inicio (Home)
 * Pantalla principal después de autenticarse
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  Platform,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types';
import { PrimaryButton } from '../components';
import { useAuth } from '../context';
import { COLORS, FONT_SIZES, SPACING } from '../config';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const { usuario, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigation.reset({
      index: 0,
      routes: [{ name: 'Login' }],
    });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header con saludo personalizado */}
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <Ionicons name="person-circle" size={48} color={COLORS.primary} />
          <View style={styles.headerText}>
            <Text style={styles.greeting}>Hola, {usuario?.nombres}!</Text>
            <Text style={styles.subtitle}>
              {usuario?.empresa?.razonsocial || 'Tu Panel de Control'}
            </Text>
          </View>
        </View>
      </View>

      {/* Card de información del usuario - Compacta */}
      <View style={styles.card}>
        <View style={styles.cardTitleRow}>
          <Ionicons name="person" size={20} color={COLORS.primary} />
          <Text style={styles.cardTitle}>Mi Perfil</Text>
        </View>
        
        <View style={styles.infoRow}>
          <Ionicons name="person-outline" size={16} color={COLORS.textLight} style={styles.infoIcon} />
          <Text style={styles.label}>Nombre:</Text>
          <Text style={styles.value}>
            {usuario?.nombres} {usuario?.apellidos}
          </Text>
        </View>

        <View style={styles.infoRow}>
          <Ionicons name="mail-outline" size={16} color={COLORS.textLight} style={styles.infoIcon} />
          <Text style={styles.label}>Email:</Text>
          <Text style={styles.value}>{usuario?.email}</Text>
        </View>

        {usuario?.role && (
          <View style={styles.infoRow}>
            <Ionicons name="shield-checkmark-outline" size={16} color={COLORS.textLight} style={styles.infoIcon} />
            <Text style={styles.label}>Rol:</Text>
            <Text style={[styles.value, styles.roleBadge]}>{usuario.role.nombre}</Text>
          </View>
        )}
      </View>

      {/* Card de información de la empresa */}
      {usuario?.empresa && (
        <View style={styles.card}>
          <View style={styles.cardTitleRow}>
            <Ionicons name="business" size={20} color={COLORS.primary} />
            <Text style={styles.cardTitle}>Mi Empresa</Text>
          </View>
          
          <View style={styles.infoRow}>
            <Ionicons name="briefcase-outline" size={16} color={COLORS.textLight} style={styles.infoIcon} />
            <Text style={styles.label}>Razón Social:</Text>
            <Text style={styles.value}>{usuario.empresa.razonsocial}</Text>
          </View>

          <View style={styles.infoRow}>
            <Ionicons name="document-text-outline" size={16} color={COLORS.textLight} style={styles.infoIcon} />
            <Text style={styles.label}>RUC:</Text>
            <Text style={styles.value}>{usuario.empresa.ruc}</Text>
          </View>

          {usuario.empresa.contacto && (
            <View style={styles.infoRow}>
              <Ionicons name="person-circle-outline" size={16} color={COLORS.textLight} style={styles.infoIcon} />
              <Text style={styles.label}>Contacto:</Text>
              <Text style={styles.value}>{usuario.empresa.contacto}</Text>
            </View>
          )}

          {usuario.empresa.telefono && (
            <View style={styles.infoRow}>
              <Ionicons name="call-outline" size={16} color={COLORS.textLight} style={styles.infoIcon} />
              <Text style={styles.label}>Teléfono:</Text>
              <Text style={styles.value}>{usuario.empresa.telefono}</Text>
            </View>
          )}
        </View>
      )}

      {/* Card de Punto de Venta - Mejorada */}
      <View style={styles.card}>
        <View style={styles.cardTitleRow}>
          <Ionicons name="storefront" size={20} color={COLORS.primary} />
          <Text style={styles.cardTitle}>Punto de Venta</Text>
        </View>
        <Text style={styles.posSubtitle}>Gestiona tu restaurante</Text>
        
        <View style={styles.buttonGroup}>
          {/* Sección 1: Configuración */}
          <View style={styles.section}>
            <View style={styles.sectionTitleRow}>
              <Ionicons name="settings" size={18} color={COLORS.text} />
              <Text style={styles.sectionLabel}>Configuración Inicial</Text>
            </View>
            <Text style={styles.sectionHelper}>Crea los elementos básicos primero</Text>
            
            <MenuButton
              icon="grid"
              title="Crear Categoría"
              onPress={() => navigation.navigate('CategoryCreate')}
            />
            
            <MenuButton
              icon="business"
              title="Crear Proveedor"
              onPress={() => navigation.navigate('ProviderCreate')}
            />
            
            <MenuButton
              icon="home"
              title="Crear Bodega"
              onPress={() => navigation.navigate('WarehouseCreate')}
            />
          </View>

          {/* Sección 2: Operaciones */}
          <View style={styles.section}>
            <View style={styles.sectionTitleRow}>
              <Ionicons name="bar-chart" size={18} color={COLORS.text} />
              <Text style={styles.sectionLabel}>Operaciones</Text>
            </View>
            <Text style={styles.sectionHelper}>Gestiona productos y movimientos</Text>
            
            <MenuButton
              icon="fast-food"
              title="Crear Producto"
              onPress={() => navigation.navigate('ProductCreate')}
            />
            
            <MenuButton
              icon="arrow-down-circle"
              title="Registrar Entrada"
              onPress={() => navigation.navigate('MovementCreate')}
            />
            
            <MenuButton
              icon="pricetag"
              title="Crear Precio"
              onPress={() => navigation.navigate('PriceCreate')}
            />
          </View>
        </View>
      </View>

      {/* Footer con logout */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={20} color={COLORS.white} />
          <Text style={styles.logoutText}>Cerrar Sesión</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

// Componente de botón de menú con icono
const MenuButton: React.FC<{ icon: any; title: string; onPress: () => void }> = ({
  icon,
  title,
  onPress,
}) => (
  <TouchableOpacity style={styles.menuButton} onPress={onPress}>
    <Ionicons name={icon} size={22} color={COLORS.primary} />
    <Text style={styles.menuButtonText}>{title}</Text>
    <Ionicons name="chevron-forward" size={20} color={COLORS.textLight} />
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xl * 2,
  },
  header: {
    marginBottom: SPACING.xl,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  headerText: {
    flex: 1,
  },
  greeting: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.xs / 2,
  },
  subtitle: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textLight,
    fontWeight: '500',
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  cardTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  cardTitle: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '700',
    color: COLORS.text,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.sm + 2,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  infoIcon: {
    marginRight: SPACING.xs,
  },
  label: {
    fontSize: FONT_SIZES.md,
    fontWeight: '500',
    color: COLORS.textLight,
    width: 70,
  },
  value: {
    flex: 1,
    fontSize: FONT_SIZES.md,
    color: COLORS.text,
    fontWeight: '400',
  },
  roleBadge: {
    color: COLORS.primary,
    fontWeight: '600',
  },
  posSubtitle: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textLight,
    marginBottom: SPACING.md,
  },
  buttonGroup: {
    gap: SPACING.sm,
  },
  section: {
    marginBottom: SPACING.md,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.xs,
    marginTop: SPACING.sm,
  },
  sectionLabel: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    color: COLORS.text,
  },
  sectionHelper: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textLight,
    marginBottom: SPACING.md,
    fontStyle: 'italic',
    marginLeft: SPACING.lg + SPACING.sm,
  },
  menuButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    borderWidth: 1,
    borderColor: '#E9ECEF',
  },
  menuButtonText: {
    flex: 1,
    fontSize: FONT_SIZES.md,
    fontWeight: '500',
    color: COLORS.text,
    marginLeft: SPACING.md,
  },
  footer: {
    marginTop: SPACING.md,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.danger,
    borderRadius: 12,
    padding: SPACING.md + 4,
    gap: SPACING.sm,
  },
  logoutText: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.white,
  },
});
