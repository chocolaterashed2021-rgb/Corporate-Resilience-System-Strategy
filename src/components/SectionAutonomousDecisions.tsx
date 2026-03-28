import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Brain, Zap, TrendingUp, CheckCircle2, History, Clock, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

interface SectionAutonomousDecisionsProps {
  addNotification: (event: any) => void;
}

export const SectionAutonomousDecisions = ({ addNotification }: SectionAutonomousDecisionsProps) => {
  const [decisions, setDecisions] = useState([
    { id: 1, title: 'تحويل مسار الشحنات البحرية', description: 'يوصى بتحويل 12% من الشحنات المتجهة إلى ميناء جبل علي إلى ميناء راشد لتخفيف الضغط.', confidence: 94, impact: 'تقليل المخاطر بنسبة 34%، زيادة سرعة التخليص بـ 15 دقيقة', status: 'pending' },
    { id: 2, title: 'تفعيل التفتيش الذكي المعزز', description: 'بناءً على أنماط المخاطر الحالية، يوصى بتفعيل خوارزمية X-Ray 2.0 للشحنات القادمة من شرق آسيا.', confidence: 88, impact: 'زيادة دقة الكشف بـ 22%، تقليل زمن التفتيش اليدوي بـ 40%', status: 'pending' },
    { id: 3, title: 'إعادة توزيع الكوادر الميدانية', description: 'نقص متوقع في مطار دبي مبنى 3 خلال 4 ساعات. يوصى بنقل 15 مفتشاً من المراكز البرية.', confidence: 91, impact: 'ضمان استمرارية العمل بنسبة 100%، تجنب تكدس المسافرين', status: 'pending' },
  ]);

  const [logs, setLogs] = useState<any[]>([
    { 
      id: 101, 
      title: 'تعديل مسارات الشحن الجوي', 
      time: '09:45 AM', 
      date: '2026-03-27', 
      result: 'تحسين الكفاءة بنسبة 12%', 
      status: 'Success' 
    },
    { 
      id: 102, 
      title: 'تخصيص موارد إضافية لمركز جبل علي', 
      time: '08:30 AM', 
      date: '2026-03-27', 
      result: 'تقليل وقت الانتظار بمقدار 20 دقيقة', 
      status: 'Success' 
    }
  ]);

  useEffect(() => {
    // Trigger notifications for high confidence decisions
    decisions.forEach(decision => {
      if (decision.confidence > 90 && decision.status === 'pending') {
        addNotification({
          name: `قرار تلقائي عالي الثقة: ${decision.title}`,
          impact: decision.impact,
          riskLevel: 'High'
        });
      }
    });
  }, []);

  const handleExecute = (id: number) => {
    const decision = decisions.find(d => d.id === id);
    if (decision) {
      setDecisions(prev => prev.map(d => d.id === id ? { ...d, status: 'executed' } : d));
      
      const newLog = {
        id: Date.now(),
        title: decision.title,
        time: new Date().toLocaleTimeString('ar-AE', { hour: '2-digit', minute: '2-digit', hour12: true }),
        date: new Date().toISOString().split('T')[0],
        result: 'تم تحقيق الأثر المتوقع بنجاح',
        status: 'Success'
      };
      
      setLogs(prev => [newLog, ...prev]);
      
      toast.success(`تم تنفيذ القرار: ${decision.title}`, {
        description: 'تم تحديث سجل العمليات التلقائية بنجاح.',
        className: 'bg-dubai-navy border-dubai-gold/20 text-white font-bold'
      });
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-black text-white flex items-center gap-3">
          <Brain className="text-dubai-gold" /> نظام القرار التلقائي الذكي (Autonomous Decision Engine)
        </h2>
        <div className="bg-dubai-gold/10 px-4 py-2 rounded-full border border-dubai-gold/20">
          <span className="text-xs font-black text-dubai-gold uppercase tracking-widest">AI Autonomous Mode: Active</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {decisions.map((decision) => (
          <div key={decision.id} className="glass-card p-6 border-white/5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-dubai-gold/5 blur-3xl rounded-full -mr-16 -mt-16 group-hover:bg-dubai-gold/10 transition-all" />
            
            <div className="flex justify-between items-start mb-4 relative z-10">
              <div className="p-3 bg-dubai-gold/10 rounded-2xl border border-dubai-gold/20">
                <Zap className="text-dubai-gold w-6 h-6" />
              </div>
              <div className="text-right">
                <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Confidence Score</p>
                <p className="text-2xl font-black text-dubai-gold">{decision.confidence}%</p>
              </div>
            </div>

            <h3 className="text-lg font-black text-white mb-2 relative z-10">{decision.title}</h3>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed relative z-10">{decision.description}</p>

            <div className="bg-white/5 rounded-2xl p-4 mb-6 border border-white/10 relative z-10">
              <p className="text-[10px] font-black text-dubai-gold uppercase tracking-widest mb-2 flex items-center gap-2">
                <TrendingUp size={12} /> الأثر المتوقع (Expected Impact)
              </p>
              <p className="text-xs text-white font-bold leading-relaxed">{decision.impact}</p>
            </div>

            <button 
              onClick={() => handleExecute(decision.id)}
              disabled={decision.status === 'executed'}
              className={`w-full py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${
                decision.status === 'executed' 
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 cursor-default' 
                  : 'bg-dubai-gold text-dubai-navy hover:scale-[1.02] shadow-lg shadow-dubai-gold/20'
              }`}
            >
              {decision.status === 'executed' ? (
                <>
                  <CheckCircle2 size={16} /> تم التنفيذ بنجاح
                </>
              ) : (
                <>
                  <Zap size={16} /> تنفيذ القرار الآن
                </>
              )}
            </button>
          </div>
        ))}
      </div>

      {/* Execution Log Section */}
      <div className="glass-card p-8 border-white/5 relative overflow-hidden">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-xl font-black text-white flex items-center gap-3">
            <History className="text-dubai-gold" /> سجل تنفيذ القرارات التلقائية (Autonomous Execution Log)
          </h3>
          <div className="flex items-center gap-2 text-gray-400">
            <Clock size={14} />
            <span className="text-[10px] font-bold uppercase tracking-widest">Last Sync: Just Now</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="border-b border-white/10">
                <th className="pb-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">القرار</th>
                <th className="pb-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">وقت التنفيذ</th>
                <th className="pb-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">التاريخ</th>
                <th className="pb-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">النتائج الأولية</th>
                <th className="pb-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">الحالة</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              <AnimatePresence>
                {logs.map((log) => (
                  <motion.tr 
                    key={log.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="group hover:bg-white/5 transition-colors"
                  >
                    <td className="py-4">
                      <p className="text-sm font-bold text-white group-hover:text-dubai-gold transition-colors">{log.title}</p>
                    </td>
                    <td className="py-4">
                      <div className="flex items-center gap-2 justify-end">
                        <span className="text-xs text-gray-400 font-mono">{log.time}</span>
                        <Clock size={12} className="text-gray-600" />
                      </div>
                    </td>
                    <td className="py-4">
                      <span className="text-xs text-gray-400 font-mono">{log.date}</span>
                    </td>
                    <td className="py-4">
                      <p className="text-xs text-emerald-400 font-bold">{log.result}</p>
                    </td>
                    <td className="py-4">
                      <div className="flex items-center gap-2 justify-end">
                        <span className="text-[10px] font-black text-emerald-500 bg-emerald-500/10 px-3 py-1 rounded-lg border border-emerald-500/20">
                          {log.status}
                        </span>
                        <CheckCircle size={12} className="text-emerald-500" />
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
};
