import React from 'react';
import { motion } from 'motion/react';
import { HeartPulse, Clock, Trophy, Anchor, Users, TrendingUp, TrendingDown, Info } from 'lucide-react';

export const HRResilienceImpact = () => {
  const factors = [
    {
      id: 'sick_leave',
      name: 'الإجازات المرضية',
      impact: -12,
      status: 'تحدي تشغيلي',
      description: 'تأثير مباشر على توفر القوى العاملة في المنافذ الجمركية، مما يتطلب تفعيل خطط التدوير الوظيفي.',
      icon: <HeartPulse size={18} />,
      color: 'text-red-400',
      bg: 'bg-red-500/10',
      border: 'border-red-500/20'
    },
    {
      id: 'reduced_hours',
      name: 'تخفيف ساعات العمل',
      impact: -8,
      status: 'تعديل السعة',
      description: 'يؤثر على الإنتاجية الكلية خلال ساعات الذروة، ويستوجب إعادة جدولة النوبات لضمان استمرارية الخدمة.',
      icon: <Clock size={18} />,
      color: 'text-orange-400',
      bg: 'bg-orange-500/10',
      border: 'border-orange-500/20'
    },
    {
      id: 'sports_leave',
      name: 'الإجازات الرياضية',
      impact: 5,
      status: 'تعزيز الرفاهية',
      description: 'تساهم في رفع الروح المعنوية والولاء المؤسسي على المدى الطويل، رغم الغياب المؤقت.',
      icon: <Trophy size={18} />,
      color: 'text-blue-400',
      bg: 'bg-blue-500/10',
      border: 'border-blue-500/20'
    },
    {
      id: 'fixed_shifts',
      name: 'الدوام الثابت',
      impact: 15,
      status: 'استقرار تشغيلي',
      description: 'يوفر استقراراً في توزيع الموارد البشرية ويسهل التخطيط الاستراتيجي للمناوبات الطويلة.',
      icon: <Anchor size={18} />,
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10',
      border: 'border-emerald-500/20'
    },
    {
      id: 'people_of_determination',
      name: 'أصحاب الهمم',
      impact: 10,
      status: 'شمولية مؤسسية',
      description: 'إدماج أصحاب الهمم يعزز التنوع والابتكار، ويتطلب توفير بيئة عمل ذكية وميسرة.',
      icon: <Users size={18} />,
      color: 'text-purple-400',
      bg: 'bg-purple-500/10',
      border: 'border-purple-500/20'
    }
  ];

  const totalResilienceImpact = factors.reduce((acc, f) => acc + f.impact, 0);

  return (
    <div className="glass-card p-6 border-white/5 bg-dubai-navy/40 h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
          <Users size={14} className="text-dubai-gold" /> تأثير عوامل الموارد البشرية على المرونة المؤسسية
        </h3>
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-gray-500 font-black uppercase tracking-widest">صافي الأثر:</span>
          <span className={`text-xs font-black font-mono ${totalResilienceImpact >= 0 ? 'text-green-400' : 'text-red-400'}`}>
            {totalResilienceImpact >= 0 ? '+' : ''}{totalResilienceImpact}%
          </span>
        </div>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto pr-2 custom-scrollbar">
        {factors.map((f, i) => (
          <motion.div
            key={f.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`p-4 rounded-2xl border ${f.border} ${f.bg} group hover:bg-white/5 transition-all`}
          >
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center border border-white/10 ${f.color}`}>
                  {f.icon}
                </div>
                <div>
                  <h4 className="text-[11px] font-black text-white group-hover:text-dubai-gold transition-colors">{f.name}</h4>
                  <span className={`text-[9px] font-black uppercase tracking-tighter opacity-70`}>{f.status}</span>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-1 justify-end">
                  {f.impact >= 0 ? <TrendingUp size={10} className="text-green-400" /> : <TrendingDown size={10} className="text-red-400" />}
                  <span className={`text-[11px] font-black font-mono ${f.impact >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {f.impact >= 0 ? '+' : ''}{f.impact}%
                  </span>
                </div>
                <span className="text-[8px] text-gray-500 uppercase font-black tracking-widest">أثر المرونة</span>
              </div>
            </div>
            <p className="text-[10px] text-gray-400 leading-relaxed line-clamp-2 group-hover:line-clamp-none transition-all">
              {f.description}
            </p>
          </motion.div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-dubai-gold/5 border border-dubai-gold/20 rounded-xl">
        <div className="flex items-start gap-3">
          <Info size={14} className="text-dubai-gold mt-0.5" />
          <p className="text-[9px] text-gray-400 leading-relaxed">
            يتم تحليل هذه العوامل بشكل دوري لضمان استمرارية الأعمال في جمارك دبي. تساهم السياسات المرنة في تقليل المخاطر الناتجة عن نقص الموارد البشرية المفاجئ.
          </p>
        </div>
      </div>
    </div>
  );
};
