import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Activity } from 'lucide-react';
import * as d3 from 'd3';

export const RiskHeatmap = () => {
  const [regions, setRegions] = useState([
    { name: 'جبل علي', risk: 85, trend: 'up' },
    { name: 'مطار دبي', risk: 42, trend: 'stable' },
    { name: 'المنافذ البرية', risk: 68, trend: 'down' },
    { name: 'المنطقة الحرة', risk: 30, trend: 'stable' },
  ]);

  const getRiskColor = (risk: number) => {
    const scale = d3.scaleLinear<string>()
      .domain([0, 50, 100])
      .range(['#10b981', '#f97316', '#ef4444']);
    return scale(risk);
  };

  useEffect(() => {
    const fetchRiskData = async () => {
      try {
        // Simulated real-time API fetch for risk data
        const response = await new Promise<any[]>((resolve) => {
          setTimeout(() => {
            resolve([
              { name: 'جبل علي', risk: Math.floor(Math.random() * 30) + 70 },
              { name: 'مطار دبي', risk: Math.floor(Math.random() * 40) + 30 },
              { name: 'المنافذ البرية', risk: Math.floor(Math.random() * 40) + 50 },
              { name: 'المنطقة الحرة', risk: Math.floor(Math.random() * 30) + 10 },
            ]);
          }, 800);
        });

        setRegions(prev => response.map(newItem => {
          const oldItem = prev.find(p => p.name === newItem.name);
          let trend: 'up' | 'down' | 'stable' = 'stable';
          if (oldItem) {
            if (newItem.risk > oldItem.risk) trend = 'up';
            else if (newItem.risk < oldItem.risk) trend = 'down';
          }
          return { ...newItem, trend };
        }));
      } catch (error) {
        console.error("Error fetching risk data:", error);
      }
    };

    fetchRiskData();
    const interval = setInterval(fetchRiskData, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass-card p-6 bg-dubai-navy/40 border-white/5">
      <h3 className="text-xs font-black text-white uppercase tracking-widest mb-6 flex items-center gap-2">
        <Activity size={14} className="text-dubai-gold" /> خارطة المخاطر التشغيلية
      </h3>
      <div className="grid grid-cols-2 gap-4">
        {regions.map((r, i) => {
          const baseColor = getRiskColor(r.risk);
          const darkerColor = d3.rgb(baseColor).darker(2).toString();
          
          return (
            <div key={i} className="relative group">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/5 relative overflow-hidden h-full">
                <motion.div 
                  initial={false}
                  animate={{ 
                    background: `linear-gradient(to bottom right, ${baseColor}, ${darkerColor})` 
                  }}
                  transition={{ duration: 1.5, ease: "easeInOut" }}
                  className="absolute inset-0 opacity-20 group-hover:opacity-40"
                />
              <div className="relative z-10">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[10px] font-bold text-gray-400">{r.name}</span>
                  <span className={`text-[10px] font-black ${r.trend === 'up' ? 'text-red-400' : r.trend === 'down' ? 'text-emerald-400' : 'text-gray-500'}`}>
                    {r.trend === 'up' ? '▲' : r.trend === 'down' ? '▼' : '●'}
                  </span>
                </div>
                <div className="flex items-end gap-2">
                  <span className="text-xl font-black text-white">{r.risk}%</span>
                  <span className="text-[8px] text-gray-500 uppercase mb-1">Risk</span>
                </div>
              </div>
            </div>
            {/* Tooltip */}
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-dubai-navy/95 backdrop-blur-md text-white px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap pointer-events-none z-50 border border-white/10 shadow-2xl flex items-center gap-2 transform scale-95 group-hover:scale-100">
              <span className="text-xs font-bold">{r.name}</span>
              <div className="w-px h-3 bg-white/20" />
              <span className={`text-xs font-black ${
                r.risk > 70 ? 'text-red-400' : 
                r.risk > 40 ? 'text-orange-400' : 
                'text-emerald-400'
              }`}>{r.risk}%</span>
            </div>
          </div>
          );
        })}
      </div>
    </div>
  );
};
