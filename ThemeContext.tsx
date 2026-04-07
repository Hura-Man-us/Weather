import React from 'react';
import { Calendar, AlertCircle } from 'lucide-react';

export function MonthlyView() {
  return (
    <div className="space-y-6">
      <h2 className="font-heading text-2xl font-bold">Monthly View</h2>
      <div className="glass-card p-12 text-center hover-lift">
        <Calendar size={48} className="mx-auto text-accent mb-4 opacity-50" />
        <h3 className="font-heading font-semibold text-lg mb-2">Monthly Forecast Coming Soon</h3>
        <p className="text-muted-foreground mb-4">
          Long-term weather trends and monthly climate patterns
        </p>
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-lg">
          <AlertCircle size={16} className="text-accent" />
          <span className="text-sm">Feature in development</span>
        </div>
      </div>
    </div>
  );
}
