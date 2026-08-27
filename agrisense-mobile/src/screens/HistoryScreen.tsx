import Ionicons from '@expo/vector-icons/Ionicons';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useCallback, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { HistoryCard } from '../components/HistoryCard';
import type { RootStackParamList } from '../navigation/types';
import { clearHistory, deleteHistory, getHistory } from '../services/historyStorage';
import { colors, spacing } from '../theme';
import type { HistoryRecord } from '../types/history';

export function HistoryScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [records, setRecords] = useState<HistoryRecord[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    setLoading(true);
    setRecords(await getHistory());
    setLoading(false);
  }, []);

  useFocusEffect(useCallback(() => { void refresh(); }, [refresh]));

  const openRecord = (record: HistoryRecord) => {
    if (record.type === 'yield_prediction') {
      navigation.navigate('YieldResult', {
        yieldKgHa: record.result.predicted_yield_kg_ha,
        crop: record.input.crop,
        category: record.input.category,
        district: record.input.district,
        season: record.input.season,
      });
    } else {
      navigation.navigate('RecommendResults', { recommendations: record.result.recommendations });
    }
  };

  const confirmDelete = (id: string) => Alert.alert(
    'Delete result?',
    'This saved result will be removed from your device.',
    [{ text: 'Cancel', style: 'cancel' }, { text: 'Delete', style: 'destructive', onPress: () => void (async () => { await deleteHistory(id); await refresh(); })() }],
  );

  const confirmClear = () => Alert.alert(
    'Clear history?',
    'This will permanently remove all saved AgriSense results from this device.',
    [{ text: 'Cancel', style: 'cancel' }, { text: 'Clear', style: 'destructive', onPress: () => void (async () => { await clearHistory(); await refresh(); })() }],
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.headerCopy}><Text style={styles.title}>History</Text><Text style={styles.subtitle}>Your saved recommendations and predictions</Text></View>
        {!!records.length && <Pressable accessibilityRole="button" onPress={confirmClear} style={styles.clearButton}><Text style={styles.clearText}>Clear History</Text></Pressable>}
      </View>
      {loading ? <View style={styles.center}><ActivityIndicator color={colors.primary} /></View> : (
        <FlatList
          data={records}
          keyExtractor={(record) => record.id}
          contentContainerStyle={records.length ? styles.list : styles.emptyList}
          renderItem={({ item }) => <HistoryCard record={item} onPress={() => openRecord(item)} onDelete={() => confirmDelete(item.id)} />}
          ListEmptyComponent={<View style={styles.empty}>
            <View style={styles.iconCircle}><Ionicons name="time-outline" size={38} color={colors.primary} /></View>
            <Text style={styles.emptyTitle}>No saved results yet</Text>
            <Text style={styles.emptyText}>Your crop recommendations and yield predictions will appear here.</Text>
          </View>}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background }, header: { padding: spacing.lg, paddingBottom: spacing.md, flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm }, headerCopy: { flex: 1 },
  title: { fontSize: 28, fontWeight: '800', color: colors.text }, subtitle: { color: colors.textMuted, fontSize: 14, marginTop: spacing.xs }, clearButton: { paddingVertical: spacing.sm, paddingLeft: spacing.sm }, clearText: { color: '#B91C1C', fontSize: 13, fontWeight: '700' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' }, list: { paddingHorizontal: spacing.lg, paddingBottom: spacing.xl }, emptyList: { flexGrow: 1 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 42, paddingBottom: 80 }, iconCircle: { width: 80, height: 80, borderRadius: 40, backgroundColor: colors.greenSurface, alignItems: 'center', justifyContent: 'center', marginBottom: spacing.md },
  emptyTitle: { color: colors.text, fontSize: 19, fontWeight: '700' }, emptyText: { color: colors.textMuted, fontSize: 14, lineHeight: 21, textAlign: 'center', marginTop: spacing.sm },
});
