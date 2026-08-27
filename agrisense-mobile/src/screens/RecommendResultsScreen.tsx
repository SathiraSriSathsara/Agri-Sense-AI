import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import type { RootStackParamList } from '../navigation/types';
import { colors, radii, spacing } from '../theme';
import type { CropRecommendationItem } from '../types/api';

type Props = NativeStackScreenProps<RootStackParamList, 'RecommendResults'>;

function resultValues(item: CropRecommendationItem) {
  const kg = item.expected_yield_kg_ha ?? item.expected_yield ?? item.predicted_yield;
  const tonnes = item.expected_yield_tonnes_ha ?? (typeof kg === 'number' ? kg / 1000 : undefined);
  return { name: item.crop_name ?? item.crop ?? 'Crop name unavailable', category: item.category ?? 'Category unavailable', kg, tonnes };
}

export function RecommendResultsScreen({ route }: Props) {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Recommended Crops</Text>
      <Text style={styles.subtitle}>Best crops for your growing conditions</Text>
      <View style={styles.cards}>
        {route.params.recommendations.map((item, index) => {
          const result = resultValues(item);
          const best = index === 0;
          return (
            <View key={`${result.name}-${index}`} style={[styles.card, best && styles.bestCard]}>
              <Text style={[styles.rank, best && styles.bestRank]}>{best ? '#1 Best Match' : `#${index + 1}`}</Text>
              <Text style={styles.crop}>{result.name}</Text>
              <Text style={styles.category}>{result.category}</Text>
              <View style={styles.divider} />
              <Text style={styles.yieldLabel}>Expected Yield</Text>
              <Text style={styles.yieldValue}>{typeof result.kg === 'number' ? `${result.kg.toLocaleString()} kg/ha` : 'Not provided'}</Text>
              {typeof result.tonnes === 'number' && <Text style={styles.tonnes}>{result.tonnes.toFixed(2)} tonnes/ha</Text>}
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background }, content: { padding: spacing.lg, paddingBottom: spacing.xl },
  title: { color: colors.text, fontSize: 27, fontWeight: '900' }, subtitle: { color: colors.textMuted, fontSize: 15, marginTop: spacing.xs }, cards: { gap: spacing.md, marginTop: spacing.lg },
  card: { backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border, borderRadius: radii.lg, padding: spacing.lg },
  bestCard: { backgroundColor: colors.greenSurface, borderColor: colors.greenBorder }, rank: { color: colors.textMuted, fontSize: 13, fontWeight: '800', textTransform: 'uppercase' },
  bestRank: { color: colors.primary }, crop: { color: colors.text, fontSize: 23, fontWeight: '900', marginTop: spacing.sm }, category: { color: colors.textMuted, fontSize: 14, marginTop: spacing.xs },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: spacing.md }, yieldLabel: { color: colors.textMuted, fontSize: 12, fontWeight: '600' },
  yieldValue: { color: colors.primaryDark, fontSize: 18, fontWeight: '800', marginTop: spacing.xs }, tonnes: { color: colors.textMuted, fontSize: 14, marginTop: spacing.xs },
});
