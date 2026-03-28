import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, XCircle, Clock, MoreHorizontal } from 'lucide-react';

export const SectionRecommendations = () => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="space-y-6"
  >
    <div className="flex justify-between items-center">
      <h2 className="text-2xl font-black text-white flex items-center gap-3">
        <CheckCircle2 className="text-green-400" /> التوصيات الذكية
      </h2>
      <button className="bg-dubai-gold text-dubai-navy px-4 py-2 rounded-xl text-[10px] font-black">إضافة توصية يدوية</button>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {[
        { title: 'جبل علي: تفعيل المسار السريع', status: 'pending', priority: 'high', desc: 'بسبب الازدحام الحالي، يوصى بفتح المسار 4 للشحنات الغذائية.' },
        { title: 'المطار: تدعيم الكادر التفتيشي', status: 'completed', priority: 'medium', desc: 'تمت الموافقة على زيادة 15 مفتشاً لمواجهة موسم السفر.' },
        { title: 'ميناء راشد: صيانة أنظمة السونار', status: 'failed', priority: 'critical', desc: 'تأجيل الصيانة الدورية قد يؤدي لتوقف العمليات بنسبة 30%.' },
        { title: 'الحمرية: تحويل مسار الشحنات', status: 'pending', priority: 'high', desc: 'اقتراح استراتيجي بتحويل 15% من الشحنات البحرية المتعثرة إلى ميناء الحمرية لتخفيف الضغط اللوجستي.' },
      ].map((rec, i) => (
        <div key={i} className="glass-card p-6 group hover:border-dubai-gold/20 transition-all">
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${rec.status === 'completed' ? 'bg-green-500/10 text-green-400' : rec.status === 'failed' ? 'bg-red-500/10 text-red-400' : 'bg-yellow-500/10 text-yellow-400'}`}>
                {rec.status === 'completed' ? <CheckCircle2 size={20} /> : rec.status === 'failed' ? <XCircle size={20} /> : <Clock size={20} />}
              </div>
              <div>
                <h4 className="text-sm font-black text-white">{rec.title}</h4>
                <p className="text-[9px] text-gray-500 mt-1 uppercase tracking-widest">الأولوية: {rec.priority}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="p-2 hover:bg-white/5 rounded-lg text-gray-500 hover:text-white transition-all"><MoreHorizontal size={14} /></button>
            </div>
          </div>
          <p className="text-[11px] text-gray-400 leading-relaxed mb-6">{rec.desc}</p>
          <div className="flex justify-between items-center pt-4 border-t border-white/5">
            <div className="flex -space-x-2">
              {[1, 2, 3].map(j => (
                <div key={j} className="w-6 h-6 rounded-full border-2 border-dubai-navy bg-gray-800 flex items-center justify-center text-[8px] font-bold">U{j}</div>
              ))}
            </div>
            <div className="flex gap-2">
              {rec.status === 'pending' && (
                <>
                  <button className="bg-green-600 text-white px-3 py-1.5 rounded-lg text-[9px] font-black hover:bg-green-500 transition-all">اعتماد</button>
                  <button className="bg-white/5 text-white px-3 py-1.5 rounded-lg text-[9px] font-black hover:bg-white/10 transition-all">رفض</button>
                </>
              )}
              {rec.status === 'completed' && <span className="text-[9px] font-black text-green-400 uppercase">تم التنفيذ</span>}
              {rec.status === 'failed' && <span className="text-[9px] font-black text-red-400 uppercase">ملغى</span>}
            </div>
          </div>
        </div>
      ))}
    </div>
  </motion.div>
);
