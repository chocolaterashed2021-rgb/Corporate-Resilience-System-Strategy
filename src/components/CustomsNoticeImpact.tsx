import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertTriangle, MapPin, Truck, Ship, Plane, Info, Filter, ArrowUpDown, Check, ChevronDown } from 'lucide-react';

export const CustomsNoticeImpact = () => {
  const [filterImpact, setFilterImpact] = useState<string>('all');
  const [filterCenter, setFilterCenter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'level' | 'center'>('level');
  const [showFilters, setShowFilters] = useState(false);

  const impacts = [
    {
      id: 1,
      center: 'منفذ حتا الحدودي (Hatta)',
      notice: 'إعلان 04/2026',
      impactLevel: 'عالي جداً',
      impactScore: 4,
      description: 'زيادة كبيرة في حركة الشاحنات العابرة (Bonded) المحولة من موانئ ومطارات عمان. يتطلب تكثيف عمليات التفتيش والمسح الإشعاعي.',
      actions: ['تفعيل مسارات الممر الأخضر', 'زيادة طاقم التفتيش', 'تنسيق لحظي مع جمارك عمان'],
      color: 'text-red-400',
      bg: 'bg-red-500/10'
    },
    {
      id: 2,
      center: 'ميناء جبل علي (Jebel Ali)',
      notice: 'إعلان 03/2026 & 04/2026',
      impactLevel: 'عالي',
      impactScore: 3,
      description: 'استقبال الحاويات المحولة براً من خورفكان والفجيرة وعمان. ضغط على ساحات الاستلام المخصصة (Designated Yards).',
      actions: ['تخصيص ساحات استلام فورية', 'تكامل بيانات المانيفست إلكترونياً', 'تسهيل الإفراج النهائي'],
      color: 'text-orange-400',
      bg: 'bg-orange-500/10'
    },
    {
      id: 3,
      center: 'مطارات دبي (Dubai Airports)',
      notice: 'إعلان 04/2026',
      impactLevel: 'متوسط',
      impactScore: 2,
      description: 'وصول شحنات جوية محولة براً من مطارات عمان (Road Feeder Service). يتطلب مطابقة دقيقة لبيانات الشحن الجوي.',
      actions: ['تنسيق مع المستودعات الجمركية', 'التحقق من سلامة الرصاص الجمركي'],
      color: 'text-blue-400',
      bg: 'bg-blue-500/10'
    },
    {
      id: 4,
      center: 'ميناء راشد (Mina Rashid)',
      notice: 'إعلان 03/2026',
      impactLevel: 'منخفض',
      impactScore: 1,
      description: 'تأثير غير مباشر نتيجة تحويل بعض السفن الصغيرة لموانئ بديلة. مراقبة حركة السفن القادمة من الساحل الشرقي.',
      actions: ['مراقبة جداول السفن', 'تحديث بيانات التخليص'],
      color: 'text-green-400',
      bg: 'bg-green-500/10'
    }
  ];

  const centers = useMemo(() => ['all', ...Array.from(new Set(impacts.map(i => i.center)))], []);
  const impactLevels = ['all', 'عالي جداً', 'عالي', 'متوسط', 'منخفض'];

  const filteredAndSortedImpacts = useMemo(() => {
    return impacts
      .filter(item => {
        const matchesImpact = filterImpact === 'all' || item.impactLevel === filterImpact;
        const matchesCenter = filterCenter === 'all' || item.center === filterCenter;
        return matchesImpact && matchesCenter;
      })
      .sort((a, b) => {
        if (sortBy === 'level') {
          return b.impactScore - a.impactScore;
        } else {
          return a.center.localeCompare(b.center);
        }
      });
  }, [filterImpact, filterCenter, sortBy]);

  return (
    <div className="glass-card p-6 bg-dubai-navy/40 border-white/5 h-full">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h3 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
            <AlertTriangle size={16} className="text-dubai-gold" /> تحليل أثر الإعلانات الجمركية (03 & 04 / 2026)
          </h3>
          <p className="text-[10px] text-gray-500 mt-1 uppercase tracking-widest">Impact Analysis on Customs Centers</p>
        </div>
        
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className={`p-2 rounded-xl border transition-all ${showFilters ? 'bg-dubai-gold/20 border-dubai-gold/50 text-dubai-gold' : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'}`}
          >
            <Filter size={16} />
          </button>
          <button 
            onClick={() => setSortBy(sortBy === 'level' ? 'center' : 'level')}
            className="p-2 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-white transition-all flex items-center gap-2"
          >
            <ArrowUpDown size={16} />
            <span className="text-[10px] font-black uppercase">{sortBy === 'level' ? 'بالتأثير' : 'بالمركز'}</span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {showFilters && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden mb-6"
          >
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-2 block">مستوى التأثير (Impact Level)</label>
                <div className="flex flex-wrap gap-2">
                  {impactLevels.map(level => (
                    <button
                      key={level}
                      onClick={() => setFilterImpact(level)}
                      className={`px-3 py-1 rounded-lg text-[10px] font-bold transition-all ${filterImpact === level ? 'bg-dubai-gold text-dubai-navy' : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}
                    >
                      {level === 'all' ? 'الكل' : level}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-2 block">المركز الجمركي (Customs Center)</label>
                <select 
                  value={filterCenter}
                  onChange={(e) => setFilterCenter(e.target.value)}
                  className="w-full bg-dubai-navy/60 border border-white/10 rounded-lg px-3 py-1.5 text-[10px] font-bold text-white focus:outline-none focus:border-dubai-gold/50"
                >
                  {centers.map(center => (
                    <option key={center} value={center}>{center === 'all' ? 'جميع المراكز' : center}</option>
                  ))}
                </select>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 gap-6">
        {filteredAndSortedImpacts.length > 0 ? (
          filteredAndSortedImpacts.map((item, idx) => (
            <motion.div 
              key={item.id}
              layout
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="p-5 rounded-3xl bg-white/5 border border-white/10 hover:border-dubai-gold/30 transition-all group"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-xl ${item.bg}`}>
                    <MapPin size={18} className={item.color} />
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-white">{item.center}</h4>
                    <span className="text-[9px] text-dubai-gold font-bold uppercase tracking-widest">{item.notice}</span>
                  </div>
                </div>
                <span className={`text-[9px] font-black px-3 py-1 rounded-full ${item.bg} ${item.color} border border-current opacity-80`}>
                  تأثير {item.impactLevel}
                </span>
              </div>

              <p className="text-[11px] text-gray-400 leading-relaxed mb-4">
                {item.description}
              </p>

              <div className="space-y-2">
                <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest flex items-center gap-2">
                  <Info size={10} /> الإجراءات المطلوبة:
                </p>
                <div className="flex flex-wrap gap-2">
                  {item.actions.map((action, i) => (
                    <span key={i} className="text-[9px] font-bold text-white/70 bg-white/5 px-2 py-1 rounded-lg border border-white/5">
                      • {action}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="p-12 text-center glass-card border-dashed border-white/10">
            <p className="text-gray-500 text-xs font-bold">لا توجد نتائج تطابق الفلاتر المختارة</p>
            <button 
              onClick={() => { setFilterImpact('all'); setFilterCenter('all'); }}
              className="mt-4 text-dubai-gold text-[10px] font-black uppercase tracking-widest hover:underline"
            >
              إعادة ضبط الفلاتر
            </button>
          </div>
        )}
      </div>

      <div className="mt-8 p-4 rounded-2xl bg-dubai-gold/5 border border-dubai-gold/20">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-xl bg-dubai-gold/20">
            <Truck size={16} className="text-dubai-gold" />
          </div>
          <div>
            <h5 className="text-[10px] font-black text-white uppercase tracking-widest mb-1">توصية استراتيجية (AI Insight)</h5>
            <p className="text-[10px] text-gray-400 leading-relaxed">
              يُنصح بتفعيل "غرفة العمليات المشتركة" بين منفذ حتا وميناء جبل علي لضمان انسيابية تدفق الشحنات المحولة براً، مع التركيز على الأتمتة الكاملة لتبادل بيانات المانيفست مع الجانب العماني لتقليل زمن الانتظار.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
