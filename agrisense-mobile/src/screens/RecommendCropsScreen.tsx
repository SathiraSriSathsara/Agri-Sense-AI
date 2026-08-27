import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { GrowingConditionsForm, INITIAL_GROWING_VALUES } from '../components/GrowingConditionsForm';
import type { RootStackParamList } from '../navigation/types';
import { recommendCrops } from '../services/api';
import { createHistoryId, saveHistory } from '../services/historyStorage';
import { colors, radii, spacing } from '../theme';
import { toRecommendationPayload, validateGrowingConditions, type GrowingConditionValues } from '../utils/validation';

type Props = NativeStackScreenProps<RootStackParamList, 'Recommend'>;

export function RecommendCropsScreen({ navigation }: Props) {
  const [values, setValues] = useState<GrowingConditionValues>({ ...INITIAL_GROWING_VALUES });
  const [errors, setErrors] = useState<string[]>([]);
  const [apiError, setApiError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const update = (key: keyof GrowingConditionValues, value: string) => setValues((current) => ({ ...current, [key]: value }));

  const submit = async () => {
    const validationErrors = validateGrowingConditions(values);
    setErrors(validationErrors); setApiError(null);
    if (validationErrors.length) return;
    const payload = toRecommendationPayload(values);
    setSubmitting(true);
    try {
      const response = await recommendCrops(payload);
      if (!response.recommendations?.length) { setApiError('The prediction service returned no crop recommendations. Please try again.'); return; }
      await saveHistory({ id: createHistoryId(), type: 'crop_recommendation', createdAt: new Date().toISOString(), input: payload, result: response });
      navigation.navigate('RecommendResults', { recommendations: response.recommendations.slice(0, 3) });
    } catch (error) {
      console.error('Crop recommendation request failed:', error);
      setApiError('AgriSense prediction service is currently unavailable. Your inputs are ready and can be submitted when the service is online.');
    } finally { setSubmitting(false); }
  };

  return <ScrollView style={styles.screen} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
    <Text style={styles.intro}>Tell us about your growing conditions</Text>
    <GrowingConditionsForm values={values} onChange={update} />
    <Messages errors={errors} apiError={apiError} />
    <Pressable disabled={submitting} onPress={() => void submit()} style={[styles.submit, submitting && styles.disabled]}>
      {submitting ? <><ActivityIndicator color={colors.white} /><Text style={styles.submitText}>Finding best crops...</Text></> : <Text style={styles.submitText}>Recommend Crops</Text>}
    </Pressable>
  </ScrollView>;
}

export function Messages({ errors, apiError }: { errors: string[]; apiError: string | null }) {
  return <>{!!errors.length && <View style={styles.errorBox}>{errors.map((error) => <Text key={error} style={styles.errorText}>• {error}</Text>)}</View>}{!!apiError && <View style={styles.offlineBox}><Text style={styles.offlineText}>{apiError}</Text></View>}</>;
}

export const formStyles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background }, content: { padding: spacing.lg, paddingBottom: 48 }, intro: { color: colors.textMuted, fontSize: 16, lineHeight: 23 },
  errorBox: { backgroundColor: '#FEF2F2', borderWidth: 1, borderColor: '#FECACA', borderRadius: radii.md, padding: spacing.md, marginTop: spacing.lg }, errorText: { color: '#B91C1C', fontSize: 13, lineHeight: 20 },
  offlineBox: { backgroundColor: '#FFF7ED', borderWidth: 1, borderColor: '#FED7AA', borderRadius: radii.md, padding: spacing.md, marginTop: spacing.lg }, offlineText: { color: '#9A3412', fontSize: 14, lineHeight: 21 },
  submit: { minHeight: 56, flexDirection: 'row', gap: spacing.sm, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primary, borderRadius: radii.md, marginTop: spacing.lg }, disabled: { opacity: 0.7 }, submitText: { color: colors.white, fontSize: 16, fontWeight: '800' },
});
const styles = formStyles;
