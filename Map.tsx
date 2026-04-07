import React from 'react';
import { useWeather } from '@/contexts/WeatherContext';
import { convertTemp } from '@/lib/weatherService';
import { TemperatureChart } from './TemperatureChart';
import { HumidityChart } from './HumidityChart';
import { WindChart } from './WindChart';

export function ForecastCards() {
  const { weatherData, settings, loading } = useWeather();

  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(7)].map((_, i) => (
          <div key={i} className="h-24 bg-muted-foreground/10 rounded-lg skeleton-shimmer" />
        ))}
      </div>
    );
  }

  if (!weatherData?.forecast.daily) {
    return (
      <div className="glass-card p-8 text-center">
        <p className="text-muted-foreground">No forecast data available</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="font-heading text-2xl font-bold mb-6">7-Day Forecast</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {weatherData.forecast.daily.map((day, index) => {
          const high = settings.tempUnit === 'F' ? convertTemp(day.tempHigh, true) : day.tempHigh;
          const low = settings.tempUnit === 'F' ? convertTemp(day.tempLow, true) : day.tempLow;

          return (
            <div
              key={index}
              className="glass-card p-4 hover-lift flex flex-col items-center text-center"
            >
              <p className="font-heading font-semibold text-sm mb-3">{day.date}</p>
              <div className="text-4xl mb-3">{day.icon}</div>
              <p className="text-xs text-muted-foreground mb-3 h-8">{day.condition}</p>
              <div className="flex gap-4 mb-3 w-full justify-center">
                <div>
                  <p className="text-xs text-muted-foreground">High</p>
                  <p className="font-display font-bold text-lg">{high}°</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Low</p>
                  <p className="font-display font-bold text-lg">{low}°</p>
                </div>
              </div>
              <div className="w-full border-t border-border/30 pt-3 space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Humidity:</span>
                  <span className="font-semibold">{day.humidity}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Wind:</span>
                  <span className="font-semibold">{day.windSpeed} km/h</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Precip:</span>
                  <span className="font-semibold">{day.precipitation} mm</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <TemperatureChart />
        <HumidityChart />
      </div>
      <WindChart />
    </div>
  );
}
