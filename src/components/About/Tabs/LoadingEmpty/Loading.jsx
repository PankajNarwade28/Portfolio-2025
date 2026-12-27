import React from 'react';

const Loading = ({ message = "Synchronizing Data..." }) => {
  return (
    <div className="min-h-[600px] w-full flex flex-col items-center justify-center space-y-6 bg-card text-card-foreground rounded-[2.5rem] border border-border transition-all duration-500">
      {/* Themed Spinner Core */}
      <div className="relative flex items-center justify-center">
        {/* Outer Rotating Ring */}
        <div className="w-20 h-20 border-4 border-primary/10 border-t-primary rounded-full animate-spin" />
        
        {/* Inner Pulsing Orb */}
        <div className="absolute w-10 h-10 bg-primary/20 rounded-full animate-pulse blur-sm" />
        <div className="absolute w-4 h-4 bg-primary rounded-full shadow-[0_0_15px_hsl(var(--primary))]" />
      </div>
      
      <div className="space-y-2 text-center">
        <span className="text-primary font-black uppercase tracking-[0.4em] text-[10px] block animate-pulse">
          Live Connection
        </span>
        <h2 className="text-muted-foreground font-bold text-lg tracking-tight">
          {message}
        </h2>
      </div>
    </div>
  );
};

export default Loading;