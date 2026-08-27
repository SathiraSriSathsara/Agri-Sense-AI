import { API_BASE_URL, API_TIMEOUT_MS } from '../config/api';
import type {
  CropRecommendationRequest,
  CropRecommendationResponse,
  HealthResponse,
  MetadataResponse,
  YieldPredictionRequest,
  YieldPredictionResponse,
} from '../types/api';

type FastApiError = {
  detail?: unknown;
  message?: unknown;
};

function readableError(value: unknown): string | undefined {
  if (typeof value === 'string') return value;
  if (Array.isArray(value)) {
    const messages = value.map((item) => readableError(item)).filter(Boolean);
    return messages.length ? messages.join(', ') : undefined;
  }
  if (value && typeof value === 'object') {
    const error = value as Record<string, unknown>;
    if (typeof error.msg === 'string') return error.msg;
    if (typeof error.message === 'string') return error.message;
  }
  return undefined;
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), API_TIMEOUT_MS);

  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers: {
        Accept: 'application/json',
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...options.headers,
      },
      signal: controller.signal,
    });

    const text = await response.text();
    let data: unknown;

    try {
      data = text ? JSON.parse(text) : null;
    } catch {
      data = text;
    }

    if (!response.ok) {
      const apiError = data && typeof data === 'object' ? (data as FastApiError) : undefined;
      const message = readableError(apiError?.detail) ?? readableError(apiError?.message);
      throw new Error(message ?? `Request failed with status ${response.status}`);
    }

    return data as T;
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      throw new Error('The request timed out. Please check the API connection.');
    }
    if (error instanceof Error) throw error;
    throw new Error('Unable to connect to the AgriSense API.');
  } finally {
    clearTimeout(timeout);
  }
}

export function getHealth(): Promise<HealthResponse> {
  return request<HealthResponse>('/health');
}

export function getMetadata(): Promise<MetadataResponse> {
  return request<MetadataResponse>('/metadata');
}

export function predictYield(payload: YieldPredictionRequest): Promise<YieldPredictionResponse> {
  return request<YieldPredictionResponse>('/predict', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function recommendCrops(payload: CropRecommendationRequest): Promise<CropRecommendationResponse> {
  return request<CropRecommendationResponse>('/recommend-crops', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}
