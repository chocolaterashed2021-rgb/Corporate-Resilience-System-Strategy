import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { PieChart as PieChartIcon, ArrowUpRight } from 'lucide-react';

export const TradePulseWidget = ({ onClick }: { onClick: () => void }) => {
  const data = [
    { name: 'ذهب', value: 45, color: '#D4AF37' },
    { name: 'إلكترونيات', value: 32, color: '#3B82F6' },
    { name: 'سيارات', value: 28, color: '#EF4444' },
    { name: 'غذاء', value: 15, color: '#10B981' },
  ];

  return (
    <div 
      onClick={onClick}
      className="glass-card p-6 border-dubai-gold/20 bg-gradient-to-br from-dubai-navy/40 to-black/40 cursor-pointer hover:border-dubai-gold/50 transition-all group"
    >
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
          <PieChartIcon size={14} className="text-dubai-gold" /> نبض التجارة اللحظي
        </h3>
        <ArrowUpRight size={14} className="text-gray-500 group-hover:text-dubai-gold transition-colors" />
      </div>
      
      <div className="flex items-center gap-6">
        <div className="w-24 h-24">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                innerRadius={30}
                outerRadius={45}
                paddingAngle={2}
                dataKey="value"
                stroke="none"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex-1 space-y-2">
          {data.map((item, i) => (
            <div key={i} className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-[10px] font-bold text-gray-400">{item.name}</span>
              </div>
              <span className="text-[10px] font-black text-white">{item.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
