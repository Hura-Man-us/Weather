import React, { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';
import { useWeather } from '@/contexts/WeatherContext';
import { convertWindSpeed } from '@/lib/weatherService';

export function WindChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<Chart | null>(null);
  const { weatherData, settings, loading } = useWeather();

  useEffect(() => {
    if (!canvasRef.current || !weatherData?.forecast.daily || loading) return;

    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;

    if (chartRef.current) {
      chartRef.current.destroy();
    }

    const dailyData = weatherData.forecast.daily.slice(0, 7);
    const labels = dailyData.map(day => day.date.split(',')[0]);
    const windSpeeds = dailyData.map(day =>
      convertWindSpeed(day.windSpeed, settings.windUnit)
    );

    const windUnit = settings.windUnit === 'kmh' ? 'km/h' : settings.windUnit === 'mph' ? 'mph' : 'm/s';

    chartRef.current = new Chart(ctx, {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: `Wind Speed (${windUnit})`,
            data: windSpeeds,
            borderColor: '#F59E0B',
            backgroundColor: 'rgba(245, 158, 11, 0.1)',
            fill: true,
            tension: 0.4,
            pointRadius: 5,
            pointBackgroundColor: '#F59E0B',
            pointBorderColor: '#fff',
            pointBorderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            labels: {
              color: '#E0E7FF',
              font: { size: 12, weight: 'bold' as any },
              usePointStyle: true,
              padding: 15,
            },
          },
          tooltip: {
            backgroundColor: 'rgba(15, 23, 42, 0.8)',
            titleColor: '#E0E7FF',
            bodyColor: '#E0E7FF',
            borderColor: '#4F46E5',
            borderWidth: 1,
            padding: 10,
          },
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: {
              color: 'rgba(255, 255, 255, 0.1)',
              display: true,
            } as any,
            ticks: {
              color: '#A0AEC0',
              font: { size: 11 },
            },
          },
          x: {
            grid: {
              display: false,
            },
            ticks: {
              color: '#A0AEC0',
              font: { size: 11 },
            },
          },
        },
      },
    });

    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
      }
    };
  }, [weatherData, settings, loading]);

  if (loading) {
    return (
      <div className="glass-card p-6">
        <div className="h-64 bg-muted-foreground/10 rounded-lg skeleton-shimmer" />
      </div>
    );
  }

  return (
    <div className="glass-card p-6 hover-lift">
      <h3 className="font-heading font-semibold text-lg mb-4">Wind Speed</h3>
      <canvas ref={canvasRef} />
    </div>
  );
}
