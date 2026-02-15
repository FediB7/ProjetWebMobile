import { Tabs, useRouter } from 'expo-router';
import { Text, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useAuth } from '@/contexts/auth-context';
import { Theme } from '@/constants/theme';

const T = Theme;

function HeaderLogout() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const handleLogout = () => {
    logout();
    router.replace('/login');
  };
  return (
    <View style={styles.headerRight}>
      <Text style={styles.roleBadge}>
        {user?.role === 'admin' ? 'Admin' : 'Responsable'}
      </Text>
      <TouchableOpacity onPress={handleLogout} style={styles.logoutBtn} activeOpacity={0.8}>
        <Text style={styles.logoutBtnText}>Déconnexion</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function DashboardTabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarStyle: { backgroundColor: T.colors.surfaceElevated, borderTopColor: T.colors.border },
        tabBarActiveTintColor: '#60A5FA',
        tabBarInactiveTintColor: T.colors.textSecondary,
        headerStyle: { backgroundColor: T.colors.surfaceElevated },
        headerTintColor: T.colors.text,
        headerTitleStyle: { fontWeight: '600', fontSize: 18 },
        headerRight: () => <HeaderLogout />,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Tableau de bord',
          tabBarLabel: 'Accueil',
          tabBarIcon: ({ color }) => <Text style={[styles.icon, { color }]}>🏠</Text>,
        }}
      />
      <Tabs.Screen
        name="employees"
        options={{
          title: 'Employés',
          tabBarIcon: ({ color }) => <Text style={[styles.icon, { color }]}>👥</Text>,
        }}
      />
      <Tabs.Screen
        name="production-lines"
        options={{
          title: 'Lignes de production',
          tabBarLabel: 'Lignes',
          tabBarIcon: ({ color }) => <Text style={[styles.icon, { color }]}>🏭</Text>,
        }}
      />
      <Tabs.Screen
        name="reclamations"
        options={{
          title: 'Réclamations',
          tabBarIcon: ({ color }) => <Text style={[styles.icon, { color }]}>⚠️</Text>,
        }}
      />
      <Tabs.Screen
        name="quality"
        options={{
          title: 'Qualité (OK/NOK)',
          tabBarLabel: 'Qualité',
          tabBarIcon: ({ color }) => <Text style={[styles.icon, { color }]}>📊</Text>,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profil',
          tabBarIcon: ({ color }) => <Text style={[styles.icon, { color }]}>👤</Text>,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  icon: {
    fontSize: 20,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginRight: 8,
  },
  roleBadge: {
    color: T.colors.textSecondary,
    fontSize: 12,
    backgroundColor: T.colors.border,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: T.radius.sm,
  },
  logoutBtn: {
    backgroundColor: T.colors.errorLight,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: T.radius.sm,
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.4)',
  },
  logoutBtnText: {
    color: '#F87171',
    fontSize: 14,
    fontWeight: '600',
  },
});
