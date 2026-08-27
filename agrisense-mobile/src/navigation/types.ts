import type { CropRecommendationItem } from '../types/api';

export type RootStackParamList = {
  MainTabs: undefined;
  Recommend: undefined;
  RecommendResults: { recommendations: CropRecommendationItem[] };
  Predict: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  History: undefined;
  Info: undefined;
};
