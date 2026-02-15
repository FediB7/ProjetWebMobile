import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Theme } from '@/constants/theme';
import {
  useReclamations,
  RECLAMATION_TYPE_LABELS,
  ReclamationType,
  ReclamationStatus,
} from '@/contexts/reclamations-context';

const T = Theme;

const statusLabels: Record<ReclamationStatus, string> = {
  nouvelle: 'Nouvelle',
  en_cours: 'En cours',
  resolue: 'Résolue',
};
const typeColors: Record<ReclamationType, string> = {
  production: T.colors.primary,
  compte_bloque: T.colors.error,
  probleme_systeme: T.colors.warning,
};

export default function ReclamationsSystemeScreen() {
  const { reclamations } = useReclamations();
  const [filter, setFilter] = useState<ReclamationType | 'all'>('all');

  // Admin supervise : compte_bloque et probleme_systeme
  const systemReclamations = reclamations.filter(
    (r) => r.type === 'compte_bloque' || r.type === 'probleme_systeme'
  );

  const filtered =
    filter === 'all'
      ? systemReclamations
      : systemReclamations.filter((r) => r.type === filter);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.sectionTitle}>Réclamations système</Text>
      <Text style={styles.sectionSubtitle}>
        Comptes bloqués et problèmes système
      </Text>

      <View style={styles.filters}>
        <TouchableOpacity
          style={[styles.filterBtn, filter === 'all' && styles.filterBtnActive]}
          onPress={() => setFilter('all')}
          activeOpacity={0.85}>
          <Text style={[styles.filterText, filter === 'all' && styles.filterTextActive]}>
            Toutes
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.filterBtn, filter === 'compte_bloque' && styles.filterBtnActive]}
          onPress={() => setFilter('compte_bloque')}
          activeOpacity={0.85}>
          <Text style={[styles.filterText, filter === 'compte_bloque' && styles.filterTextActive]}>
            Comptes bloqués
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.filterBtn, filter === 'probleme_systeme' && styles.filterBtnActive]}
          onPress={() => setFilter('probleme_systeme')}
          activeOpacity={0.85}>
          <Text style={[styles.filterText, filter === 'probleme_systeme' && styles.filterTextActive]}>
            Problèmes système
          </Text>
        </TouchableOpacity>
      </View>

      {filtered.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>Aucune réclamation</Text>
        </View>
      ) : (
        filtered.map((r) => (
          <View key={r.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={[styles.typeBadge, { backgroundColor: typeColors[r.type] + '25' }]}>
                <Text style={[styles.typeText, { color: typeColors[r.type] }]}>
                  {RECLAMATION_TYPE_LABELS[r.type]}
                </Text>
              </View>
              <View style={styles.statusBadge}>
                <Text style={styles.statusText}>{statusLabels[r.status]}</Text>
              </View>
            </View>
            <Text style={styles.title}>{r.title}</Text>
            <Text style={styles.description}>{r.description}</Text>
            <View style={styles.meta}>
              {r.responsable && <Text style={styles.metaText}>Responsable: {r.responsable}</Text>}
              <Text style={styles.metaText}>• {r.date}</Text>
            </View>
            {(r.status === 'nouvelle' || r.status === 'en_cours') && (
              <TouchableOpacity style={styles.actionBtn} activeOpacity={0.85}>
                <Text style={styles.actionBtnText}>
                  {r.status === 'nouvelle' ? 'Prendre en charge' : 'Résoudre'}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: T.colors.background },
  content: { padding: T.spacing.xxl, paddingBottom: T.spacing.xxxl },
  sectionTitle: { ...T.typography.subtitle, color: T.colors.text, marginBottom: T.spacing.xs },
  sectionSubtitle: {
    ...T.typography.bodySmall,
    color: T.colors.textSecondary,
    marginBottom: T.spacing.xl,
  },
  filters: { flexDirection: 'row', gap: T.spacing.sm, marginBottom: T.spacing.xl, flexWrap: 'wrap' },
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
  empty: {
    backgroundColor: T.colors.surface,
    borderRadius: T.radius.lg,
    padding: T.spacing.xxxl,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: T.colors.border,
  },
  emptyText: { ...T.typography.bodySmall, color: T.colors.textMuted },
  card: {
    backgroundColor: T.colors.surface,
    borderRadius: T.radius.lg,
    padding: T.spacing.xxl,
    marginBottom: T.spacing.lg,
    borderWidth: 1,
    borderColor: T.colors.border,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: T.spacing.md,
  },
  typeBadge: {
    paddingHorizontal: T.spacing.lg,
    paddingVertical: T.spacing.sm,
    borderRadius: T.radius.sm,
  },
  typeText: { ...T.typography.caption, fontWeight: '600' },
  statusBadge: {
    backgroundColor: T.colors.surfaceElevated,
    paddingHorizontal: T.spacing.lg,
    paddingVertical: T.spacing.sm,
    borderRadius: T.radius.sm,
  },
  statusText: { ...T.typography.caption, color: T.colors.textSecondary, fontWeight: '500' },
  title: { ...T.typography.body, fontWeight: '600', color: T.colors.text, marginBottom: T.spacing.sm },
  description: {
    ...T.typography.bodySmall,
    color: T.colors.textSecondary,
    lineHeight: 22,
    marginBottom: T.spacing.md,
  },
  meta: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: T.spacing.sm, marginBottom: T.spacing.lg },
  metaText: { ...T.typography.caption, color: T.colors.textMuted },
  actionBtn: {
    backgroundColor: T.colors.primary,
    borderRadius: T.radius.sm,
    paddingVertical: T.spacing.md,
    paddingHorizontal: T.spacing.lg,
    alignSelf: 'flex-start',
  },
  actionBtnText: { color: '#fff', fontSize: 14, fontWeight: '600' },
});
