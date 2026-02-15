import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Theme } from '@/constants/theme';

const T = Theme;

interface ProductionLine {
  id: string;
  name: string;
  status: 'running' | 'stopped' | 'maintenance';
  output: number;
  target: number;
  efficiency: number;
}

const MOCK_LINES: ProductionLine[] = [
  { id: '1', name: 'Ligne A - Assemblage PCB', status: 'running', output: 245, target: 300, efficiency: 82 },
  { id: '2', name: 'Ligne B - Test & Contrôle', status: 'running', output: 198, target: 250, efficiency: 79 },
  { id: '3', name: 'Ligne C - Emballage', status: 'maintenance', output: 0, target: 200, efficiency: 0 },
];

const statusLabels = { running: 'En production', stopped: 'Arrêtée', maintenance: 'Maintenance' };
const statusColors = { running: T.colors.success, stopped: T.colors.error, maintenance: T.colors.warning };

export default function ProductionLinesScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.sectionTitle}>Supervision des lignes</Text>
      <Text style={styles.sectionSubtitle}>
        État en temps réel des lignes de production
      </Text>

      {MOCK_LINES.map((line) => (
        <View key={line.id} style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.cardTitleWrap}>
              <View style={[styles.statusDot, { backgroundColor: statusColors[line.status] }]} />
              <Text style={styles.cardTitle}>{line.name}</Text>
            </View>
            <View style={[styles.statusBadge, { backgroundColor: statusColors[line.status] + '25' }]}>
              <Text style={[styles.statusText, { color: statusColors[line.status] }]}>
                {statusLabels[line.status]}
              </Text>
            </View>
          </View>

          <View style={styles.metrics}>
            <View style={styles.metric}>
              <Text style={styles.metricLabel}>Production (aujourd'hui)</Text>
              <Text style={styles.metricValue}>
                {line.output} <Text style={styles.metricTarget}>/ {line.target}</Text> unités
              </Text>
            </View>
            <View style={styles.metric}>
              <Text style={styles.metricLabel}>Efficacité</Text>
              <Text style={styles.metricValue}>{line.efficiency}%</Text>
            </View>
          </View>

          {line.status === 'running' && (
            <View style={styles.progressContainer}>
              <View style={styles.progressBg}>
                <View style={[styles.progressBar, { width: `${line.efficiency}%` }]} />
              </View>
            </View>
          )}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: T.colors.background },
  content: { padding: T.spacing.xxl, paddingBottom: T.spacing.xxxl },
  sectionTitle: {
    ...T.typography.subtitle,
    color: T.colors.text,
    marginBottom: T.spacing.xs,
  },
  sectionSubtitle: {
    ...T.typography.bodySmall,
    color: T.colors.textSecondary,
    marginBottom: T.spacing.xxl,
  },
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
    marginBottom: T.spacing.lg,
  },
  cardTitleWrap: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: T.spacing.sm },
  statusDot: { width: 8, height: 8, borderRadius: 4 },
  cardTitle: { ...T.typography.body, fontWeight: '600', color: T.colors.text },
  statusBadge: { paddingHorizontal: T.spacing.lg, paddingVertical: T.spacing.sm, borderRadius: T.radius.sm },
  statusText: { ...T.typography.caption, fontWeight: '600' },
  metrics: { flexDirection: 'row', gap: T.spacing.xxxl, marginBottom: T.spacing.md },
  metric: {},
  metricLabel: { ...T.typography.caption, color: T.colors.textSecondary, marginBottom: 4 },
  metricValue: { fontSize: 18, fontWeight: '700', color: T.colors.text },
  metricTarget: { fontWeight: '400', color: T.colors.textMuted },
  progressContainer: { marginTop: T.spacing.sm },
  progressBg: {
    height: 8,
    backgroundColor: T.colors.background,
    borderRadius: T.radius.sm,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: T.colors.success,
    borderRadius: T.radius.sm,
  },
});
