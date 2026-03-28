import React from 'react';
import { motion } from 'motion/react';
import { Skeleton } from './Skeleton';

export const ValueDisplay = ({ value, delta = 0, suffix = "%", className = "", loading = false }: { value: number, delta?: number, suffix?: string, className?: string, loading?: boolean }) => {
  if (loading) {
    return (
      <div className="flex flex-col items-end">
        <Skeleton className="h-8 w-16 mb-1" />
        <span className="text-[8px] text-dubai-gold animate-pulse uppercase tracking-tighter">Updating...</span>
      </div>
    );
  }
  return (
    <div className="flex flex-col items-end">
      <motion.span
        key={value}
        initial={{ opacity: 0.5, scale: 1.1, color: '#fff' }}
        animate={{ opacity: 1, scale: 1, color: 'inherit' }}
        transition={{ duration: 0.5 }}
        className={`data-value ${className}`}
      >
        {value}{suffix}
      </motion.span>
      {delta !== 0 && (
        <motion.span 
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className={`text-[10px] font-bold font-mono ${delta > 0 ? 'text-green-400' : 'text-red-400'}`}
        >
          {delta > 0 ? '▲' : '▼'} {Math.abs(delta)}%
        </motion.span>
      )}
    </div>
  );
};
