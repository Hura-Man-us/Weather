import React, { useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { LocationSearch } from '@/components/LocationSearch';
import { CurrentWeather } from '@/components/CurrentWeather';
import { ForecastCards } from '@/components/ForecastCards';
import { HourlyForecast } from '@/components/HourlyForecast';
import { AirQuality } from '@/components/AirQuality';
import { WeatherMaps } from '@/components/WeatherMaps';
import { MonthlyView } from '@/components/MonthlyView';
import { SettingsPanel } from '@/components/SettingsPanel';
import { useWeather } from '@/contexts/WeatherContext';
import { RefreshCw } from 'lucide-react';

export default function Home() {
  const [activeTab, setActiveTab] = useState('forecast');
  const { getCurrentLocationWeather, loading } = useWeather();

  const renderContent = () => {
    switch (activeTab) {
      case 'forecast':
        return (
          <div className="space-y-6">
            <CurrentWeather />
            <ForecastCards />
          </div>
        );
      case 'hourly':
        return <HourlyForecast />;
      case 'maps':
        return <WeatherMaps />;
      case 'monthly':
        return <MonthlyView />;
      case 'air-quality':
        return <AirQuality />;
      case 'settings':
        return <SettingsPanel />;
      default:
        return <CurrentWeather />;
    }
  };

  return (
    <div className="min-h-screen gradient-bg">
      {/* Sidebar */}
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Main Content */}
      <main className="lg:ml-64 min-h-screen">
        {/* Header */}
        <header className="sticky top-0 z-30 glass-card-sm backdrop-blur-xl border-b border-border/30 px-4 md:px-6 py-4">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <h1 className="font-display text-2xl md:text-3xl font-bold">WeatherFlow</h1>
              <p className="text-sm text-muted-foreground">Real-time weather forecasts</p>
            </div>
            <div className="flex items-center gap-3 w-full md:w-auto">
              <LocationSearch />
              <button
                onClick={getCurrentLocationWeather}
                disabled={loading}
                className="p-2 rounded-lg glass-card-sm hover:bg-accent/20 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                title="Refresh weather data"
              >
                <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
              </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto">
          {renderContent()}
        </div>

        {/* Footer */}
        <footer className="border-t border-border/30 px-4 md:px-6 py-6 text-center text-sm text-muted-foreground">
          <p>Weather data provided by Open-Meteo • © 2024 WeatherFlow</p>
        </footer>
      </main>
    </div>
  );
}
