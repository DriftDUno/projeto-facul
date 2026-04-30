import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ShoppingBag, ChevronRight, UserCircle } from 'lucide-react-native';
import { useUser } from '../context/UserContext';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types';
import theme from '../theme/theme.json';

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Home'>;

type Props = {
  navigation: HomeScreenNavigationProp;
};

export default function HomeScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { nome } = useUser();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Bem-vindo,</Text>
          <Text style={styles.name}>{nome}</Text>
        </View>
        <TouchableOpacity 
          style={styles.profileButtonIcon} 
          onPress={() => navigation.navigate('Perfil')}
        >
          <UserCircle color={theme.colors.primary} size={32} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <ShoppingBag color={theme.colors.accent} size={28} />
            <Text style={styles.cardTitle}>Destaques do Dia</Text>
          </View>
          <Text style={styles.cardDescription}>
            Descubra as melhores ofertas separadas especialmente para você.
          </Text>
          <TouchableOpacity style={styles.cardButton} activeOpacity={0.8}>
            <Text style={styles.cardButtonText}>Ver Ofertas</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity 
          style={styles.navigationCard} 
          activeOpacity={0.7}
          onPress={() => navigation.navigate('Perfil')}
        >
          <View style={styles.navCardContent}>
            <Text style={styles.navCardTitle}>Ver Perfil</Text>
            <Text style={styles.navCardSubtitle}>Gerencie seus dados</Text>
          </View>
          <View style={styles.navCardAction}>
            <ChevronRight color={theme.colors.primary} size={24} />
          </View>
        </TouchableOpacity>
      </ScrollView>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.xl,
    paddingVertical: theme.spacing.lg,
  },
  greeting: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.mutedForeground,
  },
  name: {
    fontSize: theme.typography.h2.fontSize,
    fontWeight: theme.typography.h2.fontWeight as 'bold',
    color: theme.colors.foreground,
  },
  profileButtonIcon: {
    padding: theme.spacing.xs,
  },
  scrollContent: {
    padding: theme.spacing.xl,
  },
  card: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.xl,
    shadowColor: theme.colors.foreground,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.04,
    shadowRadius: 16,
    elevation: 3,
    marginBottom: theme.spacing.lg,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  cardTitle: {
    fontSize: theme.typography.h2.fontSize,
    fontWeight: theme.typography.h2.fontWeight as 'bold',
    color: theme.colors.foreground,
    marginLeft: theme.spacing.sm,
  },
  cardDescription: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.mutedForeground,
    marginBottom: theme.spacing.lg,
    lineHeight: 22,
  },
  cardButton: {
    backgroundColor: theme.colors.accent,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
  },
  cardButtonText: {
    color: theme.colors.onAccent,
    fontWeight: theme.typography.button.fontWeight as 'bold',
    fontSize: theme.typography.button.fontSize,
  },
  navigationCard: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  navCardContent: {
    flex: 1,
  },
  navCardTitle: {
    fontSize: theme.typography.button.fontSize,
    fontWeight: theme.typography.button.fontWeight as 'bold',
    color: theme.colors.foreground,
    marginBottom: 4,
  },
  navCardSubtitle: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.mutedForeground,
  },
  navCardAction: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.muted,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
