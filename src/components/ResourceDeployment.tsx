import React from 'react';
import { Users } from 'lucide-react';

export const ResourceDeployment = ({ isActive }: { isActive: boolean }) => {
  const resources = [
    { name: 'مفتشين جمركيين', count: isActive ? 150 : 120, location: 'ميناء جبل علي', status: isActive ? 'deployment' : 'normal' },
    { name: 'أنظمة فحص ذكية', count: isActive ? 12 : 8, location: 'مطار دبي الدولي', status: isActive ? 'deployment' : 'normal' },
    { name: 'وحدات K9', count: isActive ? 25 : 20, location: 'المنافذ البرية', status: isActive ? 'deployment' : 'normal' },
  ];

  return (
    <div className="glass-card p-6 bg-dubai-navy/40 border-white/5">
      <h3 className="text-xs font-black text-white uppercase tracking-widest mb-6 flex items-center gap-2">
        <Users size={14} className="text-dubai-gold" /> توزيع الموارد الاستراتيجي
      </h3>
      <div className="space-y-4">
        {resources.map((r, i) => (
          <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
            <div className="flex items-center gap-4">
              <div className={`w-2 h-2 rounded-full ${isActive ? 'bg-dubai-gold animate-pulse' : 'bg-gray-600'}`} />
              <div>
                <p className="text-xs font-bold text-white">{r.name}</p>
                <p className="text-[10px] text-gray-500">{r.location}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-black text-dubai-gold">{r.count}</p>
              {isActive && (
                <p className="text-[9px] font-black text-green-400 uppercase tracking-tighter">+ تعزيز نشط</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
