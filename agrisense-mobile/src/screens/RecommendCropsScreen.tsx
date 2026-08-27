import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { FormField } from '../components/FormField';
import { FormSection } from '../components/FormSection';
import { useMetadata } from '../context/MetadataContext';
import type { RootStackParamList } from '../navigation/types';
import { recommendCrops } from '../services/api';
import { colors, radii, spacing } from '../theme';
import type { CropRecommendationRequest } from '../types/api';

type Props = NativeStackScreenProps<RootStackParamList, 'Recommend'>;
type FormValues = Record<keyof CropRecommendationRequest, string>;

const SRI_LANKAN_DISTRICTS = [
  'Ampara', 'Anuradhapura', 'Badulla', 'Batticaloa', 'Colombo', 'Galle', 'Gampaha',
  'Hambantota', 'Jaffna', 'Kalutara', 'Kandy', 'Kegalle', 'Kilinochchi', 'Kurunegala',
  'Mannar', 'Matale', 'Matara', 'Monaragala', 'Mullaitivu', 'Nuwara Eliya', 'Polonnaruwa',
  'Puttalam', 'Ratnapura', 'Trincomalee', 'Vavuniya',
];

const INITIAL_VALUES: FormValues = {
  year: '2026', season: '', district: '', agro_ecological_zone: '',
  weather_days: '', rainfall_total_mm: '', rainfall_mean_mm: '', rainy_days: '',
  heavy_rain_days: '', longest_dry_spell_days: '', temp_mean_c: '', temp_max_c: '',
  temp_min_c: '', humidity_mean_pct: '', solar_radiation_mean: '', latitude: '',
  longitude: '', elevation_m: '', soil_ph: '', soil_total_n_g_kg: '',
  soil_organic_carbon_g_kg: '', soil_clay_pct: '', soil_sand_pct: '', soil_silt_pct: '',
};

const WEATHER_FIELDS: Array<[keyof FormValues, string]> = [
  ['weather_days', 'Weather Days'], ['rainfall_total_mm', 'Total Rainfall (mm)'],
  ['rainfall_mean_mm', 'Average Rainfall (mm)'], ['rainy_days', 'Rainy Days'],
  ['heavy_rain_days', 'Heavy Rain Days'], ['longest_dry_spell_days', 'Longest Dry Spell (days)'],
  ['temp_mean_c', 'Mean Temperature (°C)'], ['temp_max_c', 'Maximum Temperature (°C)'],
  ['temp_min_c', 'Minimum Temperature (°C)'], ['humidity_mean_pct', 'Humidity (%)'],
  ['solar_radiation_mean', 'Solar Radiation'],
];

const LOCATION_FIELDS: Array<[keyof FormValues, string]> = [
  ['latitude', 'Latitude'], ['longitude', 'Longitude'], ['elevation_m', 'Elevation (m)'],
];

const SOIL_FIELDS: Array<[keyof FormValues, string]> = [
  ['soil_ph', 'Soil pH'], ['soil_total_n_g_kg', 'Total Nitrogen (g/kg)'],
  ['soil_organic_carbon_g_kg', 'Organic Carbon (g/kg)'], ['soil_clay_pct', 'Clay (%)'],
  ['soil_sand_pct', 'Sand (%)'], ['soil_silt_pct', 'Silt (%)'],
];

