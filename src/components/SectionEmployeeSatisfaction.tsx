import React from 'react';
import { motion } from 'motion/react';
import { Plane, Ship, Truck, Box, Users, Activity, TrendingUp, Brain, CheckCircle2, AlertCircle, Info, Zap } from 'lucide-react';
import { EmployeeSatisfactionData, BurnoutRisk } from '../types';

export const SectionEmployeeSatisfaction = () => {
  const centers: EmployeeSatisfactionData[] = [
    { centerName: 'مطار دبي الدولي', satisfactionScore: 88, pressureLevel: 75, employeeCount: 450, icon: <Plane size={20} />, workload: 78, overtime: 12, performance: 94 },
    { centerName: 'ميناء جبل علي', satisfactionScore: 72, pressureLevel: 92, employeeCount: 380, icon: <Ship size={20} />, workload: 94, overtime: 18, performance: 88 },
    { centerName: 'منفذ حتا البري', satisfactionScore: 65, pressureLevel: 85, employeeCount: 120, icon: <Truck size={20} />, workload: 82, overtime: 15, performance: 72 },
    { centerName: 'قرية الشحن', satisfactionScore: 91, pressureLevel: 40, employeeCount: 210, icon: <Box size={20} />, workload: 45, overtime: 4, performance: 96 },
  ];

  const calculateBurnoutScore = (center: EmployeeSatisfactionData) => {
    // Score = (Workload * 0.4) + (Overtime * 2.5) + (100 - Performance) * 0.2
    // Max score roughly 100
    const score = (center.workload * 0.4) + (center.overtime * 2.5) + (100 - center.performance) * 0.2;
    return Math.min(100, Math.round(score));
  };

  const getRiskLevel = (score: number): 'Low' | 'Medium' | 'High' | 'Critical' => {
    if (score < 40) return 'Low';
    if (score < 65) return 'Medium';
    if (score < 85) return 'High';
    return 'Critical';
  };

  const predictBurnoutDate = (score: number) => {
    const daysToBurnout = Math.max(1, Math.round((100 - score) * 1.5));
    const date = new Date();
    date.setDate(date.getDate() + daysToBurnout);
    return date.toISOString().split('T')[0];
  };

  const burnoutRisks: BurnoutRisk[] = centers.map(c => {
    const score = calculateBurnoutScore(c);
    return {
      centerName: c.centerName,
      riskLevel: getRiskLevel(score),
      predictionDate: predictBurnoutDate(score),
      burnoutScore: score
    };
  });

  const aiInsights = [
    { type: 'positive', title: 'بيئة العمل', desc: 'تحسن ملحوظ في رضا موظفي المطار بعد تحديث غرف الاستراحة.' },
    { type: 'negative', title: 'ضغط العمل', desc: 'ارتفاع مؤشر الإرهاق في ميناء جبل علي بسبب زيادة حجم الحاويات بنسبة 20%.' },
    { type: 'warning', title: 'تأخير الأنظمة', desc: 'شكاوى متكررة من بطء نظام التخليص خلال ساعات الذروة المسائية.' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-black text-white flex items-center gap-3">
          <Users className="text-dubai-gold" /> تحليل بيئة العمل والرضا الوظيفي (ESI Analysis)
        </h2>
        <div className="flex gap-2">
          <div className="glass-card px-4 py-2 flex items-center gap-3 bg-emerald-500/10 border-emerald-500/20">
            <span className="text-[10px] font-black text-emerald-500 uppercase">الحالة العامة</span>
            <span className="text-sm font-black text-white">جيد جداً</span>
          </div>
        </div>
      </div>

      {/* Top Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 border-dubai-gold/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Activity size={80} className="text-dubai-gold" />
          </div>
          <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2">المؤشر العام للرضا</p>
          <div className="flex items-baseline gap-3">
            <h3 className="text-4xl font-black text-white">82%</h3>
            <span className="text-emerald-500 text-xs font-bold flex items-center gap-1">
              <TrendingUp size={12} /> +3.5%
            </span>
          </div>
          <p className="text-[10px] text-gray-400 mt-2">مقارنة بالأسبوع السابق (78.5%)</p>
          <div className="mt-4 h-1.5 bg-white/5 rounded-full overflow-hidden">
            <div className="h-full bg-dubai-gold w-[82%]" />
          </div>
        </div>

        <div className="glass-card p-6 border-red-500/20 bg-red-500/5">
          <p className="text-[10px] font-black text-red-500 uppercase tracking-widest mb-2">مؤشر الإرهاق الوظيفي</p>
          <div className="flex items-baseline gap-3">
            <h3 className="text-4xl font-black text-white">24%</h3>
            <span className="text-red-500 text-xs font-bold flex items-center gap-1">
              <TrendingUp size={12} /> +1.2%
            </span>
          </div>
          <p className="text-[10px] text-gray-400 mt-2">نسبة الموظفين المعرضين للإرهاق (Burnout)</p>
          <div className="mt-4 flex gap-1">
            {[1,2,3,4,5,6,7,8,9,10].map(i => (
              <div key={i} className={`h-1.5 flex-1 rounded-full ${i <= 3 ? 'bg-red-500' : 'bg-white/10'}`} />
            ))}
          </div>
        </div>

        <div className="glass-card p-6 border-blue-500/20 bg-blue-500/5">
          <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-2">الاستجابة للاستبيانات</p>
          <div className="flex items-baseline gap-3">
            <h3 className="text-4xl font-black text-white">94%</h3>
          </div>
          <p className="text-[10px] text-gray-400 mt-2">معدل المشاركة في الاستبيانات الذكية اليومية</p>
          <div className="mt-4 flex items-center justify-between text-[10px] font-bold text-gray-500">
            <span>1,240 موظف</span>
            <span>مستهدف: 1,300</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Centers Distribution */}
        <div className="lg:col-span-8 glass-card p-8">
          <h3 className="text-xs font-black text-dubai-gold uppercase tracking-widest mb-8">توزيع الرضا حسب المراكز الجمركية</h3>
          <div className="space-y-8">
            {centers.map((center, idx) => (
              <div key={idx} className="group">
                <div className="flex justify-between items-center mb-3">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-2xl bg-white/5 border border-white/10 group-hover:border-dubai-gold/30 transition-all ${center.satisfactionScore < 70 ? 'text-red-500' : 'text-white'}`}>
                      {center.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-white">{center.centerName}</h4>
                      <p className="text-[10px] text-gray-500 font-bold">{center.employeeCount} موظف</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`text-lg font-black ${center.satisfactionScore >= 85 ? 'text-emerald-500' : center.satisfactionScore >= 70 ? 'text-yellow-500' : 'text-red-500'}`}>
                      {center.satisfactionScore}%
                    </span>
                    <p className="text-[9px] text-gray-500 uppercase font-bold">Satisfaction</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
                  <div className="space-y-1">
                    <div className="flex justify-between text-[9px] font-bold text-gray-500 uppercase mb-1">
                      <span>مستوى الضغط</span>
                      <span className={center.pressureLevel > 80 ? 'text-red-500' : 'text-gray-400'}>{center.pressureLevel}%</span>
                    </div>
                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${center.pressureLevel}%` }}
                        className={`h-full ${center.pressureLevel > 80 ? 'bg-red-500' : 'bg-blue-500'}`}
                      />
                    </div>
                  </div>
                  <div className="flex gap-4 justify-end">
                    <div className="text-center px-3 py-1 rounded-lg bg-black/40 border border-white/5">
                      <p className="text-[8px] text-gray-500 uppercase font-bold">الأداء</p>
                      <p className="text-xs font-black text-white">{center.performance}%</p>
                    </div>
                    <div className="text-center px-3 py-1 rounded-lg bg-red-500/10 border border-red-500/20">
                      <p className="text-[8px] text-red-500 uppercase font-bold">مؤشر الإرهاق</p>
                      <p className="text-xs font-black text-white">{calculateBurnoutScore(center)}%</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Insights & Burnout */}
        <div className="lg:col-span-4 space-y-6">
          <div className="glass-card p-6 bg-dubai-gold/5 border-dubai-gold/20">
            <h3 className="text-xs font-black text-dubai-gold uppercase tracking-widest mb-6 flex items-center gap-2">
              <Brain size={14} /> تحليلات الذكاء الاصطناعي (AI Insights)
            </h3>
            <div className="space-y-4">
              {aiInsights.map((insight, i) => (
                <div key={i} className="p-4 rounded-2xl bg-black/40 border border-white/5 relative overflow-hidden group">
                  <div className={`absolute top-0 left-0 w-1 h-full ${insight.type === 'positive' ? 'bg-emerald-500' : insight.type === 'negative' ? 'bg-red-500' : 'bg-yellow-500'}`} />
                  <h4 className="text-[11px] font-black text-white mb-1 flex items-center gap-2">
                    {insight.type === 'positive' ? <CheckCircle2 size={12} className="text-emerald-500" /> : insight.type === 'negative' ? <AlertCircle size={12} className="text-red-500" /> : <Info size={12} className="text-yellow-500" />}
                    {insight.title}
                  </h4>
                  <p className="text-[10px] text-gray-400 leading-relaxed">{insight.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-6 bg-red-500/5 border-red-500/20">
            <h3 className="text-xs font-black text-red-500 uppercase tracking-widest mb-6 flex items-center gap-2">
              <Zap size={14} /> توقعات الإرهاق الوظيفي (Burnout)
            </h3>
            <div className="space-y-3">
              {burnoutRisks.sort((a, b) => b.burnoutScore - a.burnoutScore).map((risk, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-black/40 border border-white/5 group hover:border-red-500/30 transition-all">
                  <div>
                    <p className="text-[10px] font-black text-white">{risk.centerName}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <p className="text-[8px] text-gray-500">التوقع: {risk.predictionDate}</p>
                      <span className="text-[8px] text-red-400 font-bold">Score: {risk.burnoutScore}%</span>
                    </div>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase ${
                    risk.riskLevel === 'Critical' ? 'bg-red-500 text-white' : 
                    risk.riskLevel === 'High' ? 'bg-orange-500 text-white' :
                    risk.riskLevel === 'Medium' ? 'bg-yellow-500 text-black' : 'bg-emerald-500 text-white'
                  }`}>
                    {risk.riskLevel}
                  </span>
                </div>
              ))}
              <p className="text-[9px] text-gray-500 italic mt-4 text-center">يتم التنبؤ بناءً على ضغط العمل (40%)، ساعات الدوام الإضافية (40%)، ومعدل الأداء (20%).</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
