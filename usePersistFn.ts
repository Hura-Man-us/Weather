import React from 'react';
import { Map, AlertCircle } from 'lucide-react';

export function WeatherMaps() {
  return (
    <div className="space-y-6">
      <h2 className="font-heading text-2xl font-bold">Weather Maps</h2>
      <div className="glass-card p-12 text-center hover-lift">
        <Map size={48} className="mx-auto text-accent mb-4 opacity-50" />
        <h3 className="font-heading font-semibold text-lg mb-2">Weather Maps Coming Soon</h3>
        <p className="text-muted-foreground mb-4">
          Interactive weather maps with radar, satellite, and precipitation layers
        </p>
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-lg">
          <AlertCircle size={16} className="text-accent" />
          <span className="text-sm">Feature in development</span>
        </div>
      </div>
    </div>
  );
}
