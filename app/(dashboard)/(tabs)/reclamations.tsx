import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Theme } from '@/constants/theme';
import { useReclamations, ReclamationStatus } from '@/contexts/reclamations-context';

const T = Theme;

const statusLabels: Record<ReclamationStatus, string> = {
  nouvelle: 'Nouvelle',
  en_cours: 'En cours',
  resolue: 'Résolue',
};
const priorityColors = { haute: T.colors.error, moyenne: T.colors.warning, basse: T.colors.success };

export default function ReclamationsScreen() {
  const { reclamations } = useReclamations();
  const [filter, setFilter] = useState<ReclamationStatus | 'all'>('all');

  // Responsable voit uniquement les réclamations production
  const productionReclamations = reclamations.filter((r) => r.type === 'production');

  const filtered =
    filter === 'all'
      ? productionReclamations
      : productionReclamations.filter((r) => r.status === filter);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.sectionTitle}>Réclamations</Text>
      <Text style={styles.sectionSubtitle}>
        Problèmes graves signalés par les ingénieurs
      </Text>

      <View style={styles.filters}>
        {(['all', 'nouvelle', 'en_cours', 'resolue'] as const).map((f) => (
          <TouchableOpacity
            key={f}
            style={[styles.filterBtn, filter === f && styles.filterBtnActive]}
            onPress={() => setFilter(f)}
            activeOpacity={0.85}>
            <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>
              {f === 'all' ? 'Toutes' : statusLabels[f]}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {filtered.map((r) => (
        <View key={r.id} style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={[styles.priorityBadge, { backgroundColor: priorityColors[r.priority] + '25' }]}>
              <Text style={[styles.priorityText, { color: priorityColors[r.priority] }]}>
                Priorité {r.priority}
              </Text>
            </View>
            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>{statusLabels[r.status]}</Text>
            </View>
          </View>
          <Text style={styles.title}>{r.title}</Text>
          <Text style={styles.description}>{r.description}</Text>
          <View style={styles.meta}>
            {r.engineer && <Text style={styles.metaText}>{r.engineer}</Text>}
            {r.ligne && <Text style={styles.metaText}>• {r.ligne}</Text>}
            <Text style={styles.metaText}>• {r.date}</Text>
          </View>
          {(r.status === 'nouvelle' || r.status === 'en_cours') && (
            <TouchableOpacity style={styles.actionBtn} activeOpacity={0.85}>
              <Text style={styles.actionBtnText}>
                {r.status === 'nouvelle' ? 'Prendre en charge' : 'Voir détails'}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      ))}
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
  priorityBadge: {
    paddingHorizontal: T.spacing.lg,
    paddingVertical: T.spacing.sm,
    borderRadius: T.radius.sm,
  },
  priorityText: { ...T.typography.caption, fontWeight: '600' },
  statusBadge: {
    backgroundColor: T.colors.surfaceElevated,
    paddingHorizontal: T.spacing.lg,
    paddingVertical: T.spacing.sm,
    borderRadius: T.radius.sm,
  },
  statusText: { ...T.typography.caption, color: T.colors.textSecondary, fontWeight: '500' },
  title: {
    ...T.typography.body,
    fontWeight: '600',
    color: T.colors.text,
    marginBottom: T.spacing.sm,
  },
  description: {
    ...T.typography.bodySmall,
    color: T.colors.textSecondary,
    lineHeight: 22,
    marginBottom: T.spacing.md,
  },
  meta: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: T.spacing.sm,
    marginBottom: T.spacing.lg,
  },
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
