import React from 'react';
import { motion } from 'motion/react';
import { Telescope, TrendingUp, AlertTriangle } from 'lucide-react';

export const SectionFuturePredictions = () => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="space-y-8"
  >
    <div className="glass-card p-8 bg-gradient-to-r from-dubai-navy to-dubai-purple/30 border-dubai-gold/20 overflow-hidden relative">
      <div className="absolute inset-0 ai-grid opacity-20" />
      <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
        <div className="w-32 h-32 rounded-3xl bg-dubai-gold/10 border border-dubai-gold/30 flex items-center justify-center shrink-0">
          <Telescope className="text-dubai-gold w-16 h-16" />
        </div>
        <div>
          <h2 className="text-3xl font-black text-white mb-4 font-display">محرك الاستشراف المستقبلي</h2>
          <p className="text-gray-300 text-lg leading-relaxed">
            باستخدام خوارزميات التعلم العميق، نقوم بتحليل أكثر من 500 متغير عالمي للتنبؤ بحجم التجارة، المخاطر المحتملة، وفرص النمو خلال الـ 24 شهراً القادمة.
          </p>
        </div>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="glass-card p-6">
        <h3 className="text-sm font-black text-white mb-6 flex items-center gap-2 uppercase tracking-widest">
          <TrendingUp size={16} className="text-green-400" /> توقعات حجم التجارة (2025-2026)
        </h3>
        <div className="h-64 bg-white/5 rounded-2xl border border-white/10 flex items-center justify-center overflow-hidden relative">
          <div className="absolute inset-0 flex items-end px-4 pb-4 gap-2">
            {[40, 60, 45, 80, 55, 90, 70, 85, 65, 95, 75, 100].map((h, i) => (
              <motion.div 
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ delay: i * 0.1 }}
                className="flex-1 bg-gradient-to-t from-dubai-gold/20 to-dubai-gold rounded-t-lg"
              />
            ))}
          </div>
          <p className="text-[10px] font-black text-dubai-gold/40 uppercase tracking-[4px] rotate-90">Forecast Model Alpha</p>
        </div>
      </div>

      <div className="glass-card p-6">
        <h3 className="text-sm font-black text-white mb-6 flex items-center gap-2 uppercase tracking-widest">
          <AlertTriangle size={16} className="text-yellow-400" /> مصفوفة المخاطر المتوقعة
        </h3>
        <div className="space-y-4">
          {[
            { risk: 'تقلبات أسعار الوقود العالمي', prob: '85%', impact: 'عالي', color: 'text-red-400' },
            { risk: 'اضطرابات سلاسل التوريد (آسيا)', prob: '60%', impact: 'متوسط', color: 'text-yellow-400' },
            { risk: 'تغيرات في قوانين التجارة الدولية', prob: '45%', impact: 'منخفض', color: 'text-blue-400' },
            { risk: 'هجمات سيبرانية على الموانئ', prob: '30%', impact: 'حرج', color: 'text-red-600' },
          ].map((r, i) => (
            <div key={i} className="p-4 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-between">
              <div>
                <h4 className="text-xs font-black text-white">{r.risk}</h4>
                <p className="text-[9px] text-gray-500 mt-1">احتمالية: {r.prob}</p>
              </div>
              <div className={`text-[10px] font-black uppercase tracking-tighter ${r.color}`}>
                تأثير {r.impact}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </motion.div>
);
