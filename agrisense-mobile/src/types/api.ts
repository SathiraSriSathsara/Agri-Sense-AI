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
  crop: string;
  district: string;
  season: string;
  [feature: string]: string | number;
}

export interface YieldPredictionResponse {
  success: boolean;
  predicted_yield?: number;
  unit?: string;
  [key: string]: unknown;
}

export interface CropRecommendationRequest {
  district: string;
  season: string;
  [feature: string]: string | number;
}

export interface CropRecommendationItem {
  crop: string;
  score?: number;
  predicted_yield?: number;
  [key: string]: unknown;
}

export interface CropRecommendationResponse {
  success: boolean;
  recommendations: CropRecommendationItem[];
  [key: string]: unknown;
}
