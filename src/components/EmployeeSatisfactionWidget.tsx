import React from 'react';
import { motion } from 'motion/react';
import { Users, ArrowUpRight, TrendingUp, TrendingDown } from 'lucide-react';

export const EmployeeSatisfactionWidget = ({ onClick }: { onClick: () => void }) => {
  const overallSatisfaction = 82;
  const trend = +3.5;

  return (
    <div 
      onClick={onClick}
      className="glass-card p-6 border-dubai-gold/20 bg-gradient-to-br from-dubai-navy/40 to-black/40 cursor-pointer hover:border-dubai-gold/50 transition-all group"
    >
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
          <Users size={14} className="text-dubai-gold" /> رضا الموظفين - المراكز
        </h3>
        <ArrowUpRight size={14} className="text-gray-500 group-hover:text-dubai-gold transition-colors" />
      </div>

      <div className="flex items-end justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className={`text-3xl font-black ${overallSatisfaction >= 85 ? 'text-emerald-500' : overallSatisfaction >= 70 ? 'text-yellow-500' : 'text-red-500'}`}>
              {overallSatisfaction}%
            </span>
            <div className={`flex items-center text-[10px] font-bold ${trend >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
              {trend >= 0 ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
              {Math.abs(trend)}%
            </div>
          </div>
          <p className="text-[10px] text-gray-500 font-bold uppercase tracking-tighter">مؤشر الرضا العام (ESI)</p>
        </div>
        
        <div className="flex gap-1 items-end h-12">
          {[40, 65, 45, 80, 55, 90, 82].map((h, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${h}%` }}
              className={`w-1.5 rounded-full ${i === 6 ? 'bg-dubai-gold' : 'bg-white/10'}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
