export type MetadataSummary = {
  crops?: number;
  districts?: number;
  categories?: number;
  total_crops?: number;
  total_districts?: number;
  total_categories?: number;
  [key: string]: number | string | undefined;
};

export interface MetadataResponse {
  success: boolean;
  summary: MetadataSummary;
  seasons: string[];
  districts: string[];
  categories: string[];
  crops: string[];
  agro_ecological_zones: string[];
  crops_by_category: Record<string, string[]>;
}

export interface HealthResponse {
  success?: boolean;
  status?: string;
  message?: string;
  [key: string]: unknown;
}

export interface YieldPredictionRequest {
  year: number;
  season: string;
  district: string;
  crop: string;
  category: string;
  weather_days: number;
  rainfall_total_mm: number;
  rainfall_mean_mm: number;
  rainy_days: number;
  heavy_rain_days: number;
  longest_dry_spell_days: number;
  temp_mean_c: number;
  temp_max_c: number;
  temp_min_c: number;
  humidity_mean_pct: number;
  solar_radiation_mean: number;
  latitude: number;
  longitude: number;
  elevation_m: number;
  agro_ecological_zone: string;
  soil_ph: number;
  soil_total_n_g_kg: number;
  soil_organic_carbon_g_kg: number;
  soil_clay_pct: number;
  soil_sand_pct: number;
  soil_silt_pct: number;
}

export interface YieldPredictionResponse {
  success: boolean;
  predicted_yield?: number;
  predicted_yield_kg_ha?: number;
  expected_yield?: number;
  expected_yield_kg_ha?: number;
  unit?: string;
  [key: string]: unknown;
}

export interface CropRecommendationRequest {
  year: number;
  season: string;
  district: string;
  weather_days: number;
  rainfall_total_mm: number;
  rainfall_mean_mm: number;
  rainy_days: number;
  heavy_rain_days: number;
  longest_dry_spell_days: number;
  temp_mean_c: number;
  temp_max_c: number;
  temp_min_c: number;
  humidity_mean_pct: number;
  solar_radiation_mean: number;
  latitude: number;
  longitude: number;
  elevation_m: number;
  agro_ecological_zone: string;
  soil_ph: number;
  soil_total_n_g_kg: number;
  soil_organic_carbon_g_kg: number;
  soil_clay_pct: number;
  soil_sand_pct: number;
  soil_silt_pct: number;
}

export interface CropRecommendationItem {
  crop?: string;
  crop_name?: string;
  category?: string;
  score?: number;
  predicted_yield?: number;
  expected_yield?: number;
  expected_yield_kg_ha?: number;
  expected_yield_tonnes_ha?: number;
  [key: string]: unknown;
}

export interface CropRecommendationResponse {
  success: boolean;
  recommendations: CropRecommendationItem[];
  [key: string]: unknown;
}
