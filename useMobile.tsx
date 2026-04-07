import React, { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';
import { useWeather } from '@/contexts/WeatherContext';
import { convertTemp } from '@/lib/weatherService';

export function TemperatureChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<Chart | null>(null);
  const { weatherData, settings, loading } = useWeather();

  useEffect(() => {
    if (!canvasRef.current || !weatherData?.forecast.daily || loading) return;

    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;

    // Destroy existing chart
    if (chartRef.current) {
      chartRef.current.destroy();
    }

    const dailyData = weatherData.forecast.daily.slice(0, 7);
    const labels = dailyData.map(day => day.date.split(',')[0]);
    const highTemps = dailyData.map(day =>
      settings.tempUnit === 'F' ? convertTemp(day.tempHigh, true) : day.tempHigh
    );
    const lowTemps = dailyData.map(day =>
      settings.tempUnit === 'F' ? convertTemp(day.tempLow, true) : day.tempLow
    );

    chartRef.current = new Chart(ctx, {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: `High (°${settings.tempUnit})`,
            data: highTemps,
            borderColor: '#FF6B6B',
            backgroundColor: 'rgba(255, 107, 107, 0.1)',
            fill: true,
            tension: 0.4,
            pointRadius: 5,
            pointBackgroundColor: '#FF6B6B',
            pointBorderColor: '#fff',
            pointBorderWidth: 2,
          },
          {
            label: `Low (°${settings.tempUnit})`,
            data: lowTemps,
            borderColor: '#4ECDC4',
            backgroundColor: 'rgba(78, 205, 196, 0.1)',
            fill: true,
            tension: 0.4,
            pointRadius: 5,
            pointBackgroundColor: '#4ECDC4',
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
            displayColors: true,
          },
        },
        scales: {
          y: {
            beginAtZero: false,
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
      <h3 className="font-heading font-semibold text-lg mb-4">Temperature Trend</h3>
      <canvas ref={canvasRef} />
    </div>
  );
}
