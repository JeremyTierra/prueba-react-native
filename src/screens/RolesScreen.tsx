/**
 * Pantalla de Selección de Roles
 * Segunda pantalla del flujo de registro
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList, Rol } from '../types';
import { PrimaryButton } from '../components';
import { getRoles } from '../api';
import { COLORS, FONT_SIZES, SPACING } from '../config';

type Props = NativeStackScreenProps<RootStackParamList, 'Roles'>;

export const RolesScreen: React.FC<Props> = ({ navigation, route }) => {
  const { empresaId } = route.params;
  const [roles, setRoles] = useState<Rol[]>([]);
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRoles();
  }, []);

  const fetchRoles = async () => {
    try {
      const response = await getRoles();  
      setRoles(response.data);
    } catch (error: any) {
      let message = 'Error al cargar roles';
      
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

  const handleContinue = () => {
    if (!selectedRole) {
      Alert.alert('Atención', 'Por favor selecciona un rol');
      return;
    }

    navigation.navigate('UserCreate', {
      empresaId,
      rolId: selectedRole,
    });
  };

  const renderRoleItem = ({ item }: { item: Rol }) => {
    const isSelected = selectedRole === item.idroles;

    return (
      <TouchableOpacity
        style={[styles.roleItem, isSelected && styles.roleItemSelected]}
        onPress={() => setSelectedRole(item.idroles)}
      >
        <View style={styles.roleContent}>
          <Text style={[styles.roleName, isSelected && styles.roleNameSelected]}>
            {item.nombre}
          </Text>
        </View>
        <View style={[styles.radio, isSelected && styles.radioSelected]}>
          {isSelected && <View style={styles.radioDot} />}
        </View>
      </TouchableOpacity>
    );
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Cargando roles...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Selecciona un Rol</Text>
        <Text style={styles.subtitle}>
          Elige el rol que tendrá el usuario en la empresa
        </Text>
      </View>

      <FlatList
        data={roles}
        renderItem={renderRoleItem}
        keyExtractor={(item) => item.idroles}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

      <View style={styles.footer}>
        <PrimaryButton
          title="Continuar"
          onPress={handleContinue}
          disabled={selectedRole === null}
        />
      </View>
    </View>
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
    backgroundColor: COLORS.background,
  },
  loadingText: {
    marginTop: SPACING.md,
    fontSize: FONT_SIZES.md,
    color: COLORS.textLight,
  },
  header: {
    padding: SPACING.lg,
    paddingBottom: SPACING.md,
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
  listContent: {
    padding: SPACING.lg,
    paddingTop: 0,
  },
  roleItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SPACING.md,
    marginBottom: SPACING.md,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: COLORS.border,
  },
  roleItemSelected: {
    borderColor: COLORS.primary,
    backgroundColor: '#E7F1FF',
  },
  roleContent: {
    flex: 1,
    marginRight: SPACING.md,
  },
  roleName: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  roleNameSelected: {
    color: COLORS.primary,
  },
  roleDescription: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textLight,
  },
  roleDescriptionSelected: {
    color: COLORS.primary,
  },
  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: {
    borderColor: COLORS.primary,
  },
  radioDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: COLORS.primary,
  },
  footer: {
    padding: SPACING.lg,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
});
