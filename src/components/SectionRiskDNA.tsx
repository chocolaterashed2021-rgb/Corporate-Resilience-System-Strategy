import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Dna, Fingerprint, Search, Building2 } from 'lucide-react';

export const SectionRiskDNA = () => {
  const [activeTab, setActiveTab] = useState<'centers' | 'companies'>('centers');
  
  const centers = [
    { name: 'جبل علي', dna: 'A-77-X', riskScore: 82, patterns: ['تهريب إلكترونيات', 'تلاعب في المنشأ'], behavior: 'High Volume / High Risk' },
    { name: 'مطار دبي', dna: 'B-42-Y', riskScore: 45, patterns: ['مواد محظورة', 'عملات'], behavior: 'Fast Paced / Targeted' },
    { name: 'المنافذ البرية', dna: 'C-68-Z', riskScore: 68, patterns: ['تبغ', 'سلع مقلدة'], behavior: 'Seasonal Spikes' },
  ];

  const companies = [
    { name: 'شركة الاتحاد للخدمات اللوجستية', risk: 'Low', score: 98, history: '15,000+ شحنة نظيفة', behavior: 'التزام كامل بالأنظمة', category: 'Platinum' },
    { name: 'مؤسسة الشرق للتجارة العامة', risk: 'Medium', score: 65, history: '3 مخالفات إجرائية', behavior: 'تأخير متكرر في الوثائق', category: 'Silver' },
    { name: 'العالمية للاستيراد والتصدير', risk: 'High', score: 32, history: 'محاولة تهريب سابقة', behavior: 'تلاعب في القيمة الجمركية', category: 'Red List' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-black text-white flex items-center gap-3">
          <Dna className="text-dubai-gold" /> بصمة المخاطر الذكية (Risk DNA)
        </h2>
        <div className="flex bg-white/5 p-1 rounded-2xl border border-white/10">
          <button 
            onClick={() => setActiveTab('centers')}
            className={`px-6 py-2 rounded-xl text-xs font-black transition-all ${activeTab === 'centers' ? 'bg-dubai-gold text-dubai-navy shadow-lg' : 'text-gray-500 hover:text-white'}`}
          >
            مخاطر المراكز
          </button>
          <button 
            onClick={() => setActiveTab('companies')}
            className={`px-6 py-2 rounded-xl text-xs font-black transition-all ${activeTab === 'companies' ? 'bg-dubai-gold text-dubai-navy shadow-lg' : 'text-gray-500 hover:text-white'}`}
          >
            ملفات الشركات
          </button>
        </div>
      </div>

      {activeTab === 'centers' ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {centers.map((center, idx) => (
            <div key={idx} className="glass-card p-6 border-white/5 group">
              <div className="flex justify-between items-center mb-6">
                <div className="w-12 h-12 rounded-2xl bg-dubai-gold/10 flex items-center justify-center border border-dubai-gold/20">
                  <Fingerprint className="text-dubai-gold w-6 h-6" />
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">DNA Code</p>
                  <p className="text-lg font-mono font-black text-white">{center.dna}</p>
                </div>
              </div>

              <h3 className="text-xl font-black text-white mb-1">{center.name}</h3>
              <p className="text-dubai-gold text-[10px] font-black uppercase tracking-widest mb-6">{center.behavior}</p>

              <div className="space-y-4">
                <motion.div 
                  className="risk-score-section"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <div className="flex justify-between text-[10px] font-black mb-1">
                    <span className="text-gray-500 uppercase">Risk Evaluation</span>
                    <span className="text-white">{center.riskScore}%</span>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${center.riskScore}%` }}
                      className={`h-full ${center.riskScore > 70 ? 'bg-red-500' : 'bg-dubai-gold'}`}
                    />
                  </div>
                </motion.div>

                <div className="bg-black/40 p-4 rounded-2xl border border-white/5">
                  <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-2">الأنماط المرصودة (Detected Patterns)</p>
                  <div className="flex flex-wrap gap-2">
                    {center.patterns.map((p, i) => (
                      <span key={i} className="text-[9px] font-bold bg-white/5 text-white px-2 py-1 rounded-lg border border-white/10">{p}</span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/5">
                  <p className="text-[9px] font-black text-dubai-gold uppercase tracking-widest mb-1">توقع السلوك المستقبلي</p>
                  <p className="text-xs text-gray-400 italic">"زيادة محتملة في محاولات التلاعب بالمنشأ بنسبة 12% خلال الربع القادم"</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xs font-black text-dubai-gold uppercase tracking-widest">تحليل ملفات الشركات (Smart Trade Profiles)</h3>
            <div className="relative">
              <Search className="absolute right-4 top-3 text-gray-500 w-4 h-4" />
              <input type="text" placeholder="بحث عن شركة..." className="bg-white/5 border border-white/10 rounded-full px-10 py-2.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-dubai-gold/50 w-64" />
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4">
            {companies.map((company, idx) => (
              <div key={idx} className="glass-card p-6 border-white/5 hover:bg-white/10 transition-all flex flex-col md:flex-row items-center gap-8 group">
                <div className={`w-20 h-20 rounded-[24px] flex items-center justify-center border-2 ${
                  company.risk === 'Low' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-500' : 
                  company.risk === 'Medium' ? 'bg-orange-500/10 border-orange-500/30 text-orange-500' : 'bg-red-500/10 border-red-500/30 text-red-500'
                }`}>
                  <Building2 size={32} />
                </div>

                <div className="flex-1 text-center md:text-right">
                  <div className="flex flex-col md:flex-row items-center gap-3 mb-2">
                    <h3 className="text-xl font-black text-white">{company.name}</h3>
                    <span className={`text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest ${
                      company.category === 'Platinum' ? 'bg-dubai-gold text-dubai-navy' : 
                      company.category === 'Silver' ? 'bg-gray-500 text-white' : 'bg-red-600 text-white'
                    }`}>
                      {company.category}
                    </span>
                  </div>
                  <div className="flex flex-wrap justify-center md:justify-start gap-6">
                    <div>
                      <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-1">Risk Score</p>
                      <p className={`text-lg font-black ${company.risk === 'Low' ? 'text-emerald-400' : company.risk === 'Medium' ? 'text-orange-400' : 'text-red-400'}`}>{company.score}%</p>
                    </div>
                    <div>
                      <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-1">History</p>
                      <p className="text-sm font-bold text-white">{company.history}</p>
                    </div>
                    <div>
                      <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-1">Behavior</p>
                      <p className="text-sm font-bold text-white">{company.behavior}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
};
