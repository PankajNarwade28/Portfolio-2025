import React from 'react';
import { Button } from '../../../ui/button';

const Empty = ({ 
  title = "Data Stream Offline", 
  description = "The requested information could not be retrieved from the database.", 
  onRetry 
}) => {
  return (
    <div className="min-h-[600px] w-full flex flex-col items-center justify-center bg-card text-card-foreground rounded-[2.5rem] border border-border p-10 text-center shadow-2xl">
      {/* Visual Indicator */}
      <div className="mb-8 relative">
        <div className="w-24 h-24 rounded-[2rem] bg-muted flex items-center justify-center border border-border rotate-12 group-hover:rotate-0 transition-transform duration-500">
          <span className="text-4xl filter grayscale opacity-40">📂</span>
        </div>
        {/* Decorative Glow */}
        <div className="absolute -inset-4 bg-primary/5 blur-2xl rounded-full -z-10" />
      </div>

      <div className="max-w-sm space-y-3">
        <h2 className="text-primary text-2xl font-black tracking-tight uppercase">
          {title}
        </h2>
        <p className="text-muted-foreground text-sm font-medium leading-relaxed italic">
          "{description}"
        </p>
      </div>
      
      {onRetry && (
        <Button
          variant="outline"
          onClick={onRetry}
          className="mt-10 h-12 px-10 rounded-2xl border-primary/50 text-primary text-[10px] font-black uppercase tracking-[0.2em] hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 active:scale-95 shadow-lg shadow-primary/5"
        >
          Re-establish Link
        </Button>
      )}
    </div>
  );
};

export default Empty;