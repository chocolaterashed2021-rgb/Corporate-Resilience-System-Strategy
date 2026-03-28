import React from 'react';
import { motion } from 'motion/react';
import { ShieldAlert, Users, Activity, Zap, Globe, FileText } from 'lucide-react';
import { UserInfo, UserRole, ResilienceMetrics, MetricDelta } from '../types';
import { DubaiCustomsCrisisMap } from './DubaiCustomsCrisisMap';
import { StrategicScenarioSimulator } from './StrategicScenarioSimulator';
import { SmartResponseEngine } from './SmartResponseEngine';
import { ResourceDeployment } from './ResourceDeployment';
import { RiskHeatmap } from './RiskHeatmap';
import { CustomsNoticesSection } from './CustomsNoticesSection';
import { ExchangeRatesWidget } from './ExchangeRatesWidget';

export const WarRoomDashboard = ({ 
  metrics,
  deltas,
  activeScenario, 
  setActiveScenario,
  onScenarioChange, 
  user 
}: { 
  metrics: ResilienceMetrics,
  deltas: MetricDelta,
  activeScenario: string | null, 
  setActiveScenario: (id: string | null) => void,
  onScenarioChange: (id: string | null) => void,
  user: UserInfo | null
}) => {
  return (
    <div className="space-y-6">
      {/* Critical Alerts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <DubaiCustomsCrisisMap activeScenario={activeScenario} />
        </div>
        <div className="space-y-6">
          <StrategicScenarioSimulator activeScenario={activeScenario} onScenarioChange={onScenarioChange} />
          <SmartResponseEngine activeScenario={activeScenario} role={user?.role || UserRole.DEPARTMENT_MANAGER} />
        </div>
      </div>

      {/* Operational Intelligence Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <ResourceDeployment isActive={!!activeScenario} />
        <RiskHeatmap />
        <CustomsNoticesSection />
        <ExchangeRatesWidget />
      </div>

      {/* Strategic Impact Analysis */}
      <div className="glass-card p-8 bg-dubai-navy/40 border-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-dubai-gold/5 blur-3xl rounded-full -mr-32 -mt-32" />
        <div className="relative z-10">
          <h3 className="text-sm font-black text-white uppercase tracking-widest mb-8 flex items-center gap-3">
            <Globe size={18} className="text-dubai-gold" /> تحليل الأثر الاستراتيجي الشامل
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'سلاسل التوريد', value: metrics.logistics, delta: deltas.logistics, icon: Activity },
              { label: 'الأمن الجمركي', value: metrics.customsResilience, delta: deltas.customsResilience, icon: ShieldAlert },
              { label: 'المرونة المالية', value: metrics.financial, delta: deltas.financial, icon: Zap },
              { label: 'سمعة المؤسسة', value: metrics.reputation, delta: deltas.reputation, icon: FileText },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-4 group hover:border-dubai-gold/50 transition-all">
                  <item.icon size={24} className={item.value < 40 ? 'text-red-400' : item.value < 70 ? 'text-orange-400' : 'text-dubai-gold'} />
                </div>
                <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">{item.label}</p>
                <div className="flex items-center justify-center gap-2">
                  <p className={`text-xl font-black ${item.value < 40 ? 'text-red-400' : item.value < 70 ? 'text-orange-400' : 'text-white'}`}>
                    {item.value}%
                  </p>
                  {item.delta !== 0 && (
                    <span className={`text-[8px] font-bold ${item.delta > 0 ? 'text-green-400' : 'text-red-400'}`}>
                      {item.delta > 0 ? '+' : ''}{item.delta}%
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
