
export type SensitivityLevel = 'low' | 'medium' | 'high';
export type CommuteMode = 'walk' | 'bike' | 'car' | 'publicTransport';
export type PlanType = 'free' | 'trial' | 'paid';
export type Language = 'en' | 'kk' | 'ru';

export interface UserProfile {
  id: string;
  name?: string;
  city: string;
  sensitivityLevel: SensitivityLevel;
  respiratoryConditions: string[];
  defaultCommuteMode: CommuteMode;
  alertThresholdAQI: number;
  alertThresholdPM25?: number;
  preferredUnits: 'standard' | 'metric';
  plan: PlanType;
  trialStartDate?: string;
  language?: Language;
}

export interface AirQualityReading {
  timestamp: string;
  city: string;
  aqi: number;
  pollutants: {
    pm25: number;
    pm10: number;
    o3: number;
    no2: number;
    so2: number;
    co: number;
  };
}

export interface ForecastEntry {
  timestamp: string;
  aqi: number;
  pm25?: number;
  pm10?: number;
}

export interface SymptomLog {
  id: string;
  date: string;
  severity: number;
  symptomType: 'breathlessness' | 'cough' | 'wheezing' | 'headache' | 'eyeIrritation' | 'other';
  triggers: string[];
  notes?: string;
}

export interface RouteOption {
  id: string;
  start: string;
  end: string;
  mode: 'walk' | 'bike' | 'car';
  distanceKm: number;
  durationMin: number;
  exposureScore: number;
  avgPM25AlongRoute?: number;
  explanation: string;
}
