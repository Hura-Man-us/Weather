import React, { useState } from 'react';
import { Cloud, Map, Clock, Calendar, Wind, Settings, Menu, X, MapPin, Heart } from 'lucide-react';
import { useWeather } from '@/contexts/WeatherContext';
import type { SavedLocation } from '@/lib/types';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { savedLocations, currentLocation, setCurrentLocation, fetchWeather } = useWeather();

  const navItems = [
    { id: 'forecast', label: 'Forecast', icon: Cloud, description: '7-day forecast' },
    { id: 'maps', label: 'Maps', icon: Map, description: 'Weather maps' },
    { id: 'hourly', label: 'Hourly', icon: Clock, description: 'Hourly timeline' },
    { id: 'monthly', label: 'Monthly', icon: Calendar, description: 'Monthly view' },
    { id: 'air-quality', label: 'Air Quality', icon: Wind, description: 'AQI & pollutants' },
    { id: 'settings', label: 'Settings', icon: Settings, description: 'Preferences' },
  ];

  const handleLocationSelect = (location: SavedLocation) => {
    setCurrentLocation(location);
    fetchWeather(location.lat, location.lon);
    setIsOpen(false);
  };

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 lg:hidden p-2 rounded-lg glass-card-sm hover:bg-accent/20 transition-colors"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen w-64 glass-card-sm border-r border-border/50 z-40 lg:z-0 transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        } flex flex-col overflow-y-auto`}
      >
        {/* Logo/Header */}
        <div className="p-6 border-b border-border/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center">
              <Cloud size={24} className="text-white" />
            </div>
            <div>
              <h1 className="font-display text-lg font-bold">WeatherFlow</h1>
              <p className="text-xs text-muted-foreground">Real-time forecasts</p>
            </div>
          </div>
        </div>

        {/* Current Location */}
        {currentLocation && (
          <div className="p-4 border-b border-border/30">
            <div className="flex items-center gap-2 text-sm mb-1">
              <MapPin size={16} className="text-accent" />
              <span className="text-muted-foreground">Current</span>
            </div>
            <p className="font-heading text-sm font-semibold truncate">{currentLocation.name}</p>
          </div>
        )}

        {/* Navigation Items */}
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onTabChange(item.id);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  isActive
                    ? 'bg-accent text-accent-foreground shadow-lg'
                    : 'text-foreground hover:bg-secondary/50 hover-lift'
                }`}
              >
                <Icon size={20} />
                <div className="text-left">
                  <div className="font-heading text-sm font-semibold">{item.label}</div>
                  <div className="text-xs opacity-70">{item.description}</div>
                </div>
              </button>
            );
          })}
        </nav>

        {/* Saved Locations */}
        {savedLocations.length > 0 && (
          <div className="border-t border-border/30 p-4">
            <h3 className="font-heading text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-wider">
              Saved Locations
            </h3>
            <div className="space-y-2">
              {savedLocations.slice(0, 5).map(location => (
                <button
                  key={location.id}
                  onClick={() => handleLocationSelect(location)}
                  className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all ${
                    currentLocation?.id === location.id
                      ? 'bg-accent/20 text-accent-foreground'
                      : 'hover:bg-secondary/30'
                  }`}
                >
                  <MapPin size={14} />
                  <span className="truncate flex-1 text-left">{location.name}</span>
                  {location.isFavorite && <Heart size={12} className="text-red-500 fill-red-500" />}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="border-t border-border/30 p-4 text-xs text-muted-foreground">
          <p>Data from Open-Meteo</p>
          <p className="mt-1">© 2024 WeatherFlow</p>
        </div>
      </aside>

      {/* Main content offset */}
      <div className="hidden lg:block w-64" />
    </>
  );
}
