import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Bell, AlertTriangle, Info, Clock } from 'lucide-react';
import { StrategicAlert } from '../types';

export const SmartAlerts = () => {
  const [alerts, setAlerts] = useState<StrategicAlert[]>([
    { id: '1', type: 'critical', target: 'all', message: 'تنبيه: اضطراب في سلاسل التوريد العالمية نتيجة التوترات الجيوسياسية في مضيق هرمز.', timestamp: '14:00' },
    { id: '2', type: 'warning', target: 'top_management', message: 'تقرير: توقعات بانخفاض النمو التجاري العالمي بنسبة 0.5% في الربع القادم.', timestamp: '12:30' },
    { id: '3', type: 'info', target: 'centers', message: 'تحديث: تفعيل أنظمة الفحص الذكي الجديدة في مركز جبل علي.', timestamp: '10:15' },
    { id: '4', type: 'critical', target: 'departments', message: 'عاجل: رصد محاولة اختراق سيبراني تستهدف أنظمة التخليص الجمركي. يرجى تفعيل بروتوكول الحماية.', timestamp: '09:45' },
  ]);

  const getTargetLabel = (target: string) => {
    switch (target) {
      case 'top_management': return 'الإدارة العليا';
      case 'departments': return 'الإدارات';
      case 'centers': return 'المراكز الجمركية';
      case 'all': return 'الجميع';
      default: return target;
    }
  };

  return (
    <div className="glass-card p-6 bg-dubai-navy/50 border-dubai-gold/20 shadow-[0_0_30px_rgba(0,0,0,0.3)]">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-dubai-gold/10 flex items-center justify-center border border-dubai-gold/30">
            <Bell size={20} className="text-dubai-gold animate-swing" />
          </div>
          <div>
            <h3 className="text-sm font-black text-white uppercase tracking-widest">مركز التنبيهات الذكية</h3>
            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-tighter">Smart Strategic Alerts</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-dubai-gold/10 text-dubai-gold text-[10px] font-black border border-dubai-gold/20">
            {alerts.length} تنبيهات نشطة
          </span>
        </div>
      </div>

      <div className="space-y-4">
        {alerts.map((alert) => (
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            key={alert.id} 
            className={`p-5 rounded-2xl border-l-4 flex gap-5 items-start transition-all hover:scale-[1.01] ${
              alert.type === 'critical' ? 'bg-red-500/10 border-red-500/30 border-l-red-500 shadow-[0_0_15px_rgba(239,68,68,0.1)]' : 
              alert.type === 'warning' ? 'bg-orange-500/10 border-orange-500/30 border-l-orange-500' : 
              'bg-blue-500/10 border-blue-500/30 border-l-blue-500'
            }`}
          >
            <div className={`p-3 rounded-2xl shrink-0 ${
              alert.type === 'critical' ? 'bg-red-500/20 text-red-500 shadow-[0_0_10px_rgba(239,68,68,0.3)]' : 
              alert.type === 'warning' ? 'bg-orange-500/20 text-orange-500' : 
              'bg-blue-500/20 text-blue-500'
            }`}>
              {alert.type === 'critical' ? <AlertTriangle size={20} className="animate-pulse" /> : <Info size={20} />}
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-center mb-2">
                <div className="flex items-center gap-2">
                  <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded ${
                    alert.type === 'critical' ? 'bg-red-500/20 text-red-400' : 
                    alert.type === 'warning' ? 'bg-orange-500/20 text-orange-400' : 
                    'bg-blue-500/20 text-blue-400'
                  }`}>
                    {alert.type}
                  </span>
                  <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">
                    المستهدف: {getTargetLabel(alert.target)}
                  </span>
                </div>
                <span className="text-[10px] font-mono text-gray-500 flex items-center gap-1.5">
                  <Clock size={10} />
                  {alert.timestamp}
                </span>
              </div>
              <p className="text-sm text-gray-200 leading-relaxed font-medium">{alert.message}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
