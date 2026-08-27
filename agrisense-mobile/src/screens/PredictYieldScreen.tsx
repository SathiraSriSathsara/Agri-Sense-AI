import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, Text } from 'react-native';

import { FormSection } from '../components/FormSection';
import { GrowingConditionsForm, INITIAL_GROWING_VALUES } from '../components/GrowingConditionsForm';
import { Selector } from '../components/Selector';
import { useMetadata } from '../context/MetadataContext';
import type { RootStackParamList } from '../navigation/types';
import { predictYield } from '../services/api';
import { createHistoryId, saveHistory } from '../services/historyStorage';
import { colors } from '../theme';
import type { YieldPredictionRequest } from '../types/api';
import { FALLBACK_CROPS_BY_CATEGORY } from '../utils/fallbackMetadata';
import { toRecommendationPayload, validateGrowingConditions, type GrowingConditionValues } from '../utils/validation';
import { formStyles, Messages } from './RecommendCropsScreen';

type Props = NativeStackScreenProps<RootStackParamList, 'Predict'>;

export function PredictYieldScreen({ navigation }: Props) {
  const { metadata } = useMetadata();
  const [conditions, setConditions] = useState<GrowingConditionValues>({ ...INITIAL_GROWING_VALUES });
  const [category, setCategory] = useState('');
  const [crop, setCrop] = useState('');
  const [errors, setErrors] = useState<string[]>([]);
  const [apiError, setApiError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const taxonomy = metadata?.crops_by_category && Object.keys(metadata.crops_by_category).length ? metadata.crops_by_category : FALLBACK_CROPS_BY_CATEGORY;
  const categories = useMemo(() => Object.keys(taxonomy), [taxonomy]);
  const crops = category ? taxonomy[category] ?? [] : [];
  const updateCondition = (key: keyof GrowingConditionValues, value: string) => setConditions((current) => ({ ...current, [key]: value }));
  const updateCategory = (value: string) => { setCategory(value); setCrop(''); };

  const submit = async () => {
    const validationErrors = validateGrowingConditions(conditions);
    if (!category) validationErrors.unshift('Please select a category.');
    if (!crop) validationErrors.push('Please select a crop.');
    else if (!crops.includes(crop)) validationErrors.push('The selected crop does not belong to this category.');
    setErrors(validationErrors); setApiError(null);
    if (validationErrors.length) return;
    const payload = { ...toRecommendationPayload(conditions), category, crop } as YieldPredictionRequest;
    setSubmitting(true);
    try {
      const response = await predictYield(payload);
      const yieldKgHa = response.predicted_yield_kg_ha ?? response.expected_yield_kg_ha ?? response.predicted_yield ?? response.expected_yield;
      if (typeof yieldKgHa !== 'number' || !Number.isFinite(yieldKgHa)) { setApiError('The prediction service did not return a valid yield. Please try again.'); return; }
      await saveHistory({
        id: createHistoryId(),
        type: 'yield_prediction',
        createdAt: new Date().toISOString(),
        input: payload,
        result: { predicted_yield_kg_ha: yieldKgHa, predicted_yield_tonnes_ha: yieldKgHa / 1000 },
      });
      navigation.navigate('YieldResult', { yieldKgHa, crop, category, district: conditions.district, season: conditions.season });
    } catch (error) {
      console.error('Yield prediction request failed:', error);
      setApiError('AgriSense prediction service is currently unavailable. Your inputs are ready and can be submitted when the service is online.');
    } finally { setSubmitting(false); }
  };

  return <ScrollView style={formStyles.screen} contentContainerStyle={formStyles.content} keyboardShouldPersistTaps="handled">
    <Text style={formStyles.intro}>Estimate the expected yield for a selected crop</Text>
    <FormSection title="Crop Selection">
      <Selector label="Category" value={category} options={categories} placeholder="Select category" onChange={updateCategory} />
      <Selector label="Crop" value={crop} options={crops} placeholder={category ? 'Select crop' : 'Select a category first'} onChange={setCrop} />
    </FormSection>
    <GrowingConditionsForm values={conditions} onChange={updateCondition} />
    <Messages errors={errors} apiError={apiError} />
    <Pressable disabled={submitting} onPress={() => void submit()} style={[formStyles.submit, submitting && formStyles.disabled]}>
      {submitting ? <><ActivityIndicator color={colors.white} /><Text style={formStyles.submitText}>Predicting yield...</Text></> : <Text style={formStyles.submitText}>Predict Yield</Text>}
    </Pressable>
  </ScrollView>;
}
