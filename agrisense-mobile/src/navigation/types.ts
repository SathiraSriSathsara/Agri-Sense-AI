import type { CropRecommendationItem } from '../types/api';

export type RootStackParamList = {
  MainTabs: undefined;
  Recommend: undefined;
  RecommendResults: { recommendations: CropRecommendationItem[] };
  Predict: undefined;
  YieldResult: { yieldKgHa: number; crop: string; category: string; district: string; season: string };
};

export type MainTabParamList = {
  Home: undefined;
  History: undefined;
  Info: undefined;
};