function validate(values: FormValues): string[] {
  if (Object.values(values).some((value) => !value.trim())) return ['Please complete all fields before submitting.'];
  const n = Object.fromEntries(Object.entries(values).map(([key, value]) => [key, Number(value)])) as Record<keyof FormValues, number>;
  const numericKeys = (Object.keys(values) as Array<keyof FormValues>).filter((key) => !['season', 'district', 'agro_ecological_zone'].includes(key));
  if (numericKeys.some((key) => !Number.isFinite(n[key]))) return ['Please enter valid numbers in all numeric fields.'];
  const errors: string[] = [];
  if (!Number.isInteger(n.year) || n.year < 1900 || n.year > 2100) errors.push('Enter a valid year between 1900 and 2100.');
  if (n.weather_days <= 0) errors.push('Weather days must be greater than 0.');
  if (n.rainfall_total_mm < 0 || n.rainfall_mean_mm < 0) errors.push('Rainfall values cannot be negative.');
  if (n.rainy_days < 0 || n.rainy_days > n.weather_days) errors.push('Rainy days must be between 0 and weather days.');
  if (n.heavy_rain_days < 0 || n.heavy_rain_days > n.rainy_days) errors.push('Heavy rain days must be between 0 and rainy days.');
  if (n.longest_dry_spell_days < 0 || n.longest_dry_spell_days > n.weather_days) errors.push('Dry spell days must be between 0 and weather days.');
  if (n.temp_min_c > n.temp_mean_c || n.temp_mean_c > n.temp_max_c) errors.push('Temperature must follow minimum ≤ mean ≤ maximum.');
  if (n.humidity_mean_pct < 0 || n.humidity_mean_pct > 100) errors.push('Humidity must be between 0 and 100%.');
  if (n.latitude < -90 || n.latitude > 90) errors.push('Latitude must be between -90 and 90.');
  if (n.longitude < -180 || n.longitude > 180) errors.push('Longitude must be between -180 and 180.');
  if (n.soil_ph <= 0 || n.soil_ph > 14) errors.push('Soil pH must be greater than 0 and no more than 14.');
  const textures = [n.soil_clay_pct, n.soil_sand_pct, n.soil_silt_pct];
  if (textures.some((value) => value < 0 || value > 100)) errors.push('Soil percentages must be between 0 and 100%.');
  if (Math.abs(textures.reduce((total, value) => total + value, 0) - 100) > 2) errors.push('Clay, sand and silt should total approximately 100% (±2%).');
  return errors;
}

