import React from 'react';
import { motion } from 'motion/react';

export const InsafLogo = ({ className = "" }: { className?: string }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    className={`relative ${className}`}
  >
    <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
      <motion.circle 
        cx="50" cy="50" r="45" 
        stroke="var(--color-dubai-gold)" 
        strokeWidth="1" 
        strokeDasharray="5 5"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      <motion.circle 
        cx="50" cy="50" r="38" 
        stroke="var(--color-dubai-gold)" 
        strokeWidth="0.5" 
        opacity="0.3"
      />
      <path d="M35 50 L50 35 L65 50 L50 65 Z" fill="var(--color-dubai-gold)" fillOpacity="0.1" stroke="var(--color-dubai-gold)" strokeWidth="2" />
      <text x="50" y="55" textAnchor="middle" fill="var(--color-dubai-gold)" fontSize="14" fontWeight="900" fontFamily="Tajawal">مرونة</text>
    </svg>
    <motion.div 
      animate={{ opacity: [0.2, 0.5, 0.2] }}
      transition={{ duration: 2, repeat: Infinity }}
      className="absolute inset-0 bg-dubai-gold/20 blur-2xl rounded-full -z-10"
    />
  </motion.div>
);
