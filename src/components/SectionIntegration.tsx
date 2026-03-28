import React from 'react';
import { motion } from 'motion/react';
import { Link2, Database, Globe, ShieldCheck, Zap } from 'lucide-react';

export const SectionIntegration = () => {
  const systems = [
    { name: 'Mirsal 2', status: 'Connected', latency: '12ms', uptime: '99.99%' },
    { name: 'Dubai Trade', status: 'Connected', latency: '45ms', uptime: '99.95%' },
    { name: 'Federal Customs', status: 'Connected', latency: '120ms', uptime: '99.8%' },
    { name: 'Port Systems', status: 'Connected', latency: '8ms', uptime: '99.99%' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-black text-white font-display uppercase tracking-tight flex items-center gap-3">
            <Link2 className="text-dubai-gold w-8 h-8" /> منظومة التكامل والربط الذكي
          </h2>
          <p className="text-gray-400 mt-2 text-sm">مراقبة حالة الربط مع الأنظمة الخارجية والشركاء الاستراتيجيين</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {systems.map((sys, i) => (
          <div key={i} className="glass-card p-6 bg-dubai-navy/40 border-white/5">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 rounded-lg bg-dubai-gold/10">
                <Database className="text-dubai-gold w-5 h-5" />
              </div>
              <span className="text-[10px] font-black text-green-400 bg-green-400/10 px-2 py-0.5 rounded-full border border-green-400/20">
                {sys.status}
              </span>
            </div>
            <h3 className="text-sm font-black text-white mb-4">{sys.name}</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-[10px]">
                <span className="text-gray-500">Latency</span>
                <span className="text-white font-mono">{sys.latency}</span>
              </div>
              <div className="flex justify-between text-[10px]">
                <span className="text-gray-500">Uptime</span>
                <span className="text-white font-mono">{sys.uptime}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="glass-card p-8 bg-dubai-gold/5 border-dubai-gold/20">
        <div className="flex items-center gap-4 mb-6">
          <Globe className="text-dubai-gold w-6 h-6" />
          <h3 className="text-lg font-black text-white">حالة الربط العالمي</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-center gap-4">
            <ShieldCheck className="text-green-400 w-10 h-10" />
            <div>
              <p className="text-xs font-bold text-gray-400">Security Protocols</p>
              <p className="text-sm font-black text-white">AES-256 Encrypted</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Zap className="text-dubai-gold w-10 h-10" />
            <div>
              <p className="text-xs font-bold text-gray-400">Data Sync Rate</p>
              <p className="text-sm font-black text-white">Real-time (Active)</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Link2 className="text-blue-400 w-10 h-10" />
            <div>
              <p className="text-xs font-bold text-gray-400">Active APIs</p>
              <p className="text-sm font-black text-white">124 Endpoints</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
