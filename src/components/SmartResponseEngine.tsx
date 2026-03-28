import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Zap, ShieldCheck, AlertCircle, Clock, CheckCircle2 } from 'lucide-react';
import { UserRole } from '../types';

export const SmartResponseEngine = ({ activeScenario, role }: { activeScenario: string | null, role: UserRole }) => {
  const responses = [
    { id: '1', title: 'تفعيل بروتوكول الطوارئ (المستوى 2)', status: 'active', priority: 'critical', time: '02:45' },
    { id: '2', title: 'إعادة توجيه الشحنات البحرية لميناء راشد', status: 'pending', priority: 'high', time: '05:12' },
    { id: '3', title: 'تعزيز الرقابة على الشحنات الجوية', status: 'completed', priority: 'medium', time: '08:30' },
  ];

  return (
    <div className="glass-card p-6 bg-dubai-navy/40 border-white/5">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
          <Zap size={14} className="text-dubai-gold" /> محرك الاستجابة الذكي (AI)
        </h3>
        <span className="text-[9px] font-black text-dubai-gold bg-dubai-gold/10 px-2 py-0.5 rounded-full border border-dubai-gold/20">
          {role === UserRole.EXECUTIVE ? 'صلاحيات تنفيذية' : 'صلاحيات إشرافية'}
        </span>
      </div>

      <AnimatePresence mode="wait">
        {!activeScenario ? (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-12 text-center"
          >
            <ShieldCheck size={40} className="text-gray-700 mb-4" />
            <p className="text-xs font-bold text-gray-500">لا توجد سيناريوهات نشطة حالياً</p>
            <p className="text-[10px] text-gray-600 mt-2">النظام في وضع المراقبة الاعتيادي</p>
          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            <div className="p-4 rounded-2xl bg-dubai-gold/10 border border-dubai-gold/20 mb-6">
              <div className="flex items-center gap-3 mb-2">
                <AlertCircle size={16} className="text-dubai-gold" />
                <span className="text-xs font-black text-white uppercase tracking-widest">توصيات الذكاء الاصطناعي</span>
              </div>
              <p className="text-[11px] font-bold text-dubai-gold leading-relaxed">
                بناءً على سيناريو {activeScenario === 'hormuz' ? 'إغلاق مضيق هرمز' : activeScenario === 'cyber' ? 'الهجوم السيبراني' : 'الأزمة الحالية'}، يوصي النظام بالإجراءات التالية لضمان استمرارية الأعمال:
              </p>
            </div>

            <div className="space-y-3">
              {responses.map((r) => (
                <div key={r.id} className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all group">
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center gap-2">
                      {r.status === 'completed' ? <CheckCircle2 size={14} className="text-green-400" /> : <Clock size={14} className="text-dubai-gold animate-pulse" />}
                      <span className="text-[11px] font-black text-white">{r.title}</span>
                    </div>
                    <span className={`text-[8px] font-black px-2 py-0.5 rounded-full ${
                      r.priority === 'critical' ? 'bg-red-500 text-white' : 
                      r.priority === 'high' ? 'bg-orange-500/20 text-orange-400' : 'bg-blue-500/20 text-blue-400'
                    }`}>
                      {r.priority === 'critical' ? 'حرج' : r.priority === 'high' ? 'عالي' : 'متوسط'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center mt-3">
                    <span className="text-[10px] text-gray-500 font-mono">ETA: {r.time}</span>
                    <button className="text-[10px] font-black text-dubai-gold hover:text-white transition-colors uppercase tracking-widest">
                      {r.status === 'completed' ? 'تم التنفيذ' : 'تنفيذ الإجراء'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
