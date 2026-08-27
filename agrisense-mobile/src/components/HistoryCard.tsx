import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radii, spacing } from '../theme';
import type { HistoryRecord } from '../types/history';

function formatDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return 'Date unavailable';
  const day = date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  const time = date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  return `${day} • ${time}`;
}

function topCrop(record: Extract<HistoryRecord, { type: 'crop_recommendation' }>): string {
  const item = record.result.recommendations[0];
  return item?.crop_name ?? item?.crop ?? 'Crop unavailable';
}

export function HistoryCard({ record, onPress, onDelete }: { record: HistoryRecord; onPress: () => void; onDelete: () => void }) {
  const isYield = record.type === 'yield_prediction';
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <View style={styles.topRow}>
        <View style={[styles.icon, !isYield && styles.recommendIcon]}>
          <Ionicons name={isYield ? 'analytics-outline' : 'leaf-outline'} size={21} color={isYield ? colors.blueDark : colors.primary} />
        </View>
        <View style={styles.heading}>
          <Text style={styles.type}>{isYield ? 'Yield Prediction' : 'Crop Recommendation'}</Text>
          <Text style={styles.location}>{record.input.district} • {record.input.season}</Text>
        </View>
        <Pressable accessibilityRole="button" accessibilityLabel="Delete saved result" hitSlop={10} onPress={(event) => { event.stopPropagation(); onDelete(); }} style={styles.delete}>
          <Ionicons name="trash-outline" size={20} color="#B91C1C" />
        </Pressable>
      </View>
      {isYield ? <>
        <Text style={styles.primaryValue}>{record.input.crop}</Text>
        <Text style={styles.resultLabel}>Expected Yield</Text>
        <Text style={styles.resultValue}>{record.result.predicted_yield_kg_ha.toLocaleString()} kg/ha</Text>
      </> : <>
        <Text style={styles.resultLabel}>Top recommendation</Text>
        <Text style={styles.primaryValue}>{topCrop(record)}</Text>
        <Text style={styles.count}>{record.result.recommendations.length} crops recommended</Text>
      </>}
      <Text style={styles.date}>{formatDate(record.createdAt)}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border, borderRadius: radii.md, padding: spacing.md, marginBottom: spacing.md }, pressed: { opacity: 0.82 },
  topRow: { flexDirection: 'row', alignItems: 'center' }, icon: { width: 42, height: 42, borderRadius: 13, backgroundColor: colors.blueSurface, alignItems: 'center', justifyContent: 'center', marginRight: spacing.sm }, recommendIcon: { backgroundColor: colors.greenSurface },
  heading: { flex: 1 }, type: { color: colors.text, fontSize: 15, fontWeight: '800' }, location: { color: colors.textMuted, fontSize: 13, marginTop: 2 }, delete: { padding: spacing.sm },
  primaryValue: { color: colors.text, fontSize: 20, fontWeight: '900', marginTop: spacing.md }, resultLabel: { color: colors.textMuted, fontSize: 12, marginTop: spacing.md },
  resultValue: { color: colors.primaryDark, fontSize: 17, fontWeight: '800', marginTop: 2 }, count: { color: colors.textMuted, fontSize: 13, marginTop: spacing.xs },
  date: { color: colors.tabInactive, fontSize: 12, borderTopWidth: 1, borderTopColor: colors.border, paddingTop: spacing.sm, marginTop: spacing.md },
});
