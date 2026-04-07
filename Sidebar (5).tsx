import React from 'react';

export function LoadingSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Main weather card skeleton */}
      <div className="glass-card p-8 md:p-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex-1">
            <div className="h-8 bg-muted-foreground/10 rounded w-1/3 mb-4" />
            <div className="h-24 bg-muted-foreground/10 rounded w-2/3 mb-4" />
            <div className="h-6 bg-muted-foreground/10 rounded w-1/2" />
          </div>
          <div className="flex flex-col gap-4 w-full md:w-auto">
            <div className="h-24 bg-muted-foreground/10 rounded w-32" />
            <div className="h-24 bg-muted-foreground/10 rounded w-32" />
          </div>
        </div>
      </div>

      {/* Forecast cards skeleton */}
      <div>
        <div className="h-8 bg-muted-foreground/10 rounded w-1/4 mb-6" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="glass-card p-4 h-48 bg-muted-foreground/5" />
          ))}
        </div>
      </div>

      {/* Charts skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-6 h-80 bg-muted-foreground/5" />
        <div className="glass-card p-6 h-80 bg-muted-foreground/5" />
      </div>
    </div>
  );
}

export function ForecastCardSkeleton() {
  return (
    <div className="glass-card p-4 animate-pulse">
      <div className="h-6 bg-muted-foreground/10 rounded mb-3" />
      <div className="h-12 bg-muted-foreground/10 rounded mb-3" />
      <div className="h-20 bg-muted-foreground/10 rounded" />
    </div>
  );
}

export function ChartSkeleton() {
  return (
    <div className="glass-card p-6 animate-pulse">
      <div className="h-6 bg-muted-foreground/10 rounded mb-4 w-1/3" />
      <div className="h-64 bg-muted-foreground/10 rounded" />
    </div>
  );
}
