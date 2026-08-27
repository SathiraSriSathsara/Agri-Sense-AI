import type { CropRecommendationRequest, CropRecommendationResponse, YieldPredictionRequest } from './api';

export interface YieldPredictionHistory {
  id: string;
  type: 'yield_prediction';
  createdAt: string;
  input: YieldPredictionRequest;
  result: {
    predicted_yield_kg_ha: number;
    predicted_yield_tonnes_ha: number;
  };
}

export interface CropRecommendationHistory {
  id: string;
  type: 'crop_recommendation';
  createdAt: string;
  input: CropRecommendationRequest;
  result: CropRecommendationResponse;
}

export type HistoryRecord = YieldPredictionHistory | CropRecommendationHistory;
