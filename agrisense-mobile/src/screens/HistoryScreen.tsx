import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, spacing } from '../theme';

export function HistoryScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>History</Text>
        <Text style={styles.subtitle}>Your saved recommendations and predictions</Text>
      </View>
      <View style={styles.empty}>
        <View style={styles.iconCircle}><Text style={styles.emptyIcon}>◷</Text></View>
        <Text style={styles.emptyTitle}>No saved results yet</Text>
        <Text style={styles.emptyText}>Your crop recommendations and yield predictions will appear here.</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  header: { padding: spacing.lg },
  title: { fontSize: 28, fontWeight: '800', color: colors.text },
  subtitle: { color: colors.textMuted, fontSize: 14, marginTop: spacing.xs },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 42, paddingBottom: 80 },
  iconCircle: { width: 80, height: 80, borderRadius: 40, backgroundColor: colors.greenSurface, alignItems: 'center', justifyContent: 'center', marginBottom: spacing.md },
  emptyIcon: { color: colors.primary, fontSize: 42 },
  emptyTitle: { color: colors.text, fontSize: 19, fontWeight: '700' },
  emptyText: { color: colors.textMuted, fontSize: 14, lineHeight: 21, textAlign: 'center', marginTop: spacing.sm },
});
