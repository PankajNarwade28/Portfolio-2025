import React from "react";

const variants = {
  default: "border-transparent bg-primary text-primary-foreground",
  secondary: "border-transparent bg-secondary text-secondary-foreground",
  destructive: "border-transparent bg-destructive text-destructive-foreground",
  outline: "border-border text-foreground",
  success:
    "border-emerald-600/25 bg-emerald-600/10 text-emerald-700 dark:text-emerald-300",
};

export const Badge = ({ className = "", variant = "default", ...props }) => (
  <span
    className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium transition-colors ${variants[variant]} ${className}`.trim()}
    {...props}
  />
);
