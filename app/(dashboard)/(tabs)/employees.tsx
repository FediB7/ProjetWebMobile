import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Theme } from '@/constants/theme';
import { useEmployees, Employee } from '@/contexts/employees-context';

const T = Theme;

type EmployeeRole = 'ingenieur' | 'technicien';

export default function EmployeesScreen() {
  const router = useRouter();
  const { employees } = useEmployees();
  const [filter, setFilter] = useState<EmployeeRole | 'all'>('all');
  const [search, setSearch] = useState('');

  const filtered = employees.filter((e) => {
    const matchFilter = filter === 'all' || e.role === filter;
    const matchSearch =
      !search ||
      e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.email.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const handleAdd = () => router.push('/employee-add');
  const handleEdit = (item: Employee) => router.push(`/employee-edit/${item.id}`);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.toolbar}>
        <TextInput
          style={styles.search}
          placeholder="Rechercher un employé..."
          placeholderTextColor={T.colors.textMuted}
          value={search}
          onChangeText={setSearch}
        />
        <View style={styles.filters}>
          {(['all', 'ingenieur', 'technicien'] as const).map((f) => (
            <TouchableOpacity
              key={f}
              style={[styles.filterBtn, filter === f && styles.filterBtnActive]}
              onPress={() => setFilter(f)}
              activeOpacity={0.85}>
              <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>
                {f === 'all' ? 'Tous' : f === 'ingenieur' ? 'Ingénieurs' : 'Techniciens'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <TouchableOpacity style={styles.addBtn} onPress={handleAdd} activeOpacity={0.85}>
        <Text style={styles.addBtnText}>+ Ajouter un employé</Text>
      </TouchableOpacity>

      <View style={styles.list}>
        {filtered.map((item) => (
          <View key={item.id} style={styles.rowWrap}>
            <View style={styles.row}>
              <View style={styles.rowMain}>
                <View style={styles.rowAvatar}>
                  <Text style={styles.rowAvatarText}>{item.name.charAt(0)}</Text>
                </View>
                <View style={styles.rowContent}>
                  <Text style={styles.rowName}>{item.name}</Text>
                  <Text style={styles.rowEmail}>{item.email}</Text>
                  <View style={styles.rowMeta}>
                    <View style={[styles.badge, item.role === 'ingenieur' ? styles.badgeIng : styles.badgeTech]}>
                      <Text style={[styles.badgeText, item.role === 'ingenieur' ? styles.badgeTextIng : styles.badgeTextTech]}>
                        {item.role === 'ingenieur' ? 'Ingénieur' : 'Technicien'}
                      </Text>
                    </View>
                    {item.ligne && <Text style={styles.ligne}>• {item.ligne}</Text>}
                    <View style={[styles.statusBadge, item.status === 'actif' ? styles.statusActif : styles.statusInactif]}>
                      <Text style={[styles.statusText, item.status === 'inactif' && styles.statusTextInactif]}>
                        {item.status === 'actif' ? 'Actif' : 'Inactif'}
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
              <TouchableOpacity
                style={styles.editBtn}
                onPress={() => handleEdit(item)}
                activeOpacity={0.8}>
                <Text style={styles.editBtnText}>Modifier</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: T.colors.background },
  content: { padding: T.spacing.xxl, paddingBottom: T.spacing.xxxl },
  toolbar: { marginBottom: T.spacing.lg },
  search: {
    backgroundColor: T.colors.surface,
    borderRadius: T.radius.md,
    padding: T.spacing.lg,
    color: T.colors.text,
    fontSize: 16,
    marginBottom: T.spacing.md,
    borderWidth: 1,
    borderColor: T.colors.border,
  },
  filters: { flexDirection: 'row', gap: T.spacing.sm, flexWrap: 'wrap' },
  filterBtn: {
    paddingHorizontal: T.spacing.lg,
    paddingVertical: T.spacing.sm,
    borderRadius: T.radius.sm,
    backgroundColor: T.colors.surface,
    borderWidth: 1,
    borderColor: T.colors.border,
  },
  filterBtnActive: { backgroundColor: T.colors.primary, borderColor: T.colors.primary },
  filterText: { ...T.typography.bodySmall, color: T.colors.textSecondary },
  filterTextActive: { color: '#fff', fontWeight: '600' },
  addBtn: {
    backgroundColor: T.colors.primary,
    borderRadius: T.radius.md,
    padding: T.spacing.lg,
    alignItems: 'center',
    marginBottom: T.spacing.xl,
  },
  addBtnText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  list: {},
  rowWrap: { marginBottom: T.spacing.md },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: T.colors.surface,
    borderRadius: T.radius.md,
    padding: T.spacing.lg,
    borderWidth: 1,
    borderColor: T.colors.border,
  },
  rowMain: { flex: 1, flexDirection: 'row', alignItems: 'center' },
  rowAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: T.colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: T.spacing.lg,
  },
  rowAvatarText: { fontSize: 18, fontWeight: '700', color: T.colors.primary },
  rowContent: { flex: 1 },
  rowName: { ...T.typography.body, fontWeight: '600', color: T.colors.text, marginBottom: 2 },
  rowEmail: { ...T.typography.bodySmall, color: T.colors.textSecondary, marginBottom: T.spacing.sm },
  rowMeta: { flexDirection: 'row', alignItems: 'center', gap: T.spacing.sm, flexWrap: 'wrap' },
  badge: { paddingHorizontal: T.spacing.sm, paddingVertical: 4, borderRadius: T.radius.sm },
  badgeIng: { backgroundColor: T.colors.primaryLight },
  badgeTech: { backgroundColor: T.colors.successLight },
  badgeText: { ...T.typography.caption, fontWeight: '600' },
  badgeTextIng: { color: '#60A5FA' },
  badgeTextTech: { color: T.colors.success },
  ligne: { ...T.typography.caption, color: T.colors.textSecondary },
  statusBadge: { paddingHorizontal: T.spacing.sm, paddingVertical: 4, borderRadius: T.radius.sm },
  statusActif: { backgroundColor: T.colors.successLight },
  statusInactif: { backgroundColor: T.colors.errorLight },
  statusText: { ...T.typography.caption, color: T.colors.success, fontWeight: '600' },
  statusTextInactif: { color: T.colors.error },
  editBtn: { padding: T.spacing.sm },
  editBtnText: { color: '#60A5FA', fontSize: 14, fontWeight: '600' },
});
