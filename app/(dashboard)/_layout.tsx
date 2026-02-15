import { useEffect } from 'react';
import { Stack, useRouter } from 'expo-router';
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';
import { useAuth } from '@/contexts/auth-context';
import { EmployeesProvider } from '@/contexts/employees-context';
import { ResponsablesProvider } from '@/contexts/responsables-context';
import { ReclamationsProvider } from '@/contexts/reclamations-context';

function HeaderRight() {
  const { user, logout } = useAuth();
  return (
    <View style={styles.headerRight}>
      <Text style={styles.roleBadge}>
        {user?.role === 'admin' ? 'Admin' : 'Responsable'}
      </Text>
      <TouchableOpacity onPress={logout} style={styles.logoutBtn}>
        <Text style={styles.logoutText}>Déconnexion</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function DashboardLayout() {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) {
      router.replace('/login');
    }
  }, [user, isLoading]);

  if (isLoading || !user) {
    return null;
  }

  return (
    <ResponsablesProvider>
      <ReclamationsProvider>
        <EmployeesProvider>
          <Stack
            screenOptions={{
              headerStyle: { backgroundColor: '#1E293B' },
              headerTintColor: '#fff',
              headerTitleStyle: { fontWeight: '600', fontSize: 18 },
              headerRight: () => <HeaderRight />,
            }}>
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="(admin-tabs)" options={{ headerShown: false }} />
            <Stack.Screen
              name="employee-add"
              options={{ title: 'Ajouter un employé', presentation: 'modal' }}
            />
            <Stack.Screen
              name="employee-edit/[id]"
              options={{ title: 'Modifier l\'employé', presentation: 'modal' }}
            />
            <Stack.Screen
              name="responsable-add"
              options={{ title: 'Ajouter un responsable', presentation: 'modal' }}
            />
            <Stack.Screen
              name="responsable-edit/[id]"
              options={{ title: 'Modifier le responsable', presentation: 'modal' }}
            />
          </Stack>
        </EmployeesProvider>
      </ReclamationsProvider>
    </ResponsablesProvider>
  );
}

const styles = StyleSheet.create({
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  roleBadge: {
    color: '#94A3B8',
    fontSize: 12,
    backgroundColor: '#334155',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  logoutBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  logoutText: {
    color: '#60A5FA',
    fontSize: 14,
  },
});
