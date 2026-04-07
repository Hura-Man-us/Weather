import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { WeatherData, SavedLocation, AppSettings } from '@/lib/types';
import { getWeatherData, getCurrentLocation } from '@/lib/weatherService';

interface WeatherContextType {
  weatherData: WeatherData | null;
  loading: boolean;
  error: string | null;
  settings: AppSettings;
  savedLocations: SavedLocation[];
  currentLocation: SavedLocation | null;
  
  // Actions
  fetchWeather: (lat: number, lon: number) => Promise<void>;
  updateSettings: (settings: Partial<AppSettings>) => void;
  addSavedLocation: (location: SavedLocation) => void;
  removeSavedLocation: (id: string) => void;
  toggleFavorite: (id: string) => void;
  setCurrentLocation: (location: SavedLocation | null) => void;
  getCurrentLocationWeather: () => Promise<void>;
}

const WeatherContext = createContext<WeatherContextType | undefined>(undefined);

export function WeatherProvider({ children }: { children: React.ReactNode }) {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentLocation, setCurrentLocation] = useState<SavedLocation | null>(null);
  
  const [settings, setSettingsState] = useState<AppSettings>(() => {
    const saved = localStorage.getItem('weatherSettings');
    return saved ? JSON.parse(saved) : {
      tempUnit: 'C',
      windUnit: 'kmh',
      theme: 'dark',
      notifications: true,
    };
  });

  const [savedLocations, setSavedLocations] = useState<SavedLocation[]>(() => {
    const saved = localStorage.getItem('savedLocations');
    return saved ? JSON.parse(saved) : [];
  });

  // Fetch weather data
  const fetchWeather = useCallback(async (lat: number, lon: number) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getWeatherData(lat, lon);
      setWeatherData(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch weather data');
    } finally {
      setLoading(false);
    }
  }, []);

  // Get current location and fetch weather
  const getCurrentLocationWeather = useCallback(async () => {
    try {
      const { lat, lon } = await getCurrentLocation();
      await fetchWeather(lat, lon);
      
      // Set as current location
      setCurrentLocation({
        id: `current-${Date.now()}`,
        name: 'Current Location',
        lat,
        lon,
        isFavorite: false,
        addedAt: Date.now(),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to get current location');
    }
  }, [fetchWeather]);

  // Update settings
  const updateSettings = useCallback((newSettings: Partial<AppSettings>) => {
    setSettingsState(prev => {
      const updated = { ...prev, ...newSettings };
      localStorage.setItem('weatherSettings', JSON.stringify(updated));
      return updated;
    });
  }, []);

  // Add saved location
  const addSavedLocation = useCallback((location: SavedLocation) => {
    setSavedLocations(prev => {
      const updated = [...prev, location];
      localStorage.setItem('savedLocations', JSON.stringify(updated));
      return updated;
    });
  }, []);

  // Remove saved location
  const removeSavedLocation = useCallback((id: string) => {
    setSavedLocations(prev => {
      const updated = prev.filter(loc => loc.id !== id);
      localStorage.setItem('savedLocations', JSON.stringify(updated));
      return updated;
    });
  }, []);

  // Toggle favorite
  const toggleFavorite = useCallback((id: string) => {
    setSavedLocations(prev => {
      const updated = prev.map(loc =>
        loc.id === id ? { ...loc, isFavorite: !loc.isFavorite } : loc
      );
      localStorage.setItem('savedLocations', JSON.stringify(updated));
      return updated;
    });
  }, []);

  // Initialize with current location on mount
  useEffect(() => {
    getCurrentLocationWeather();
  }, [getCurrentLocationWeather]);

  const value: WeatherContextType = {
    weatherData,
    loading,
    error,
    settings,
    savedLocations,
    currentLocation,
    fetchWeather,
    updateSettings,
    addSavedLocation,
    removeSavedLocation,
    toggleFavorite,
    setCurrentLocation,
    getCurrentLocationWeather,
  };

  return (
    <WeatherContext.Provider value={value}>
      {children}
    </WeatherContext.Provider>
  );
}

export function useWeather() {
  const context = useContext(WeatherContext);
  if (!context) {
    throw new Error('useWeather must be used within WeatherProvider');
  }
  return context;
}
