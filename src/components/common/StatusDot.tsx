import React from 'react';

export const StatusDot = ({ color }: { color: 'green' | 'yellow' | 'red' | 'blue' }) => {
  const colors = {
    green: 'bg-[#2E7D32] shadow-[0_0_10px_#2E7D32]',
    yellow: 'bg-[#FBC02D] shadow-[0_0_10px_#FBC02D]',
    red: 'bg-[#D32F2F] shadow-[0_0_10px_#D32F2F]',
    blue: 'bg-[#1976D2] shadow-[0_0_10px_#1976D2]',
  };
  return <span className={`w-2.5 h-2.5 rounded-full inline-block ml-1.5 ${colors[color]}`} />;
};
