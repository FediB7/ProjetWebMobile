import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '@/contexts/auth-context';
import { Theme } from '@/constants/theme';

const T = Theme;

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.replace('/login');
  };

  const roleLabel = user?.role === 'admin' ? 'Super Admin' : "Responsable d'usine";

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.avatarSection}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {user?.name?.charAt(0)?.toUpperCase() ?? 'U'}
          </Text>
        </View>
        <Text style={styles.userName}>{user?.name}</Text>
        <View style={styles.roleBadge}>
          <Text style={styles.roleBadgeText}>{roleLabel}</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Informations du compte</Text>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Nom</Text>
          <Text style={styles.infoValue}>{user?.name}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Email</Text>
          <Text style={styles.infoValue}>{user?.email}</Text>
        </View>
        <View style={[styles.infoRow, styles.infoRowLast]}>
          <Text style={styles.infoLabel}>Rôle</Text>
          <Text style={styles.infoValue}>{roleLabel}</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Sécurité</Text>
        <TouchableOpacity style={styles.menuItem} activeOpacity={0.7}>
          <Text style={styles.menuItemText}>Changer le mot de passe</Text>
          <Text style={styles.menuArrow}>›</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.logoutButton}
        onPress={handleLogout}
        activeOpacity={0.85}>
        <Text style={styles.logoutIcon}>⎋</Text>
        <Text style={styles.logoutButtonText}>Se déconnecter</Text>
      </TouchableOpacity>

      <Text style={styles.version}>Smart Factory Platform v1.0</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: T.colors.background },
  content: { padding: T.spacing.xxl, paddingBottom: T.spacing.xxxl },
  avatarSection: { alignItems: 'center', marginBottom: T.spacing.xxxl },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: T.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: T.spacing.lg,
  },
  avatarText: { fontSize: 40, fontWeight: '700', color: '#fff' },
  userName: {
    ...T.typography.title,
    color: T.colors.text,
    marginBottom: T.spacing.sm,
  },
  roleBadge: {
    backgroundColor: T.colors.primaryLight,
    paddingHorizontal: T.spacing.lg,
    paddingVertical: T.spacing.sm,
    borderRadius: T.radius.full,
  },
  roleBadgeText: {
    ...T.typography.bodySmall,
    fontWeight: '600',
    color: '#60A5FA',
  },
  card: {
    backgroundColor: T.colors.surface,
    borderRadius: T.radius.lg,
    padding: T.spacing.xxl,
    marginBottom: T.spacing.xl,
    borderWidth: 1,
    borderColor: T.colors.border,
  },
  cardTitle: {
    ...T.typography.label,
    color: T.colors.textSecondary,
    marginBottom: T.spacing.lg,
    letterSpacing: 0.3,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: T.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: T.colors.borderLight,
  },
  infoRowLast: { borderBottomWidth: 0 },
  infoLabel: { ...T.typography.bodySmall, color: T.colors.textSecondary },
  infoValue: { ...T.typography.bodySmall, fontWeight: '600', color: T.colors.text },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: T.spacing.lg,
  },
  menuItemText: { ...T.typography.body, color: T.colors.text },
  menuArrow: { fontSize: 22, color: T.colors.textMuted, fontWeight: '300' },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: T.spacing.lg,
    backgroundColor: T.colors.errorLight,
    borderRadius: T.radius.md,
    paddingVertical: T.spacing.lg,
    marginTop: T.spacing.sm,
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.35)',
  },
  logoutIcon: { fontSize: 18, color: T.colors.error },
  logoutButtonText: {
    ...T.typography.body,
    fontWeight: '600',
    color: T.colors.error,
  },
  version: {
    textAlign: 'center',
    ...T.typography.caption,
    color: T.colors.textMuted,
    marginTop: T.spacing.xxxl,
  },
});
