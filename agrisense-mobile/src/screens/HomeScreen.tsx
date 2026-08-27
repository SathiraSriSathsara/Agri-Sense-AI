import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ActionCard } from '../components/ActionCard';
import { useMetadata } from '../context/MetadataContext';
import { useApiHealth } from '../hooks/useApiHealth';
import type { RootStackParamList } from '../navigation/types';
import { colors, radii, spacing } from '../theme';

export function HomeScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { metadata, loading } = useMetadata();
  const { status } = useApiHealth();
  const summary = metadata?.summary;
  const quickInfo = [
    { value: summary?.crops ?? summary?.total_crops ?? metadata?.crops.length ?? 42, label: 'Crops' },
    { value: summary?.districts ?? summary?.total_districts ?? metadata?.districts.length ?? 25, label: 'Districts' },
    { value: summary?.categories ?? summary?.total_categories ?? metadata?.categories.length ?? 6, label: 'Categories' },
  ];
  const statusLabel = status === 'checking' ? 'Checking' : status === 'online' ? 'Online' : 'Offline';

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <View style={styles.brandRow}>
              <View style={styles.brandIcon}>
                <Text style={styles.leafIcon}>●</Text>
              </View>
              <Text style={styles.brand}>AgriSense</Text>
            </View>
            <Text style={styles.tagline}>Smart farming assistant</Text>
          </View>
          <View style={styles.statusBadge} accessibilityLabel={`API status: ${statusLabel}`}>
            <View style={[styles.statusDot, status === 'offline' && styles.statusDotOffline, status === 'checking' && styles.statusDotChecking]} />
            <Text style={styles.statusText}>{statusLabel}</Text>
          </View>
        </View>

        <View style={styles.greeting}>
          <Text style={styles.greetingTitle}>Hello Farmer 👋</Text>
          <Text style={styles.greetingSubtitle}>What would you like to do today?</Text>
        </View>

        <View style={styles.actions}>
          <ActionCard
            title="Recommend Crops"
            subtitle="Get top 3 crops best suited for your conditions"
            icon="🌱"
            variant="green"
            onPress={() => navigation.navigate('Recommend')}
          />
          <ActionCard
            title="Predict Yield"
            subtitle="Predict expected yield for a selected crop"
            icon="▥"
            variant="blue"
            onPress={() => navigation.navigate('Predict')}
          />
        </View>

        <Text style={styles.sectionTitle}>Quick Info</Text>
        <View style={styles.infoCard}>
          {quickInfo.map((item, index) => (
            <View key={item.label} style={[styles.infoItem, index < quickInfo.length - 1 && styles.infoDivider]}>
              <Text style={styles.infoValue}>{loading && !metadata ? '--' : String(item.value)}</Text>
              <Text style={styles.infoLabel}>{item.label}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, paddingBottom: spacing.xl },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  brandRow: { flexDirection: 'row', alignItems: 'center' },
  brandIcon: { width: 36, height: 36, borderRadius: 12, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', marginRight: spacing.sm },
  leafIcon: { color: colors.white, fontSize: 17 },
  brand: { fontSize: 24, fontWeight: '900', color: colors.primaryDark, letterSpacing: -0.5 },
  tagline: { color: colors.textMuted, fontSize: 13, marginTop: spacing.xs, marginLeft: 44 },
  statusBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border, paddingHorizontal: 10, paddingVertical: 7, borderRadius: 20 },
  statusDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.online, marginRight: 6 },
  statusDotOffline: { backgroundColor: '#DC2626' },
  statusDotChecking: { backgroundColor: colors.tabInactive },
  statusText: { fontSize: 12, fontWeight: '600', color: colors.textMuted },
  greeting: { marginTop: 42, marginBottom: spacing.lg },
  greetingTitle: { color: colors.text, fontSize: 27, fontWeight: '800', letterSpacing: -0.4 },
  greetingSubtitle: { color: colors.textMuted, fontSize: 16, marginTop: 6 },
  actions: { gap: spacing.md },
  sectionTitle: { color: colors.text, fontSize: 18, fontWeight: '800', marginTop: spacing.xl, marginBottom: spacing.md },
  infoCard: { flexDirection: 'row', backgroundColor: colors.white, borderRadius: radii.md, borderWidth: 1, borderColor: colors.border, paddingVertical: spacing.md },
  infoItem: { flex: 1, alignItems: 'center' },
  infoDivider: { borderRightWidth: 1, borderRightColor: colors.border },
  infoValue: { color: colors.primaryDark, fontSize: 22, fontWeight: '800' },
  infoLabel: { color: colors.textMuted, fontSize: 12, marginTop: spacing.xs },
});
