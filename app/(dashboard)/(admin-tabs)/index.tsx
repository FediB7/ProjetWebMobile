import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '@/contexts/auth-context';
import { Theme } from '@/constants/theme';

const T = Theme;

export default function AdminDashboardScreen() {
  const { user } = useAuth();
  const router = useRouter();

  const cards = [
    {
      icon: '👤',
      title: 'Responsables d\'usine',
      desc: 'Gérez tous les comptes des responsables',
      route: '/(dashboard)/(admin-tabs)/responsables',
    },
    {
      icon: '⚠️',
      title: 'Réclamations système',
      desc: 'Supervisez les comptes bloqués et problèmes système',
      route: '/(dashboard)/(admin-tabs)/reclamations-systeme',
    },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Bienvenue, {user?.name}</Text>
        <Text style={styles.subtitle}>
          Gestion des responsables d'usine et supervision des réclamations système.
        </Text>
      </View>

      <View style={styles.grid}>
        {cards.map((card) => (
          <TouchableOpacity
            key={card.title}
            style={styles.card}
            activeOpacity={0.85}
            onPress={() => router.push(card.route as any)}>
            <View style={styles.cardIconWrap}>
              <Text style={styles.cardIcon}>{card.icon}</Text>
            </View>
            <Text style={styles.cardTitle}>{card.title}</Text>
            <Text style={styles.cardDesc}>{card.desc}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: T.colors.background },
  content: { padding: T.spacing.xxl, paddingBottom: T.spacing.xxxl },
  header: { marginBottom: T.spacing.xxl },
  greeting: {
    ...T.typography.title,
    color: T.colors.text,
    marginBottom: T.spacing.sm,
  },
  subtitle: {
    ...T.typography.bodySmall,
    color: T.colors.textSecondary,
    lineHeight: 24,
  },
  grid: { gap: T.spacing.lg },
  card: {
    backgroundColor: T.colors.surface,
    borderRadius: T.radius.lg,
    padding: T.spacing.xxl,
    borderWidth: 1,
    borderColor: T.colors.border,
  },
  cardIconWrap: {
    width: 48,
    height: 48,
    borderRadius: T.radius.md,
    backgroundColor: T.colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: T.spacing.lg,
  },
  cardIcon: { fontSize: 24 },
  cardTitle: {
    ...T.typography.subtitle,
    color: T.colors.text,
    marginBottom: T.spacing.xs,
  },
  cardDesc: {
    ...T.typography.bodySmall,
    color: T.colors.textSecondary,
  },
});
