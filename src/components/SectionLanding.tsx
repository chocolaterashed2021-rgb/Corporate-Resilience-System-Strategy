import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Activity, Zap, Globe, ArrowRight, Target, TrendingUp, Users } from 'lucide-react';

export const SectionLanding = ({ setActiveSection }: { setActiveSection: (section: string) => void }) => {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-12 pb-20">
      {/* Hero Section */}
      <section className="relative h-[500px] rounded-[40px] overflow-hidden flex items-center justify-center text-center p-12">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/dubai/1920/1080?blur=4')] bg-cover bg-center opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-dubai-navy/80 via-dubai-navy/60 to-dubai-navy" />
        
        <div className="relative z-10 max-w-4xl space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-3 px-6 py-2 bg-dubai-gold/10 border border-dubai-gold/20 rounded-full text-dubai-gold text-xs font-black uppercase tracking-widest"
          >
            <ShieldCheck size={16} /> إطار المرونة المؤسسية (Institutional Resilience Framework)
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl font-black text-white leading-tight tracking-tighter"
          >
            استراتيجية <span className="text-dubai-gold italic">المرونة المؤسسية</span> - جمارك دبي
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-gray-400 font-bold max-w-2xl mx-auto"
          >
            منصة متكاملة لتعزيز المرونة المؤسسية، إدارة المخاطر الاستباقية، واستشراف مستقبل التجارة العالمية.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
            className="flex items-center justify-center gap-6 pt-8"
          >
            <button
              onClick={() => setActiveSection('home')}
              className="px-10 py-5 bg-dubai-gold text-dubai-navy font-black text-sm uppercase tracking-widest rounded-2xl hover:bg-white transition-all flex items-center gap-3 group shadow-2xl shadow-dubai-gold/20"
            >
              لوحة التحكم (Dashboard) <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => setActiveSection('services')}
              className="px-10 py-5 bg-white/5 border border-white/10 text-white font-black text-sm uppercase tracking-widest rounded-2xl hover:bg-white/10 transition-all"
            >
              استكشاف الخدمات (Services)
            </button>
          </motion.div>
        </div>
      </section>

      {/* Core Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { icon: Activity, label: 'المرونة التشغيلية', desc: 'ضمان استمرارية الأعمال في كافة الظروف.' },
          { icon: Zap, label: 'الاستجابة الذكية', desc: 'محرك قرارات مدعوم بالذكاء الاصطناعي.' },
          { icon: Globe, label: 'التكامل العالمي', desc: 'ربط سلاسل الإمداد العالمية بفعالية.' },
          { icon: Target, label: 'الاستشراف الاستراتيجي', desc: 'توقع المخاطر والفرص المستقبلية.' },
        ].map((pillar, i) => (
          <div key={i} className="glass-card p-8 border-white/5 hover:border-dubai-gold/20 transition-all group">
            <div className="p-4 bg-dubai-gold/10 rounded-2xl border border-dubai-gold/20 text-dubai-gold mb-6 w-fit group-hover:scale-110 transition-transform">
              <pillar.icon size={24} />
            </div>
            <h3 className="text-lg font-black text-white mb-3">{pillar.label}</h3>
            <p className="text-sm text-gray-500 font-bold leading-relaxed">{pillar.desc}</p>
          </div>
        ))}
      </div>

      {/* Quick Stats */}
      <div className="glass-card p-12 border-white/5 flex flex-wrap justify-between items-center gap-12">
        {[
          { icon: TrendingUp, label: 'نمو التجارة', value: '+12.5%' },
          { icon: ShieldCheck, label: 'مستوى الأمان', value: '99.9%' },
          { icon: Users, label: 'رضا المتعاملين', value: '98%' },
          { icon: Zap, label: 'سرعة المعالجة', value: '0.04s' },
        ].map((stat, i) => (
          <div key={i} className="flex flex-col items-center gap-4">
            <stat.icon className="text-dubai-gold w-8 h-8 opacity-50" />
            <div className="text-center">
              <p className="text-3xl font-black text-white mb-1">{stat.value}</p>
              <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};
