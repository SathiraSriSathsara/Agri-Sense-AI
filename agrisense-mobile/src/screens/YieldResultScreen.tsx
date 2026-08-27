import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import type { RootStackParamList } from '../navigation/types';
import { colors, radii, spacing } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'YieldResult'>;

export function YieldResultScreen({ route, navigation }: Props) {
  const { yieldKgHa, crop, category, district, season } = route.params;
  return <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
    <View style={styles.success}><Text style={styles.check}>✓</Text><Text style={styles.successText}>Prediction Successful</Text></View>
    <Text style={styles.title}>Your Yield Estimate</Text>
    <View style={styles.details}>{[['Crop', crop], ['Category', category], ['District', district], ['Season', season]].map(([label, value]) => <View key={label} style={styles.detail}><Text style={styles.label}>{label}</Text><Text style={styles.value}>{value}</Text></View>)}</View>
    <View style={styles.resultCard}><Text style={styles.expected}>Expected Yield</Text><Text style={styles.kg}>{yieldKgHa.toLocaleString()} kg/ha</Text><Text style={styles.tonnes}>≈ {(yieldKgHa / 1000).toFixed(2)} tonnes/ha</Text></View>
    <Text style={styles.note}>This is an estimated crop yield based on the provided conditions and the trained AgriSense ML model.</Text>
    <Pressable style={styles.primary} onPress={() => navigation.replace('Predict')}><Text style={styles.primaryText}>New Prediction</Text></Pressable>
    <Pressable style={styles.secondary} onPress={() => navigation.popTo('MainTabs')}><Text style={styles.secondaryText}>Back to Home</Text></Pressable>
  </ScrollView>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background }, content: { padding: spacing.lg, paddingBottom: spacing.xl }, success: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm }, check: { width: 28, height: 28, borderRadius: 14, textAlign: 'center', lineHeight: 28, color: colors.white, backgroundColor: colors.primary, fontWeight: '900' }, successText: { color: colors.primary, fontWeight: '800' },
  title: { color: colors.text, fontSize: 27, fontWeight: '900', marginTop: spacing.lg }, details: { backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border, borderRadius: radii.md, padding: spacing.md, marginTop: spacing.lg }, detail: { flexDirection: 'row', justifyContent: 'space-between', gap: spacing.md, paddingVertical: 7 }, label: { color: colors.textMuted }, value: { color: colors.text, fontWeight: '700', flexShrink: 1, textAlign: 'right' },
  resultCard: { alignItems: 'center', backgroundColor: colors.greenSurface, borderWidth: 1, borderColor: colors.greenBorder, borderRadius: radii.lg, padding: spacing.xl, marginTop: spacing.lg }, expected: { color: colors.primaryDark, fontSize: 14, fontWeight: '700' }, kg: { color: colors.primaryDark, fontSize: 30, fontWeight: '900', marginTop: spacing.sm }, tonnes: { color: colors.textMuted, fontSize: 16, marginTop: spacing.xs }, note: { color: colors.textMuted, textAlign: 'center', fontSize: 13, lineHeight: 20, margin: spacing.lg },
  primary: { minHeight: 54, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.primary, borderRadius: radii.md }, primaryText: { color: colors.white, fontWeight: '800', fontSize: 16 }, secondary: { minHeight: 54, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: colors.primary, borderRadius: radii.md, marginTop: spacing.sm }, secondaryText: { color: colors.primary, fontWeight: '800', fontSize: 16 },
});
