import React from 'react';
import { Moon, Sun, Thermometer, Wind, Bell } from 'lucide-react';
import { useWeather } from '@/contexts/WeatherContext';
import { useTheme } from '@/contexts/ThemeContext';

export function SettingsPanel() {
  const { settings, updateSettings } = useWeather();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="space-y-6">
      <h2 className="font-heading text-2xl font-bold">Settings</h2>

      {/* Temperature Unit */}
      <div className="glass-card p-6 hover-lift">
        <div className="flex items-center gap-3 mb-4">
          <Thermometer className="text-orange-400" size={24} />
          <h3 className="font-heading font-semibold">Temperature Unit</h3>
        </div>
        <div className="flex gap-3">
          {['C', 'F'].map((unit) => (
            <button
              key={unit}
              onClick={() => updateSettings({ tempUnit: unit as 'C' | 'F' })}
              className={`px-6 py-2 rounded-lg font-heading font-semibold transition-all ${
                settings.tempUnit === unit
                  ? 'bg-accent text-accent-foreground shadow-lg'
                  : 'bg-secondary/50 hover:bg-secondary'
              }`}
            >
              °{unit}
            </button>
          ))}
        </div>
      </div>

      {/* Wind Speed Unit */}
      <div className="glass-card p-6 hover-lift">
        <div className="flex items-center gap-3 mb-4">
          <Wind className="text-cyan-400" size={24} />
          <h3 className="font-heading font-semibold">Wind Speed Unit</h3>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[
            { value: 'kmh', label: 'km/h' },
            { value: 'mph', label: 'mph' },
            { value: 'ms', label: 'm/s' },
          ].map(({ value, label }) => (
            <button
              key={value}
              onClick={() => updateSettings({ windUnit: value as 'kmh' | 'mph' | 'ms' })}
              className={`px-4 py-2 rounded-lg font-heading font-semibold text-sm transition-all ${
                settings.windUnit === value
                  ? 'bg-accent text-accent-foreground shadow-lg'
                  : 'bg-secondary/50 hover:bg-secondary'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Theme */}
      <div className="glass-card p-6 hover-lift">
        <div className="flex items-center gap-3 mb-4">
          {theme === 'dark' ? (
            <Moon className="text-purple-400" size={24} />
          ) : (
            <Sun className="text-yellow-400" size={24} />
          )}
          <h3 className="font-heading font-semibold">Theme</h3>
        </div>
        <button
          onClick={toggleTheme}
          className="w-full px-6 py-3 rounded-lg font-heading font-semibold bg-secondary/50 hover:bg-secondary transition-all flex items-center justify-between"
        >
          <span>Current: {theme === 'dark' ? 'Dark' : 'Light'}</span>
          {theme === 'dark' ? <Moon size={20} /> : <Sun size={20} />}
        </button>
      </div>

      {/* Notifications */}
      <div className="glass-card p-6 hover-lift">
        <div className="flex items-center gap-3 mb-4">
          <Bell className="text-blue-400" size={24} />
          <h3 className="font-heading font-semibold">Notifications</h3>
        </div>
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={settings.notifications}
            onChange={(e) => updateSettings({ notifications: e.target.checked })}
            className="w-4 h-4 rounded"
          />
          <span className="text-sm">Enable weather alerts</span>
        </label>
      </div>

      {/* About */}
      <div className="glass-card p-6">
        <h3 className="font-heading font-semibold mb-3">About</h3>
        <div className="space-y-2 text-sm text-muted-foreground">
          <p>WeatherFlow v1.0</p>
          <p>Real-time weather forecasts powered by Open-Meteo</p>
          <p className="pt-2">© 2024 WeatherFlow. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}
