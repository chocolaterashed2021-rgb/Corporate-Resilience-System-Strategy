import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Target, RefreshCcw, Zap, CheckCircle2 } from 'lucide-react';

export const SectionScenarioSimulator = () => {
  const [variables, setVariables] = useState({
    crisisType: 'إغلاق ميناء',
    duration: 5,
    location: 'جبل علي',
    impactLevel: 70
  });

  const [results, setResults] = useState<any>(null);
  const [isSimulating, setIsSimulating] = useState(false);

  const runSimulation = () => {
    setIsSimulating(true);
    setTimeout(() => {
      setResults({
        revenueImpact: '-125M AED',
        pressureOnOtherPorts: '+45%',
        waitTimes: '+12 Hours',
        recommendations: [
          'تحويل 30% من السفن إلى ميناء راشد',
          'تفعيل نظام التخليص المسبق الإلزامي',
          'زيادة ساعات العمل في المنافذ البرية لـ 24 ساعة'
        ]
      });
      setIsSimulating(false);
    }, 2000);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-black text-white flex items-center gap-3">
          <Target className="text-dubai-gold" /> نظام "ماذا لو" المتقدم (Deep Scenario Simulator)
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 glass-card p-6 space-y-6">
          <h3 className="text-xs font-black text-dubai-gold uppercase tracking-widest mb-4">تحديد المتغيرات (Variables)</h3>
          
          <div className="space-y-4">
            <div>
              <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest block mb-2">نوع الأزمة</label>
              <select 
                value={variables.crisisType}
                onChange={(e) => setVariables({...variables, crisisType: e.target.value})}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white text-xs focus:outline-none focus:ring-1 focus:ring-dubai-gold/50"
              >
                <option>إغلاق ميناء</option>
                <option>عطل تقني شامل</option>
                <option>إضراب عمالي عالمي</option>
                <option>تغيير مفاجئ في الرسوم</option>
              </select>
            </div>

            <div>
              <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest block mb-2">المدة (أيام)</label>
              <input 
                type="range" min="1" max="30" 
                value={variables.duration}
                onChange={(e) => setVariables({...variables, duration: parseInt(e.target.value)})}
                className="w-full accent-dubai-gold" 
              />
              <div className="flex justify-between mt-1">
                <span className="text-[10px] text-gray-500">1 يوم</span>
                <span className="text-[10px] text-white font-bold">{variables.duration} أيام</span>
                <span className="text-[10px] text-gray-500">30 يوم</span>
              </div>
            </div>

            <div>
              <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest block mb-2">الموقع المتأثر</label>
              <select 
                value={variables.location}
                onChange={(e) => setVariables({...variables, location: e.target.value})}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white text-xs focus:outline-none focus:ring-1 focus:ring-dubai-gold/50"
              >
                <option>جبل علي</option>
                <option>مطار دبي</option>
                <option>ميناء راشد</option>
                <option>كافة المنافذ</option>
              </select>
            </div>
          </div>

          <button 
            onClick={runSimulation}
            disabled={isSimulating}
            className="w-full bg-dubai-gold text-dubai-navy py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-[1.02] transition-all shadow-lg shadow-dubai-gold/20 flex items-center justify-center gap-2"
          >
            {isSimulating ? <RefreshCcw className="animate-spin" size={16} /> : <Zap size={16} />}
            {isSimulating ? 'جاري المحاكاة...' : 'تشغيل المحاكاة العميقة'}
          </button>
        </div>

        <div className="lg:col-span-8 glass-card p-6 relative overflow-hidden min-h-[500px]">
          {!results && !isSimulating && (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-12">
              <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6 border border-white/10">
                <Target className="text-gray-700 w-10 h-10" />
              </div>
              <h3 className="text-xl font-black text-gray-600 mb-2">بانتظار تشغيل المحاكاة</h3>
              <p className="text-gray-700 text-sm max-w-md">قم بتحديد المتغيرات في اللوحة الجانبية لرؤية الأثر المتوقع والتوصيات الفورية.</p>
            </div>
          )}

          {isSimulating && (
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="w-32 h-32 border-4 border-dubai-gold/20 border-t-dubai-gold rounded-full animate-spin mb-8" />
              <p className="text-dubai-gold font-black uppercase tracking-[0.3em] animate-pulse">Processing Deep Data...</p>
            </div>
          )}

          {results && !isSimulating && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
              <div className="grid grid-cols-3 gap-6">
                <div className="bg-red-500/10 border border-red-500/20 p-6 rounded-[32px] text-center">
                  <p className="text-[10px] font-black text-red-400 uppercase tracking-widest mb-2">الأثر على الإيرادات</p>
                  <p className="text-3xl font-black text-white">{results.revenueImpact}</p>
                </div>
                <div className="bg-orange-500/10 border border-orange-500/20 p-6 rounded-[32px] text-center">
                  <p className="text-[10px] font-black text-orange-400 uppercase tracking-widest mb-2">ضغط المنافذ الأخرى</p>
                  <p className="text-3xl font-black text-white">{results.pressureOnOtherPorts}</p>
                </div>
                <div className="bg-dubai-gold/10 border border-dubai-gold/20 p-6 rounded-[32px] text-center">
                  <p className="text-[10px] font-black text-dubai-gold uppercase tracking-widest mb-2">زمن الانتظار</p>
                  <p className="text-3xl font-black text-white">{results.waitTimes}</p>
                </div>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-[32px] p-8">
                <h4 className="text-lg font-black text-white mb-6 flex items-center gap-3">
                  <CheckCircle2 className="text-dubai-gold" /> التوصيات الفورية (AI Recommendations)
                </h4>
                <div className="space-y-4">
                  {results.recommendations.map((rec: string, i: number) => (
                    <div key={i} className="flex items-center gap-4 bg-black/40 p-4 rounded-2xl border border-white/5">
                      <div className="w-8 h-8 bg-dubai-gold text-dubai-navy rounded-full flex items-center justify-center font-black text-xs shrink-0">{i+1}</div>
                      <p className="text-sm text-gray-200 font-bold">{rec}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
};
