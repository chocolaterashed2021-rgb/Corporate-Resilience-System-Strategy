import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, Zap, Globe, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const SectionServices = () => {
  const services = [
    { name: 'التخليص الجمركي الذكي', status: 'Active', load: '65%', efficiency: '98%' },
    { name: 'إدارة المخاطر المتقدمة', status: 'Active', load: '42%', efficiency: '94%' },
    { name: 'تتبع الشحنات العالمي', status: 'Active', load: '88%', efficiency: '99%' },
    { name: 'التفتيش الآلي بالذكاء الاصطناعي', status: 'Active', load: '30%', efficiency: '92%' },
    { name: 'بوابة التجارة الإلكترونية', status: 'Maintenance', load: '0%', efficiency: 'N/A' },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-black text-white flex items-center gap-3">
          <Briefcase className="text-dubai-gold" /> الخدمات الرقمية (Digital Services)
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, index) => (
          <div key={index} className="glass-card p-6 border-white/5 group hover:border-dubai-gold/30 transition-all">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-dubai-gold/10 rounded-2xl border border-dubai-gold/20">
                <Zap className="text-dubai-gold w-5 h-5" />
              </div>
              <span className={`text-[10px] font-black px-3 py-1 rounded-lg ${
                service.status === 'Active' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'
              }`}>
                {service.status}
              </span>
            </div>
            <h3 className="text-lg font-black text-white mb-4">{service.name}</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-[10px] font-bold">
                <span className="text-gray-500 uppercase">System Load</span>
                <span className="text-white">{service.load}</span>
              </div>
              <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-dubai-gold" style={{ width: service.load }} />
              </div>
              <div className="flex justify-between text-[10px] font-bold pt-2">
                <span className="text-gray-500 uppercase">Efficiency</span>
                <span className="text-dubai-gold">{service.efficiency}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};
