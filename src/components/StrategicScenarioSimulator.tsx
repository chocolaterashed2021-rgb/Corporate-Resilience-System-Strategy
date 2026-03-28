import React from 'react';
import { motion } from 'motion/react';
import { Play, ShieldAlert, Globe, Activity, FileText, Zap } from 'lucide-react';

export const StrategicScenarioSimulator = ({ 
  activeScenario, 
  onScenarioChange 
}: { 
  activeScenario: string | null, 
  onScenarioChange: (id: string | null) => void 
}) => {
  const scenarios = [
    { id: 'hormuz', name: 'إغلاق مضيق هرمز', icon: ShieldAlert, color: 'text-red-400', impact: 'تأثير حرج على سلاسل التوريد البحرية' },
    { id: 'cyber', name: 'هجوم سيبراني شامل', icon: Zap, color: 'text-purple-400', impact: 'توقف الأنظمة الجمركية والربط الإلكتروني' },
    { id: 'pandemic', name: 'وباء عالمي جديد', icon: Activity, color: 'text-emerald-400', impact: 'قيود على حركة المسافرين والشحن الجوي' },
    { id: 'weather', name: 'ظروف جوية قاهرة', icon: Globe, color: 'text-blue-400', impact: 'تعطل العمليات في الموانئ والمطارات' },
    { id: 'policy_change', name: 'تغيير سياسات تجارية', icon: FileText, color: 'text-dubai-gold', impact: 'تعديلات فورية في التعرفة والإجراءات' },
  ];

  return (
    <div className="glass-card p-6 bg-dubai-navy/40 border-white/5">
      <h3 className="text-xs font-black text-white uppercase tracking-widest mb-6 flex items-center gap-2">
        <Play size={14} className="text-dubai-gold" /> محاكي السيناريوهات الاستراتيجية
      </h3>
      <div className="space-y-3">
        {scenarios.map((s) => (
          <button
            key={s.id}
            onClick={() => onScenarioChange(activeScenario === s.id ? null : s.id)}
            className={`w-full p-4 rounded-2xl border transition-all text-right group relative overflow-hidden ${
              activeScenario === s.id 
                ? 'bg-dubai-gold/20 border-dubai-gold shadow-[0_0_20px_rgba(212,175,55,0.2)]' 
                : 'bg-white/5 border-white/5 hover:bg-white/10'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <s.icon size={18} className={activeScenario === s.id ? 'text-dubai-gold' : 'text-gray-500'} />
              <span className={`text-xs font-black ${activeScenario === s.id ? 'text-white' : 'text-gray-400'}`}>
                {s.name}
              </span>
            </div>
            <p className={`text-[10px] leading-relaxed ${activeScenario === s.id ? 'text-dubai-gold' : 'text-gray-600'}`}>
              {s.impact}
            </p>
            {activeScenario === s.id && (
              <motion.div 
                layoutId="scenario-active"
                className="absolute left-0 top-0 bottom-0 w-1 bg-dubai-gold"
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
};
