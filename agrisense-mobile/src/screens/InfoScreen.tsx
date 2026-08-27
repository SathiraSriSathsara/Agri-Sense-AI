import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, radii, spacing } from '../theme';

const details = [
  ['Model', 'Extra Trees Regressor'],
  ['Supported crops', '42'],
  ['Districts', '25'],
  ['Categories', '6'],
  ['R²', '0.6867'],
  ['MAE', '2,008.66 kg/ha'],
  ['RMSE', '3,220.80 kg/ha'],
];

export function InfoScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.pageTitle}>Info</Text>
        <View style={styles.brandCard}>
          <View style={styles.logo}><Text style={styles.logoIcon}>🌱</Text></View>
          <Text style={styles.brand}>AgriSense</Text>
          <Text style={styles.tagline}>Smart farming assistant</Text>
        </View>
        <Text style={styles.sectionTitle}>Model information</Text>
        <View style={styles.detailsCard}>
          {details.map(([label, value], index) => (
            <View key={label} style={[styles.detailRow, index < details.length - 1 && styles.rowBorder]}>
              <Text style={styles.detailLabel}>{label}</Text>
              <Text style={styles.detailValue}>{value}</Text>
            </View>
          ))}
        </View>
        <View style={styles.notice}>
          <Text style={styles.noticeIcon}>ⓘ</Text>
          <Text style={styles.noticeText}>Predictions are estimates based on historical data and the trained ML model.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, paddingBottom: spacing.xl },
  pageTitle: { fontSize: 28, fontWeight: '800', color: colors.text, marginBottom: spacing.lg },
  brandCard: { alignItems: 'center', backgroundColor: colors.greenSurface, borderRadius: radii.lg, borderWidth: 1, borderColor: colors.greenBorder, padding: spacing.lg },
  logo: { width: 64, height: 64, borderRadius: 20, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', marginBottom: spacing.md },
  logoIcon: { fontSize: 32 },
  brand: { color: colors.primaryDark, fontSize: 25, fontWeight: '900' },
  tagline: { color: colors.textMuted, fontSize: 14, marginTop: spacing.xs },
  sectionTitle: { color: colors.text, fontSize: 18, fontWeight: '800', marginTop: spacing.xl, marginBottom: spacing.md },
  detailsCard: { backgroundColor: colors.white, borderRadius: radii.md, borderWidth: 1, borderColor: colors.border, paddingHorizontal: spacing.md },
  detailRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 14, gap: spacing.md },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: colors.border },
  detailLabel: { color: colors.textMuted, fontSize: 14 },
  detailValue: { color: colors.text, fontSize: 14, fontWeight: '700', textAlign: 'right', flexShrink: 1 },
  notice: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm, backgroundColor: colors.greenSurface, borderRadius: radii.md, padding: spacing.md, marginTop: spacing.md },
  noticeIcon: { color: colors.primary, fontSize: 21, fontWeight: '700' },
  noticeText: { flex: 1, color: colors.primaryDark, fontSize: 13, lineHeight: 20 },
});
