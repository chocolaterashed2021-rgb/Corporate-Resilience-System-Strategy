import React from 'react';
import { motion } from 'motion/react';
import { Compass, TrendingUp, Zap, CheckCircle2, AlertCircle } from 'lucide-react';

export const SectionReputation = () => {
  const teams = [
    { name: 'إدارة العمليات الجوية', speed: 92, quality: 88, errors: 5, score: 90 },
    { name: 'فريق التفتيش الذكي', speed: 95, quality: 97, errors: 1, score: 97 },
    { name: 'مركز جمارك حتا', speed: 85, quality: 82, errors: 8, score: 83 },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-black text-white flex items-center gap-3">
          <Compass className="text-dubai-gold" /> نظام السمعة التشغيلية (Operational Reputation Score)
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 glass-card p-8">
          <h3 className="text-xs font-black text-dubai-gold uppercase tracking-widest mb-8">لوحة الصدارة التنافسية (Leaderboard)</h3>
          <div className="space-y-6">
            {teams.sort((a, b) => b.score - a.score).map((team, idx) => (
              <div key={idx} className="relative">
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-4">
                    <span className="text-2xl font-black text-white/20 w-8">{idx + 1}</span>
                    <h4 className="text-sm font-black text-white">{team.name}</h4>
                  </div>
                  <span className="text-lg font-black text-dubai-gold">{team.score}</span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${team.score}%` }}
                    className="h-full bg-gradient-to-r from-dubai-gold to-yellow-300"
                  />
                </div>
                <div className="flex gap-6 mt-2">
                  <span className="text-[9px] font-bold text-gray-500 uppercase">Speed: {team.speed}%</span>
                  <span className="text-[9px] font-bold text-gray-500 uppercase">Quality: {team.quality}%</span>
                  <span className="text-[9px] font-bold text-gray-500 uppercase">Errors: {team.errors}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="glass-card p-6 bg-dubai-gold/5 border-dubai-gold/20">
            <div className="text-center py-8">
              <div className="w-24 h-24 bg-dubai-gold rounded-[32px] mx-auto flex items-center justify-center shadow-2xl shadow-dubai-gold/20 mb-6">
                <TrendingUp size={48} className="text-dubai-navy" />
              </div>
              <h3 className="text-xl font-black text-white mb-2">أداء مؤسسي متميز</h3>
              <p className="text-gray-400 text-sm leading-relaxed">ارتفاع السمعة التشغيلية بنسبة 4.2% خلال الشهر الحالي نتيجة تحسن جودة القرارات المدعومة بالذكاء الاصطناعي.</p>
            </div>
            <div className="space-y-3 mt-6">
              <div className="bg-black/40 p-4 rounded-2xl border border-white/5 flex justify-between items-center">
                <span className="text-[10px] font-black text-gray-500 uppercase">متوسط سرعة الإنجاز</span>
                <span className="text-sm font-black text-white">2.4 دقيقة</span>
              </div>
              <div className="bg-black/40 p-4 rounded-2xl border border-white/5 flex justify-between items-center">
                <span className="text-[10px] font-black text-gray-500 uppercase">دقة القرارات</span>
                <span className="text-sm font-black text-white">96.8%</span>
              </div>
            </div>
          </div>

          <div className="glass-card p-6 bg-blue-500/5 border-blue-500/20">
            <h3 className="text-xs font-black text-blue-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <Zap size={14} /> إجراءات التحسين الفورية
            </h3>
            <div className="space-y-3">
              {[
                'تحديث بروتوكولات التفتيش في مركز حتا.',
                'أتمتة 15% إضافية من قرارات الشحن الجوي.',
                'إطلاق برنامج تدريبي مكثف على أنظمة الذكاء الاصطناعي.'
              ].map((action, i) => (
                <div key={i} className="flex items-start gap-3 text-[11px] text-gray-300">
                  <div className="mt-1 w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                  <span>{action}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card p-6 bg-emerald-500/5 border-emerald-500/20">
          <h3 className="text-xs font-black text-emerald-400 uppercase tracking-widest mb-6 flex items-center gap-2">
            <CheckCircle2 size={14} /> نقاط القوة (Strengths)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { title: 'سرعة الاستجابة', desc: 'تحقيق زمن قياسي في التخليص الجمركي الذكي.' },
              { title: 'دقة البيانات', desc: 'انخفاض نسبة الخطأ البشري بفضل الأتمتة.' },
              { title: 'التكامل التقني', desc: 'ربط سلس مع كافة الجهات الحكومية والشركاء.' },
              { title: 'الشفافية', desc: 'نظام تتبع لحظي لكافة العمليات والقرارات.' }
            ].map((item, i) => (
              <div key={i} className="p-4 rounded-2xl bg-white/5 border border-white/5">
                <h4 className="text-[11px] font-black text-white mb-1">{item.title}</h4>
                <p className="text-[9px] text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card p-6 bg-red-500/5 border-red-500/20">
          <h3 className="text-xs font-black text-red-400 uppercase tracking-widest mb-6 flex items-center gap-2">
            <AlertCircle size={14} /> نقاط الضعف / التحديات (Weaknesses)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { title: 'المنافذ البرية', desc: 'تذبذب في سرعة الإنجاز خلال ساعات الذروة.' },
              { title: 'التدريب التقني', desc: 'حاجة بعض الكوادر لتدريب أعمق على الأنظمة الجديدة.' },
              { title: 'البنية التحتية', desc: 'تأخير طفيف في مزامنة البيانات مع بعض الموانئ الدولية.' },
              { title: 'المرونة اليدوية', desc: 'صعوبة التعامل مع الحالات الاستثنائية خارج النظام.' }
            ].map((item, i) => (
              <div key={i} className="p-4 rounded-2xl bg-white/5 border border-white/5">
                <h4 className="text-[11px] font-black text-white mb-1">{item.title}</h4>
                <p className="text-[9px] text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
