import React from 'react';
import { motion } from 'motion/react';
import { AlertTriangle, Zap, ShieldAlert, Activity } from 'lucide-react';

export const CrisisTicker = () => {
  const alerts = [
    { id: 1, text: "تنبيه: إغلاق مؤقت لمسار الشحن رقم 4 في ميناء جبل علي لإجراءات أمنية طارئة", type: "critical", icon: ShieldAlert },
    { id: 2, text: "تحديث: استعادة 95% من الخدمات الإلكترونية بعد الهجوم السيبراني المحدود", type: "warning", icon: Zap },
    { id: 3, text: "إشعار: زيادة في حجم الشحنات القادمة من شرق آسيا بنسبة 15% خلال 24 ساعة", type: "info", icon: Activity },
    { id: 4, text: "عاجل: تفعيل بروتوكول التعاون المشترك مع موانئ أبوظبي لضمان استمرارية الأعمال", type: "critical", icon: AlertTriangle },
  ];

  return (
    <div className="bg-red-600/90 backdrop-blur-xl border-b border-red-500/50 py-2 overflow-hidden relative z-[100] shadow-[0_4px_20px_rgba(220,38,38,0.3)]">
      <div className="max-w-7xl mx-auto px-4 flex items-center gap-6">
        <div className="flex items-center gap-2 shrink-0 bg-white/20 px-3 py-1 rounded-full border border-white/30">
          <ShieldAlert size={14} className="text-white animate-pulse" />
          <span className="text-[10px] font-black text-white uppercase tracking-widest whitespace-nowrap">بث الأزمات الحي</span>
        </div>
        <div className="flex-1 overflow-hidden relative h-5 flex items-center">
          <motion.div 
            animate={{ x: ["100%", "-100%"] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="absolute whitespace-nowrap flex gap-12 items-center"
          >
            {alerts.map((alert) => (
              <div key={alert.id} className="flex items-center gap-3">
                <alert.icon size={12} className="text-white/80" />
                <span className="text-[11px] font-bold text-white tracking-tight">{alert.text}</span>
                <div className="w-1.5 h-1.5 rounded-full bg-white/30" />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};
