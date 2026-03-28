import React from 'react';
import { ShieldAlert, Lock, Navigation, Zap, ShieldCheck } from 'lucide-react';

export const SecurityComplianceSection = () => {
  const measures = [
    { title: 'منع التهرب الجمركي', desc: 'أنظمة ذكية لتحليل البيانات وتتبع الشحنات لمنع التلاعب في القيم الجمركية.', icon: <ShieldAlert className="text-red-400" /> },
    { title: 'مكافحة الممنوعات', desc: 'ربط أجهزة التفتيش بالأشعة السينية مع نظام إدارة المخاطر لضبط المواد المحظورة.', icon: <Lock className="text-dubai-gold" /> },
    { title: 'تتبع المسار اللحظي', desc: 'مراقبة خط سير الشحنات من نقطة الدخول حتى الخروج لضمان عدم الانحراف عن المسار.', icon: <Navigation className="text-blue-400" /> },
    { title: 'الذكاء الاصطناعي الرقابي', desc: 'خوارزميات متقدمة للتنبؤ بمحاولات التلاعب بناءً على الأنماط التاريخية.', icon: <Zap className="text-purple-400" /> },
  ];

  return (
    <div className="glass-card p-6 mt-6">
      <div className="flex items-center gap-3 mb-6">
        <ShieldCheck className="text-dubai-gold" />
        <h3 className="text-lg font-black text-white">منظومة الحماية والامتثال الذكي</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {measures.map((m, i) => (
          <div key={i} className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all group">
            <div className="mb-3 p-2 w-fit rounded-lg bg-black/20 group-hover:scale-110 transition-transform">
              {m.icon}
            </div>
            <h4 className="text-xs font-black text-white mb-1">{m.title}</h4>
            <p className="text-[10px] text-gray-500 leading-relaxed">{m.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
