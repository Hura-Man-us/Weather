import React from 'react';
import { Cloud, Droplets, Wind, Eye, Gauge, Thermometer, Sun, Moon } from 'lucide-react';
import { useWeather } from '@/contexts/WeatherContext';
import { convertTemp, convertWindSpeed } from '@/lib/weatherService';
import { ErrorDisplay } from './ErrorDisplay';

export function CurrentWeather() {
  const { weatherData, settings, loading, error, getCurrentLocationWeather } = useWeather();

  if (loading) {
    return (
      <div className="glass-card p-8 space-y-6">
        <div className="h-24 bg-muted-foreground/10 rounded-lg skeleton-shimmer" />
        <div className="grid grid-cols-2 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-20 bg-muted-foreground/10 rounded-lg skeleton-shimmer" />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <ErrorDisplay
        error={error}
        title="Failed to Load Weather"
        onRetry={() => getCurrentLocationWeather()}
      />
    );
  }

  if (!weatherData) {
    return (
      <div className="glass-card p-8 text-center">
        <p className="text-muted-foreground">No weather data available</p>
      </div>
    );
  }

  const { current, location } = weatherData;
  const tempDisplay = settings.tempUnit === 'F' ? convertTemp(current.temp, true) : current.temp;
  const feelsLike = settings.tempUnit === 'F' ? convertTemp(current.feelsLike, true) : current.feelsLike;
  const windSpeed = convertWindSpeed(current.windSpeed, settings.windUnit);
  const windUnit = settings.windUnit === 'kmh' ? 'km/h' : settings.windUnit === 'mph' ? 'mph' : 'm/s';

  const weatherMetrics = [
    {
      icon: Droplets,
      label: 'Humidity',
      value: `${current.humidity}%`,
      color: 'text-blue-400',
    },
    {
      icon: Wind,
      label: 'Wind Speed',
      value: `${windSpeed} ${windUnit}`,
      color: 'text-cyan-400',
    },
    {
      icon: Eye,
      label: 'Visibility',
      value: `${current.visibility} km`,
      color: 'text-purple-400',
    },
    {
      icon: Gauge,
      label: 'Pressure',
      value: `${current.pressure} mb`,
      color: 'text-pink-400',
    },
    {
      icon: Thermometer,
      label: 'Dew Point',
      value: `${current.dewPoint}°${settings.tempUnit}`,
      color: 'text-indigo-400',
    },
    {
      icon: Sun,
      label: 'UV Index',
      value: `${current.uvIndex}`,
      color: 'text-yellow-400',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Main Weather Display */}
      <div className="glass-card p-8 md:p-12 hover-lift">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Temperature and Condition */}
          <div className="text-center md:text-left">
            <h2 className="font-heading text-lg text-muted-foreground mb-2">{location.name}</h2>
            <div className="flex items-start gap-4">
              <div className="text-7xl md:text-8xl font-display font-bold bg-gradient-to-br from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                {tempDisplay}°
              </div>
              <div className="text-5xl mt-2">{current.icon}</div>
            </div>
            <p className="text-xl text-muted-foreground mt-4">{current.condition}</p>
            <p className="text-sm text-muted-foreground/70 mt-2">
              Feels like {feelsLike}°{settings.tempUnit}
            </p>
          </div>

          {/* AQI and Cloud Cover */}
          {weatherData.aqi && (
            <div className="flex flex-col gap-4">
              <div className="glass-card-sm p-6 text-center">
                <p className="text-xs text-muted-foreground mb-2">Air Quality Index</p>
                <div className="text-4xl font-display font-bold text-accent mb-1">
                  {weatherData.aqi.aqi}
                </div>
                <p className={`text-sm font-semibold ${
                  weatherData.aqi.aqiLevel === 'Good' ? 'text-green-400' :
                  weatherData.aqi.aqiLevel === 'Fair' ? 'text-yellow-400' :
                  weatherData.aqi.aqiLevel === 'Moderate' ? 'text-orange-400' :
                  weatherData.aqi.aqiLevel === 'Poor' ? 'text-red-400' :
                  'text-red-600'
                }`}>
                  {weatherData.aqi.aqiLevel}
                </p>
              </div>
              <div className="glass-card-sm p-6 text-center">
                <p className="text-xs text-muted-foreground mb-2">Cloud Cover</p>
                <div className="text-4xl font-display font-bold text-accent">
                  {current.cloudCover}%
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Weather Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {weatherMetrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <div key={index} className="glass-card-sm p-4 hover-lift">
              <div className="flex items-start gap-3">
                <Icon className={`${metric.color} flex-shrink-0 mt-1`} size={20} />
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground mb-1">{metric.label}</p>
                  <p className="font-heading font-semibold text-sm truncate">{metric.value}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Sun Info */}
      {weatherData.forecast.daily[0] && (
        <div className="glass-card p-6 hover-lift">
          <h3 className="font-heading font-semibold mb-4 flex items-center gap-2">
            <Sun size={20} className="text-yellow-400" />
            Sun Information
          </h3>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Sunrise</p>
              <p className="font-display font-bold text-lg">{weatherData.forecast.daily[0].sunrise}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Sunset</p>
              <p className="font-display font-bold text-lg">{weatherData.forecast.daily[0].sunset}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
