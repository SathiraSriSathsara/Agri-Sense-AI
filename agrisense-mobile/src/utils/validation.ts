import type { CropRecommendationRequest } from '../types/api';

export type GrowingConditionValues = Record<keyof CropRecommendationRequest, string>;

const TEXT_KEYS: Array<keyof GrowingConditionValues> = ['season', 'district', 'agro_ecological_zone'];

export function validateGrowingConditions(values: GrowingConditionValues): string[] {
  if (Object.values(values).some((value) => !value.trim())) return ['Please complete all fields before submitting.'];
  const n = Object.fromEntries(Object.entries(values).map(([key, value]) => [key, Number(value)])) as Record<keyof GrowingConditionValues, number>;
  const numericKeys = (Object.keys(values) as Array<keyof GrowingConditionValues>).filter((key) => !TEXT_KEYS.includes(key));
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

export function toRecommendationPayload(values: GrowingConditionValues): CropRecommendationRequest {
  return Object.fromEntries(Object.entries(values).map(([key, value]) => [key, TEXT_KEYS.includes(key as keyof GrowingConditionValues) ? value.trim() : Number(value)])) as unknown as CropRecommendationRequest;
}
