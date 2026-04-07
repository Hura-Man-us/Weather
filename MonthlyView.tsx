import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useWeather } from '@/contexts/WeatherContext';
import { convertTemp } from '@/lib/weatherService';

export function HourlyForecast() {
  const { weatherData, settings, loading } = useWeather();
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  if (loading) {
    return (
      <div className="glass-card p-8">
        <div className="h-32 bg-muted-foreground/10 rounded-lg skeleton-shimmer" />
      </div>
    );
  }

  if (!weatherData?.hourly) {
    return (
      <div className="glass-card p-8 text-center">
        <p className="text-muted-foreground">No hourly data available</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="font-heading text-2xl font-bold">Hourly Forecast</h2>
      <div className="glass-card p-6 relative">
        {/* Scroll Buttons */}
        <button
          onClick={() => scroll('left')}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-10 p-2 rounded-lg bg-accent/20 hover:bg-accent/40 transition-colors"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          onClick={() => scroll('right')}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-10 p-2 rounded-lg bg-accent/20 hover:bg-accent/40 transition-colors"
        >
          <ChevronRight size={20} />
        </button>

        {/* Scrollable Container */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scrollbar-hide px-12"
        >
          {weatherData.hourly.map((hour, index) => {
            const temp = settings.tempUnit === 'F' ? convertTemp(hour.temp, true) : hour.temp;
            const feelsLike = settings.tempUnit === 'F' ? convertTemp(hour.feelsLike, true) : hour.feelsLike;

            return (
              <div
                key={index}
                className="glass-card-sm p-4 min-w-max hover-lift text-center"
              >
                <p className="text-xs text-muted-foreground mb-2 font-semibold">{hour.time}</p>
                <div className="text-3xl mb-2">{hour.icon}</div>
                <p className="font-display font-bold text-lg mb-1">{temp}°</p>
                <p className="text-xs text-muted-foreground mb-3">Feels {feelsLike}°</p>
                <div className="border-t border-border/30 pt-2 space-y-1 text-xs">
                  <div className="flex justify-between gap-2">
                    <span className="text-muted-foreground">Humidity:</span>
                    <span className="font-semibold">{hour.humidity}%</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-muted-foreground">Precip:</span>
                    <span className="font-semibold">{hour.precipitation}mm</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Custom scrollbar hide style */}
      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
