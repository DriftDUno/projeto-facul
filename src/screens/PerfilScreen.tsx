import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, User as UserIcon, LogOut, Settings } from 'lucide-react-native';
import { useUser } from '../context/UserContext';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types';
import theme from '../theme/theme.json';

type PerfilScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Perfil'>;

type Props = {
  navigation: PerfilScreenNavigationProp;
};

export default function PerfilScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { nome, setNome } = useUser();

  const handleLogout = () => {
    setNome('');
    navigation.reset({
      index: 0,
      routes: [{ name: 'Login' }],
    });
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => navigation.goBack()}
        >
          <ArrowLeft color={theme.colors.foreground} size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Perfil</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.content}>
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            <UserIcon color={theme.colors.onPrimary} size={48} />
          </View>
          <Text style={styles.name}>{nome}</Text>
          <Text style={styles.subtitle}>Membro Premium</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Configurações da Conta</Text>
          
          <TouchableOpacity style={styles.listItem}>
            <View style={styles.listIconContainer}>
              <Settings color={theme.colors.primary} size={20} />
            </View>
            <Text style={styles.listText}>Preferências</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.listItemSelected} onPress={handleLogout}>
            <View style={[styles.listIconContainer, { backgroundColor: theme.colors.destructive + '20' }]}>
              <LogOut color={theme.colors.destructive} size={20} />
            </View>
            <Text style={[styles.listText, { color: theme.colors.destructive }]}>Sair da Conta</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
  },
  backButton: {
    padding: theme.spacing.xs,
  },
  headerTitle: {
    fontSize: theme.typography.button.fontSize,
    fontWeight: theme.typography.button.fontWeight as 'bold',
    color: theme.colors.foreground,
  },
  content: {
    flex: 1,
    padding: theme.spacing.xl,
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: theme.spacing['2xl'],
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 5,
  },
  name: {
    fontSize: theme.typography.h2.fontSize,
    fontWeight: theme.typography.h2.fontWeight as 'bold',
    color: theme.colors.foreground,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.mutedForeground,
  },
  section: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.lg,
    shadowColor: theme.colors.foreground,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 12,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: theme.typography.button.fontSize,
    fontWeight: theme.typography.button.fontWeight as 'bold',
    color: theme.colors.mutedForeground,
    marginBottom: theme.spacing.md,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  listItemSelected: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.md,
  },
  listIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.muted,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  listText: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.foreground,
    fontWeight: '500',
  },
});
