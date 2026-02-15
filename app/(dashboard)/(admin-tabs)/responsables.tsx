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
import { useResponsables, Responsable } from '@/contexts/responsables-context';

const T = Theme;

const statusLabels = { actif: 'Actif', bloque: 'Bloqué', inactif: 'Inactif' };
const statusColors = { actif: T.colors.success, bloque: T.colors.error, inactif: T.colors.textMuted };

export default function ResponsablesScreen() {
  const router = useRouter();
  const { responsables } = useResponsables();
  const [search, setSearch] = useState('');

  const filtered = responsables.filter(
    (r) =>
      !search ||
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.email.toLowerCase().includes(search.toLowerCase()) ||
      r.usine.toLowerCase().includes(search.toLowerCase())
  );

  const handleAdd = () => router.push('/responsable-add');
  const handleEdit = (item: Responsable) => router.push(`/responsable-edit/${item.id}`);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.sectionTitle}>Responsables d'usine</Text>
      <Text style={styles.sectionSubtitle}>
        Gérez tous les comptes des responsables
      </Text>

      <TextInput
        style={styles.search}
        placeholder="Rechercher..."
        placeholderTextColor={T.colors.textMuted}
        value={search}
        onChangeText={setSearch}
      />

      <TouchableOpacity style={styles.addBtn} onPress={handleAdd} activeOpacity={0.85}>
        <Text style={styles.addBtnText}>+ Ajouter un responsable</Text>
      </TouchableOpacity>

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
                <Text style={styles.rowUsine}>{item.usine}</Text>
                <View style={[styles.statusBadge, { backgroundColor: statusColors[item.status] + '25' }]}>
                  <Text style={[styles.statusText, { color: statusColors[item.status] }]}>
                    {statusLabels[item.status]}
                  </Text>
                </View>
              </View>
            </View>
            <TouchableOpacity style={styles.editBtn} onPress={() => handleEdit(item)} activeOpacity={0.8}>
              <Text style={styles.editBtnText}>Modifier</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: T.colors.background },
  content: { padding: T.spacing.xxl, paddingBottom: T.spacing.xxxl },
  sectionTitle: { ...T.typography.subtitle, color: T.colors.text, marginBottom: T.spacing.xs },
  sectionSubtitle: { ...T.typography.bodySmall, color: T.colors.textSecondary, marginBottom: T.spacing.xl },
  search: {
    backgroundColor: T.colors.surface,
    borderRadius: T.radius.md,
    padding: T.spacing.lg,
    color: T.colors.text,
    fontSize: 16,
    marginBottom: T.spacing.lg,
    borderWidth: 1,
    borderColor: T.colors.border,
  },
  addBtn: {
    backgroundColor: T.colors.primary,
    borderRadius: T.radius.md,
    padding: T.spacing.lg,
    alignItems: 'center',
    marginBottom: T.spacing.xl,
  },
  addBtnText: { color: '#fff', fontSize: 16, fontWeight: '600' },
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
  rowEmail: { ...T.typography.bodySmall, color: T.colors.textSecondary, marginBottom: 4 },
  rowUsine: { ...T.typography.caption, color: T.colors.textMuted, marginBottom: T.spacing.sm },
  statusBadge: { paddingHorizontal: T.spacing.sm, paddingVertical: 4, borderRadius: T.radius.sm, alignSelf: 'flex-start' },
  statusText: { ...T.typography.caption, fontWeight: '600' },
  editBtn: { padding: T.spacing.sm },
  editBtnText: { color: '#60A5FA', fontSize: 14, fontWeight: '600' },
});
