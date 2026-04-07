import React, { useState, useRef, useEffect } from 'react';
import { Search, MapPin, Loader2, X } from 'lucide-react';
import { useWeather } from '@/contexts/WeatherContext';
import { searchLocations } from '@/lib/weatherService';
import type { SearchResult } from '@/lib/types';

export function LocationSearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const { fetchWeather, addSavedLocation, setCurrentLocation } = useWeather();

  // Search locations
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      setIsLoading(true);
      const searchResults = await searchLocations(query);
      setResults(searchResults);
      setIsLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  // Close on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectLocation = async (result: SearchResult) => {
    // Fetch weather for selected location
    await fetchWeather(result.lat, result.lon);

    // Add to saved locations
    const locationName = result.region
      ? `${result.name}, ${result.region}`
      : `${result.name}, ${result.country}`;
    const newLocation = {
      id: result.id,
      name: locationName,
      lat: result.lat,
      lon: result.lon,
      isFavorite: false,
      addedAt: Date.now(),
    };

    addSavedLocation(newLocation);
    setCurrentLocation(newLocation);

    // Clear search
    setQuery('');
    setResults([]);
    setIsOpen(false);
  };

  return (
    <div ref={searchRef} className="relative w-full max-w-md">
      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
        <input
          type="text"
          placeholder="Search locations..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          className="w-full pl-10 pr-10 py-2 glass-card-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-accent transition-all"
        />
        {query && (
          <button
            onClick={() => {
              setQuery('');
              setResults([]);
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-secondary/50 rounded transition-colors"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Results Dropdown */}
      {isOpen && (query || results.length > 0) && (
        <div className="absolute top-full left-0 right-0 mt-2 glass-card rounded-lg shadow-xl z-50 max-h-96 overflow-y-auto">
          {isLoading ? (
            <div className="p-4 flex items-center justify-center gap-2 text-muted-foreground">
              <Loader2 size={16} className="animate-spin" />
              <span>Searching...</span>
            </div>
          ) : results.length > 0 ? (
            <div className="divide-y divide-border/30">
              {results.map((result) => (
                <button
                  key={result.id}
                  onClick={() => handleSelectLocation(result)}
                  className="w-full text-left px-4 py-3 hover:bg-accent/10 transition-colors flex items-start gap-3"
                >
                  <MapPin size={16} className="text-accent mt-0.5 flex-shrink-0" />
                  <div className="min-w-0">
                    <p className="font-heading font-semibold text-sm">{result.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {result.region && `${result.region}, `}
                      {result.country}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          ) : query ? (
            <div className="p-4 text-center text-muted-foreground text-sm">
              No locations found for "{query}"
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
