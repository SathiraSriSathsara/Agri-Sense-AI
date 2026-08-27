import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useMetadata } from '../context/MetadataContext';
import { colors, spacing } from '../theme';
import { SRI_LANKAN_DISTRICTS } from '../utils/fallbackMetadata';
import type { GrowingConditionValues } from '../utils/validation';
import { FormField } from './FormField';
import { FormSection } from './FormSection';
import { Selector } from './Selector';

export const INITIAL_GROWING_VALUES: GrowingConditionValues = {
  year: '2026', season: '', district: '', agro_ecological_zone: '', weather_days: '', rainfall_total_mm: '', rainfall_mean_mm: '', rainy_days: '', heavy_rain_days: '', longest_dry_spell_days: '', temp_mean_c: '', temp_max_c: '', temp_min_c: '', humidity_mean_pct: '', solar_radiation_mean: '', latitude: '', longitude: '', elevation_m: '', soil_ph: '', soil_total_n_g_kg: '', soil_organic_carbon_g_kg: '', soil_clay_pct: '', soil_sand_pct: '', soil_silt_pct: '',
};

const WEATHER_FIELDS: Array<[keyof GrowingConditionValues, string]> = [['weather_days', 'Weather Days'], ['rainfall_total_mm', 'Total Rainfall (mm)'], ['rainfall_mean_mm', 'Average Rainfall (mm)'], ['rainy_days', 'Rainy Days'], ['heavy_rain_days', 'Heavy Rain Days'], ['longest_dry_spell_days', 'Longest Dry Spell (days)'], ['temp_mean_c', 'Mean Temperature (°C)'], ['temp_max_c', 'Maximum Temperature (°C)'], ['temp_min_c', 'Minimum Temperature (°C)'], ['humidity_mean_pct', 'Humidity (%)'], ['solar_radiation_mean', 'Solar Radiation']];
const LOCATION_FIELDS: Array<[keyof GrowingConditionValues, string]> = [['latitude', 'Latitude'], ['longitude', 'Longitude'], ['elevation_m', 'Elevation (m)']];
const SOIL_FIELDS: Array<[keyof GrowingConditionValues, string]> = [['soil_ph', 'Soil pH'], ['soil_total_n_g_kg', 'Total Nitrogen (g/kg)'], ['soil_organic_carbon_g_kg', 'Organic Carbon (g/kg)'], ['soil_clay_pct', 'Clay (%)'], ['soil_sand_pct', 'Sand (%)'], ['soil_silt_pct', 'Silt (%)']];

export function GrowingConditionsForm({ values, onChange }: { values: GrowingConditionValues; onChange: (key: keyof GrowingConditionValues, value: string) => void }) {
  const { metadata } = useMetadata();
  const districts = metadata?.districts?.length ? metadata.districts : SRI_LANKAN_DISTRICTS;
  const numericField = ([key, label]: [keyof GrowingConditionValues, string]) => <FormField key={key} label={label} value={values[key]} onChangeText={(value) => onChange(key, value)} keyboardType="numeric" />;
  return <>
    <FormSection title="Farm Details">
      <FormField label="Year" value={values.year} onChangeText={(value) => onChange('year', value)} keyboardType="number-pad" />
      <Text style={styles.label}>Season</Text><View style={styles.seasons}>{['Maha', 'Yala'].map((season) => <Pressable key={season} onPress={() => onChange('season', season)} style={[styles.season, values.season === season && styles.selected]}><Text style={[styles.seasonText, values.season === season && styles.selectedText]}>{season}</Text></Pressable>)}</View>
      <Selector label="District" value={values.district} options={districts} placeholder="Select district" onChange={(value) => onChange('district', value)} />
      <FormField label="Agro Ecological Zone" value={values.agro_ecological_zone} onChangeText={(value) => onChange('agro_ecological_zone', value)} placeholder="e.g. IL" autoCapitalize="characters" />
    </FormSection>
    <FormSection title="Weather Conditions">{WEATHER_FIELDS.map(numericField)}</FormSection>
    <FormSection title="Location">{LOCATION_FIELDS.map(numericField)}</FormSection>
    <FormSection title="Soil Conditions">{SOIL_FIELDS.map(numericField)}</FormSection>
  </>;
}

const styles = StyleSheet.create({
  label: { color: colors.text, fontSize: 14, fontWeight: '600', marginBottom: 7 }, seasons: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.md },
  season: { borderWidth: 1, borderColor: colors.border, borderRadius: 20, paddingHorizontal: 14, paddingVertical: 9 }, selected: { backgroundColor: colors.primary, borderColor: colors.primary },
  seasonText: { color: colors.textMuted }, selectedText: { color: colors.white, fontWeight: '700' },
});
