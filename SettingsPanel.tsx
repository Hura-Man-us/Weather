import React, { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';
import { useWeather } from '@/contexts/WeatherContext';

export function HumidityChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<Chart | null>(null);
  const { weatherData, loading } = useWeather();

  useEffect(() => {
    if (!canvasRef.current || !weatherData?.forecast.daily || loading) return;

    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;

    if (chartRef.current) {
      chartRef.current.destroy();
    }

    const dailyData = weatherData.forecast.daily.slice(0, 7);
    const labels = dailyData.map(day => day.date.split(',')[0]);
    const humidity = dailyData.map(day => day.humidity);
    const precipitation = dailyData.map(day => day.precipitation);

    chartRef.current = new Chart(ctx, {
      type: 'bar',
      data: {
        labels,
        datasets: [
          {
            label: 'Humidity (%)',
            data: humidity,
            backgroundColor: 'rgba(59, 130, 246, 0.6)',
            borderColor: '#3B82F6',
            borderWidth: 2,
            borderRadius: 8,
          },
          {
            label: 'Precipitation (mm)',
            data: precipitation,
            backgroundColor: 'rgba(34, 197, 94, 0.6)',
            borderColor: '#22C55E',
            borderWidth: 2,
            borderRadius: 8,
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
  }, [weatherData, loading]);

  if (loading) {
    return (
      <div className="glass-card p-6">
        <div className="h-64 bg-muted-foreground/10 rounded-lg skeleton-shimmer" />
      </div>
    );
  }

  return (
    <div className="glass-card p-6 hover-lift">
      <h3 className="font-heading font-semibold text-lg mb-4">Humidity & Precipitation</h3>
      <canvas ref={canvasRef} />
    </div>
  );
}
