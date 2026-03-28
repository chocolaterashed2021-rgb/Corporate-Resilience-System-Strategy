import React from 'react';
import { motion } from 'motion/react';
import { History as HistoryIcon, Lightbulb } from 'lucide-react';

export const SectionDecisionMemory = () => {
  const history = [
    { id: 1, decision: 'تحويل مسار ميناء جبل علي (أزمة مارس 2024)', outcome: 'Success', impact: 'توفير 4.5 مليون درهم، تقليل التأخير بـ 18%', lessons: 'المسار البديل B أثبت كفاءة أعلى من المسار A في الظروف الجوية الصعبة.' },
    { id: 2, decision: 'زيادة الرسوم الجمركية على التبغ', outcome: 'Neutral', impact: 'زيادة الإيرادات بـ 2%، انخفاض طفيف في حجم التجارة', lessons: 'التوقيت كان حساساً، يفضل التطبيق التدريجي مستقبلاً.' },
    { id: 3, decision: 'إغلاق مركز تفتيش حتا للصيانة', outcome: 'Failed', impact: 'تكدس مروري لـ 12 ساعة، خسائر تشغيلية', lessons: 'لم يتم التنسيق الكافي مع الجهات البرية المجاورة. يجب توفير بدائل قبل الإغلاق.' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-black text-white flex items-center gap-3">
          <HistoryIcon className="text-dubai-gold" /> ذاكرة القرارات (Decision Memory Engine)
        </h2>
      </div>

      <div className="space-y-4">
        {history.map((item) => (
          <div key={item.id} className="glass-card p-8 border-white/5 hover:bg-white/10 transition-all group">
            <div className="flex flex-col md:flex-row justify-between items-start gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <span className={`text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest ${
                    item.outcome === 'Success' ? 'bg-emerald-500/20 text-emerald-400' : 
                    item.outcome === 'Failed' ? 'bg-red-500/20 text-red-400' : 'bg-gray-500/20 text-gray-400'
                  }`}>
                    {item.outcome}
                  </span>
                  <h3 className="text-lg font-black text-white">{item.decision}</h3>
                </div>
                <div className="bg-black/40 p-4 rounded-2xl border border-white/5 mb-4">
                  <p className="text-[10px] font-black text-dubai-gold uppercase tracking-widest mb-2">الدروس المستفادة (Lessons Learned)</p>
                  <p className="text-sm text-gray-300 leading-relaxed">{item.lessons}</p>
                </div>
                <div className="flex items-center gap-2 text-dubai-gold/60">
                  <Lightbulb size={14} />
                  <p className="text-[10px] font-black uppercase tracking-widest">توصية AI مستوحاة من هذه الذاكرة متوفرة الآن</p>
                </div>
              </div>
              <div className="w-full md:w-64 bg-white/5 rounded-[24px] p-6 border border-white/10 text-center">
                <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2">الأثر الفعلي المرصود</p>
                <p className="text-sm font-bold text-white leading-relaxed">{item.impact}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};
