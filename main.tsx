/**
 * Weather Data Types
 * Comprehensive type definitions for weather API responses and application state
 */

export interface WeatherData {
  current: CurrentWeather;
  forecast: ForecastData;
  hourly: HourlyForecast[];
  location: Location;
  aqi?: AirQualityData;
}

export interface CurrentWeather {
  temp: number;
  feelsLike: number;
  condition: string;
  conditionCode: number;
  icon: string;
  humidity: number;
  windSpeed: number;
  windDirection: number;
  visibility: number;
  pressure: number;
  dewPoint: number;
  uvIndex: number;
  cloudCover: number;
  precipitation?: number;
}

export interface ForecastData {
  daily: DailyForecast[];
  alerts?: WeatherAlert[];
}

export interface DailyForecast {
  date: string;
  tempHigh: number;
  tempLow: number;
  condition: string;
  conditionCode: number;
  icon: string;
  precipitation: number;
  humidity: number;
  windSpeed: number;
  uvIndex: number;
  sunrise: string;
  sunset: string;
  moonPhase?: number;
}

export interface HourlyForecast {
  time: string;
  temp: number;
  condition: string;
  conditionCode: number;
  icon: string;
  precipitation: number;
  humidity: number;
  windSpeed: number;
  feelsLike: number;
}

export interface Location {
  name: string;
  region: string;
  country: string;
  lat: number;
  lon: number;
  timezone: string;
  localtime: string;
}

export interface AirQualityData {
  aqi: number;
  aqiLevel: 'Good' | 'Fair' | 'Moderate' | 'Poor' | 'Very Poor';
  pm25: number;
  pm10: number;
  o3: number;
  no2: number;
  so2: number;
  co: number;
}

export interface WeatherAlert {
  title: string;
  description: string;
  severity: 'low' | 'moderate' | 'high' | 'severe';
  startTime: string;
  endTime: string;
}

export interface SavedLocation {
  id: string;
  name: string;
  lat: number;
  lon: number;
  isFavorite: boolean;
  addedAt: number;
}

export interface AppSettings {
  tempUnit: 'C' | 'F';
  windUnit: 'kmh' | 'mph' | 'ms';
  theme: 'light' | 'dark' | 'auto';
  notifications: boolean;
  defaultLocation?: SavedLocation;
}

export interface SearchResult {
  id: string;
  name: string;
  region: string;
  country: string;
  lat: number;
  lon: number;
}

export interface ChartDataPoint {
  time: string;
  value: number;
  label?: string;
}

export interface WeatherIconMap {
  [key: number]: {
    day: string;
    night: string;
    description: string;
  };
}
