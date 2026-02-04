
import { AirQualityReading, ForecastEntry, RouteOption, SymptomLog } from './types';

export const getMockCurrentAQI = (city: string): AirQualityReading => ({
  timestamp: new Date().toISOString(),
  city: city || 'Almaty',
  aqi: 145,
  pollutants: {
    pm25: 55.4,
    pm10: 88.2,
    o3: 0.04,
    no2: 0.02,
    so2: 0.01,
    co: 0.8,
  }
});

export const getMockForecast = (hours: number): ForecastEntry[] => {
  return Array.from({ length: hours }, (_, i) => ({
    timestamp: new Date(Date.now() + i * 3600000).toISOString(),
    aqi: Math.floor(70 + Math.random() * 100),
    pm25: 20 + Math.random() * 60,
  }));
};

export const MOCK_SYMPTOMS: SymptomLog[] = [
  { id: '1', date: '2023-10-25', severity: 4, symptomType: 'cough', triggers: ['outdoor'] },
  { id: '2', date: '2023-10-26', severity: 7, symptomType: 'breathlessness', triggers: ['exercise'] },
];

export const MOCK_ROUTES: RouteOption[] = [
  {
    id: 'r1',
    start: 'Home',
    end: 'Work',
    mode: 'bike',
    distanceKm: 4.2,
    durationMin: 15,
    exposureScore: 82,
    explanation: 'Fastest route, but high exposure near main road.'
  },
  {
    id: 'r2',
    start: 'Home',
    end: 'Work',
    mode: 'bike',
    distanceKm: 5.1,
    durationMin: 22,
    exposureScore: 35,
    explanation: 'Cleaner route through park, adds 7 mins.'
  }
];
