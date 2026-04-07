import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface ErrorDisplayProps {
  error: string;
  onRetry?: () => void;
  title?: string;
}

export function ErrorDisplay({ error, onRetry, title = 'Error' }: ErrorDisplayProps) {
  return (
    <div className="glass-card p-8 border-red-500/30 bg-red-500/5">
      <div className="flex items-start gap-4">
        <AlertCircle className="text-red-400 flex-shrink-0 mt-1" size={24} />
        <div className="flex-1">
          <h3 className="font-heading font-semibold text-lg text-red-400 mb-2">{title}</h3>
          <p className="text-muted-foreground mb-4">{error}</p>
          {onRetry && (
            <button
              onClick={onRetry}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-400 font-heading font-semibold transition-colors"
            >
              <RefreshCw size={16} />
              Try Again
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
