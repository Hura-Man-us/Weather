import React from 'react';
import { Wind, AlertCircle } from 'lucide-react';
import { useWeather } from '@/contexts/WeatherContext';

export function AirQuality() {
  const { weatherData, loading } = useWeather();

  if (loading) {
    return (
      <div className="glass-card p-8">
        <div className="h-64 bg-muted-foreground/10 rounded-lg skeleton-shimmer" />
      </div>
    );
  }

  if (!weatherData?.aqi) {
    return (
      <div className="glass-card p-8 text-center">
        <p className="text-muted-foreground">Air quality data not available</p>
      </div>
    );
  }

  const { aqi } = weatherData;

  const aqiColor = {
    'Good': 'text-green-400',
    'Fair': 'text-yellow-400',
    'Moderate': 'text-orange-400',
    'Poor': 'text-red-400',
    'Very Poor': 'text-red-600',
  };

  const aqiBgColor = {
    'Good': 'bg-green-400/10',
    'Fair': 'bg-yellow-400/10',
    'Moderate': 'bg-orange-400/10',
    'Poor': 'bg-red-400/10',
    'Very Poor': 'bg-red-600/10',
  };

  const pollutants = [
    { name: 'PM2.5', value: aqi.pm25, unit: 'µg/m³', safe: 35 },
    { name: 'PM10', value: aqi.pm10, unit: 'µg/m³', safe: 50 },
    { name: 'O₃', value: aqi.o3, unit: 'ppb', safe: 70 },
    { name: 'NO₂', value: aqi.no2, unit: 'ppb', safe: 53 },
    { name: 'SO₂', value: aqi.so2, unit: 'ppb', safe: 35 },
    { name: 'CO', value: aqi.co, unit: 'ppm', safe: 9 },
  ];

  return (
    <div className="space-y-6">
      <h2 className="font-heading text-2xl font-bold">Air Quality Index</h2>

      {/* Main AQI Card */}
      <div className={`glass-card p-8 hover-lift ${aqiBgColor[aqi.aqiLevel]}`}>
        <div className="flex items-center gap-6">
          <div className="flex-shrink-0">
            <Wind className={`${aqiColor[aqi.aqiLevel]}`} size={48} />
          </div>
          <div className="flex-1">
            <div className="flex items-baseline gap-4">
              <div className="font-display text-5xl font-bold">{aqi.aqi}</div>
              <div className={`font-heading font-semibold text-2xl ${aqiColor[aqi.aqiLevel]}`}>
                {aqi.aqiLevel}
              </div>
            </div>
            <p className="text-muted-foreground mt-2">
              {aqi.aqiLevel === 'Good' && 'Air quality is satisfactory. Enjoy outdoor activities!'}
              {aqi.aqiLevel === 'Fair' && 'Air quality is acceptable. Sensitive groups may experience minor issues.'}
              {aqi.aqiLevel === 'Moderate' && 'Sensitive groups may experience health effects. Consider limiting outdoor activities.'}
              {aqi.aqiLevel === 'Poor' && 'Health alert. Everyone may begin to experience health effects.'}
              {aqi.aqiLevel === 'Very Poor' && 'Health warning. Avoid outdoor activities if possible.'}
            </p>
          </div>
        </div>
      </div>

      {/* Pollutants Grid */}
      <div>
        <h3 className="font-heading font-semibold text-lg mb-4">Pollutant Levels</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {pollutants.map((pollutant, index) => {
            const isHigh = pollutant.value > pollutant.safe;
            return (
              <div
                key={index}
                className={`glass-card-sm p-4 hover-lift ${
                  isHigh ? 'border-red-500/50' : 'border-green-500/50'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-heading font-semibold text-sm">{pollutant.name}</h4>
                  {isHigh && <AlertCircle size={16} className="text-red-400" />}
                </div>
                <div className="font-display font-bold text-lg mb-1">{pollutant.value}</div>
                <p className="text-xs text-muted-foreground mb-2">{pollutant.unit}</p>
                <div className="w-full bg-secondary/50 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all ${
                      isHigh ? 'bg-red-500' : 'bg-green-500'
                    }`}
                    style={{
                      width: `${Math.min((pollutant.value / (pollutant.safe * 2)) * 100, 100)}%`,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Health Recommendations */}
      <div className="glass-card p-6">
        <h3 className="font-heading font-semibold text-lg mb-4 flex items-center gap-2">
          <AlertCircle size={20} className="text-accent" />
          Health Recommendations
        </h3>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li className="flex gap-2">
            <span className="text-accent">•</span>
            <span>Wear an N95 mask if air quality is poor or very poor</span>
          </li>
          <li className="flex gap-2">
            <span className="text-accent">•</span>
            <span>Limit outdoor activities during high pollution periods</span>
          </li>
          <li className="flex gap-2">
            <span className="text-accent">•</span>
            <span>Use air purifiers indoors to improve air quality</span>
          </li>
          <li className="flex gap-2">
            <span className="text-accent">•</span>
            <span>Stay hydrated and avoid strenuous exercise outdoors</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