export function RecommendCropsScreen({ navigation }: Props) {
  const { metadata } = useMetadata();
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [showDistricts, setShowDistricts] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [apiError, setApiError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const districts = useMemo(() => metadata?.districts?.length ? metadata.districts : SRI_LANKAN_DISTRICTS, [metadata]);

  const update = (key: keyof FormValues, value: string) => setValues((current) => ({ ...current, [key]: value }));
  const numericField = ([key, label]: [keyof FormValues, string]) => (
    <FormField key={key} label={label} value={values[key]} onChangeText={(value) => update(key, value)} keyboardType="numeric" />
  );

  const submit = async () => {
    const validationErrors = validate(values);
    setErrors(validationErrors);
    setApiError(null);
    if (validationErrors.length) return;

    const payload = Object.fromEntries(
      Object.entries(values).map(([key, value]) => [key, ['season', 'district', 'agro_ecological_zone'].includes(key) ? value.trim() : Number(value)]),
    ) as unknown as CropRecommendationRequest;

    setSubmitting(true);
    try {
      const response = await recommendCrops(payload);
      if (!response.recommendations?.length) {
        setApiError('The prediction service returned no crop recommendations. Please try again.');
        return;
      }
      navigation.navigate('RecommendResults', { recommendations: response.recommendations.slice(0, 3) });
    } catch (error) {
      console.error('Crop recommendation request failed:', error);
      setApiError('AgriSense prediction service is currently unavailable. Your inputs are ready and can be submitted when the service is online.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Text style={styles.intro}>Tell us about your growing conditions</Text>

      <FormSection title="Farm Details">
        <FormField label="Year" value={values.year} onChangeText={(value) => update('year', value)} keyboardType="number-pad" />
        <Text style={styles.label}>Season</Text>
        <View style={styles.choiceRow}>
          {['Maha', 'Yala'].map((season) => <Choice key={season} label={season} selected={values.season === season} onPress={() => update('season', season)} />)}
        </View>
        <Text style={styles.label}>District</Text>
        <Pressable style={styles.selector} onPress={() => setShowDistricts((shown) => !shown)}>
          <Text style={values.district ? styles.selectorValue : styles.selectorPlaceholder}>{values.district || 'Select district'}</Text>
          <Text style={styles.chevron}>{showDistricts ? '⌃' : '⌄'}</Text>
        </Pressable>
        {showDistricts && <View style={styles.optionGrid}>{districts.map((district) => <Choice key={district} label={district} selected={values.district === district} onPress={() => { update('district', district); setShowDistricts(false); }} />)}</View>}
        <FormField label="Agro Ecological Zone" value={values.agro_ecological_zone} onChangeText={(value) => update('agro_ecological_zone', value)} placeholder="e.g. IL" autoCapitalize="characters" />
      </FormSection>

      <FormSection title="Weather Conditions">{WEATHER_FIELDS.map(numericField)}</FormSection>
      <FormSection title="Location">{LOCATION_FIELDS.map(numericField)}</FormSection>
      <FormSection title="Soil Conditions">{SOIL_FIELDS.map(numericField)}</FormSection>

      {!!errors.length && <View style={styles.errorBox}>{errors.map((error) => <Text key={error} style={styles.errorText}>• {error}</Text>)}</View>}
      {!!apiError && <View style={styles.offlineBox}><Text style={styles.offlineText}>{apiError}</Text></View>}
      <Pressable disabled={submitting} onPress={() => void submit()} style={({ pressed }) => [styles.submit, (pressed || submitting) && styles.submitDisabled]}>
        {submitting ? <><ActivityIndicator color={colors.white} /><Text style={styles.submitText}>Finding best crops...</Text></> : <Text style={styles.submitText}>Recommend Crops</Text>}
      </Pressable>
    </ScrollView>
  );
}

function Choice({ label, selected, onPress }: { label: string; selected: boolean; onPress: () => void }) {
  return <Pressable onPress={onPress} style={[styles.choice, selected && styles.choiceSelected]}><Text style={[styles.choiceText, selected && styles.choiceTextSelected]}>{label}</Text></Pressable>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background }, content: { padding: spacing.lg, paddingBottom: 48 },
  intro: { color: colors.textMuted, fontSize: 16, lineHeight: 23 }, label: { color: colors.text, fontSize: 14, fontWeight: '600', marginBottom: 7 },
  choiceRow: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.md },
  choice: { borderWidth: 1, borderColor: colors.border, borderRadius: 20, backgroundColor: colors.white, paddingHorizontal: 14, paddingVertical: 9 },
  choiceSelected: { backgroundColor: colors.primary, borderColor: colors.primary }, choiceText: { color: colors.textMuted, fontSize: 14 }, choiceTextSelected: { color: colors.white, fontWeight: '700' },
  selector: { minHeight: 50, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderWidth: 1, borderColor: colors.border, borderRadius: radii.sm, paddingHorizontal: 14, marginBottom: spacing.md },
  selectorValue: { color: colors.text, fontSize: 16 }, selectorPlaceholder: { color: colors.tabInactive, fontSize: 16 }, chevron: { color: colors.textMuted, fontSize: 20 },
  optionGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginBottom: spacing.md },
  errorBox: { backgroundColor: '#FEF2F2', borderWidth: 1, borderColor: '#FECACA', borderRadius: radii.md, padding: spacing.md, marginTop: spacing.lg },
  errorText: { color: '#B91C1C', fontSize: 13, lineHeight: 20 }, offlineBox: { backgroundColor: '#FFF7ED', borderWidth: 1, borderColor: '#FED7AA', borderRadius: radii.md, padding: spacing.md, marginTop: spacing.lg },
  offlineText: { color: '#9A3412', fontSize: 14, lineHeight: 21 }, submit: { minHeight: 56, flexDirection: 'row', gap: spacing.sm, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primary, borderRadius: radii.md, marginTop: spacing.lg },
  submitDisabled: { opacity: 0.7 }, submitText: { color: colors.white, fontSize: 16, fontWeight: '800' },
});
