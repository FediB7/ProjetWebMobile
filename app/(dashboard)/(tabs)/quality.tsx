import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Theme } from '@/constants/theme';

const T = Theme;

interface QualityData {
  ligne: string;
  ok: number;
  nok: number;
  total: number;
}

const MOCK_QUALITY: QualityData[] = [
  { ligne: 'Ligne A', ok: 220, nok: 25, total: 245 },
  { ligne: 'Ligne B', ok: 175, nok: 23, total: 198 },
  { ligne: 'Ligne C', ok: 0, nok: 0, total: 0 },
];

export default function QualityScreen() {
  const totalOk = MOCK_QUALITY.reduce((a, b) => a + b.ok, 0);
  const totalNok = MOCK_QUALITY.reduce((a, b) => a + b.nok, 0);
  const totalAll = MOCK_QUALITY.reduce((a, b) => a + b.total, 0);
  const rate = totalAll > 0 ? Math.round((totalOk / totalAll) * 100) : 0;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.sectionTitle}>Qualité des pièces</Text>
      <Text style={styles.sectionSubtitle}>
        Répartition OK / NOK par ligne de production
      </Text>

      <View style={styles.summaryCard}>
        <View style={styles.summaryRow}>
          <View style={styles.summaryItem}>
            <View style={[styles.summaryDot, styles.summaryDotOK]} />
            <Text style={styles.summaryLabel}>Pièces OK</Text>
          </View>
          <Text style={[styles.summaryValue, { color: T.colors.success }]}>{totalOk}</Text>
        </View>
        <View style={styles.summaryRow}>
          <View style={styles.summaryItem}>
            <View style={[styles.summaryDot, styles.summaryDotNOK]} />
            <Text style={styles.summaryLabel}>Pièces NOK</Text>
          </View>
          <Text style={[styles.summaryValue, { color: T.colors.error }]}>{totalNok}</Text>
        </View>
        <View style={[styles.summaryRow, styles.summaryRowLast]}>
          <Text style={styles.summaryLabel}>Taux de conformité</Text>
          <Text style={styles.summaryValue}>{rate}%</Text>
        </View>
      </View>

      {MOCK_QUALITY.map((item) => {
        const okPercent = item.total > 0 ? Math.round((item.ok / item.total) * 100) : 0;
        const nokPercent = item.total > 0 ? Math.round((item.nok / item.total) * 100) : 0;

        return (
          <View key={item.ligne} style={styles.card}>
            <Text style={styles.cardTitle}>{item.ligne}</Text>
            <View style={styles.chartContainer}>
              <View style={styles.barRow}>
                <View style={[styles.barSegment, styles.barOK, { flex: item.ok || 1 }]} />
                <View style={[styles.barSegment, styles.barNOK, { flex: item.nok || 1 }]} />
              </View>
              <View style={styles.legend}>
                <View style={styles.legendItem}>
                  <View style={[styles.legendDot, styles.legendOK]} />
                  <Text style={styles.legendText}>OK: {item.ok} ({okPercent}%)</Text>
                </View>
                <View style={styles.legendItem}>
                  <View style={[styles.legendDot, styles.legendNOK]} />
                  <Text style={styles.legendText}>NOK: {item.nok} ({nokPercent}%)</Text>
                </View>
              </View>
            </View>
            <Text style={styles.total}>Total: {item.total} pièces</Text>
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: T.colors.background },
  content: { padding: T.spacing.xxl, paddingBottom: T.spacing.xxxl },
  sectionTitle: { ...T.typography.subtitle, color: T.colors.text, marginBottom: T.spacing.xs },
  sectionSubtitle: { ...T.typography.bodySmall, color: T.colors.textSecondary, marginBottom: T.spacing.xxl },
  summaryCard: {
    backgroundColor: T.colors.surface,
    borderRadius: T.radius.lg,
    padding: T.spacing.xxl,
    marginBottom: T.spacing.xl,
    borderWidth: 1,
    borderColor: T.colors.border,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: T.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: T.colors.borderLight,
  },
  summaryRowLast: { borderBottomWidth: 0 },
  summaryItem: { flexDirection: 'row', alignItems: 'center', gap: T.spacing.sm },
  summaryDot: { width: 10, height: 10, borderRadius: 5 },
  summaryDotOK: { backgroundColor: T.colors.success },
  summaryDotNOK: { backgroundColor: T.colors.error },
  summaryLabel: { ...T.typography.bodySmall, color: T.colors.textSecondary },
  summaryValue: { fontSize: 18, fontWeight: '700', color: T.colors.text },
  card: {
    backgroundColor: T.colors.surface,
    borderRadius: T.radius.lg,
    padding: T.spacing.xxl,
    marginBottom: T.spacing.lg,
    borderWidth: 1,
    borderColor: T.colors.border,
  },
  cardTitle: { ...T.typography.body, fontWeight: '600', color: T.colors.text, marginBottom: T.spacing.lg },
  chartContainer: {},
  barRow: {
    flexDirection: 'row',
    height: 36,
    borderRadius: T.radius.sm,
    overflow: 'hidden',
    marginBottom: T.spacing.md,
  },
  barSegment: { minWidth: 4 },
  barOK: { backgroundColor: T.colors.success },
  barNOK: { backgroundColor: T.colors.error },
  legend: { flexDirection: 'row', gap: T.spacing.xxl },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: T.spacing.sm },
  legendDot: { width: 12, height: 12, borderRadius: 6 },
  legendOK: { backgroundColor: T.colors.success },
  legendNOK: { backgroundColor: T.colors.error },
  legendText: { ...T.typography.bodySmall, color: T.colors.textSecondary },
  total: { ...T.typography.caption, color: T.colors.textMuted, marginTop: T.spacing.sm },
});
