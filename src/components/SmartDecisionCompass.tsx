import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Compass, 
  Zap, 
  ShieldAlert, 
  TrendingUp, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  Bot,
  Volume2,
  VolumeX,
  ArrowRight,
  Target,
  Brain,
  History,
  Radar
} from 'lucide-react';
import { UserInfo, ResilienceMetrics, UserRole } from '../types';

interface DecisionOption {
  id: string;
  title: string;
  description: string;
  successRate: number;
  riskLevel: 'Low' | 'Medium' | 'High' | 'Critical';
  operationalImpact: string;
  expectedTime: string;
  direction: number; // Angle in degrees
  category: 'logistics' | 'security' | 'human' | 'financial';
}

interface Situation {
  id: string;
  title: string;
  description: string;
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  metricsImpacted: string[];
}

export const SmartDecisionCompass = ({ 
  user, 
  metrics 
}: { 
  user: UserInfo | null, 
  metrics: ResilienceMetrics 
}) => {
  const [activeSituation, setActiveSituation] = useState<Situation | null>(null);
  const [selectedOption, setSelectedOption] = useState<DecisionOption | null>(null);
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isReading, setIsReading] = useState(false);

  const situations: Situation[] = [
    { 
      id: 'congestion', 
      title: 'ازدحام شديد في منفذ جبل علي', 
      description: 'تراكم أكثر من 500 شاحنة عند البوابات الشمالية بسبب عطل تقني مؤقت في أنظمة الفحص.',
      severity: 'High',
      metricsImpacted: ['operational', 'logistics']
    },
    { 
      id: 'security_threat', 
      title: 'تنبيه أمني عالي المستوى', 
      description: 'رصد محاولة دخول مواد مشبوهة عبر طرد بريدي قادم من منطقة عالية المخاطر.',
      severity: 'Critical',
      metricsImpacted: ['security', 'reputation']
    },
    { 
      id: 'staff_shortage', 
      title: 'نقص مفاجئ في الكوادر التفتيشية', 
      description: 'غياب 20% من المفتشين في وردية المساء بمطار دبي الدولي بسبب ظروف طارئة.',
      severity: 'Medium',
      metricsImpacted: ['human', 'operational']
    }
  ];

  const getOptionsForSituation = (situationId: string): DecisionOption[] => {
    switch (situationId) {
      case 'congestion':
        return [
          { 
            id: 'opt1', 
            title: 'تحويل الشحنات لمنفذ راشد', 
            description: 'إعادة توجيه الشاحنات غير الحساسة إلى ميناء راشد لتخفيف الضغط الفوري.',
            successRate: 85, 
            riskLevel: 'Low', 
            operationalImpact: 'تقليل الازدحام بنسبة 40%', 
            expectedTime: '45 دقيقة',
            direction: 0,
            category: 'logistics'
          },
          { 
            id: 'opt2', 
            title: 'زيادة عدد المفتشين (فريق الطوارئ)', 
            description: 'استدعاء فريق الدعم الاحتياطي وتفعيل مسارات التفتيش اليدوي الإضافية.',
            successRate: 78, 
            riskLevel: 'Medium', 
            operationalImpact: 'زيادة سرعة التخليص بنسبة 25%', 
            expectedTime: '30 دقيقة',
            direction: 90,
            category: 'human'
          },
          { 
            id: 'opt3', 
            title: 'تفعيل نظام التخليص المسبق الذكي', 
            description: 'الاعتماد الكلي على البيانات الرقمية للشحنات الموثوقة (AEO) وتجاوز الفحص الفعلي مؤقتاً.',
            successRate: 65, 
            riskLevel: 'High', 
            operationalImpact: 'إنهاء الازدحام بنسبة 90%', 
            expectedTime: '15 دقيقة',
            direction: 180,
            category: 'security'
          },
          { 
            id: 'opt4', 
            title: 'تأخير جزئي منظم', 
            description: 'إبلاغ شركات الشحن بجدول زمني جديد وتوزيع الوصول على مدار 12 ساعة القادمة.',
            successRate: 50, 
            riskLevel: 'Low', 
            operationalImpact: 'استقرار العمليات على المدى الطويل', 
            expectedTime: '4 ساعات',
            direction: 270,
            category: 'logistics'
          }
        ];
      case 'security_threat':
        return [
          { 
            id: 'sec1', 
            title: 'إغلاق كامل للمركز البريدي', 
            description: 'إيقاف كافة العمليات وعزل المنطقة المشبوهة لحين وصول فريق المتفجرات.',
            successRate: 98, 
            riskLevel: 'Low', 
            operationalImpact: 'توقف كامل للعمليات (سلبي)', 
            expectedTime: 'ساعتين',
            direction: 0,
            category: 'security'
          },
          { 
            id: 'sec2', 
            title: 'تفتيش ذكي معزز (X-Ray)', 
            description: 'استخدام أجهزة الفحص المتقدمة ذات الحساسية العالية دون إيقاف العمليات الأخرى.',
            successRate: 82, 
            riskLevel: 'Medium', 
            operationalImpact: 'تأخير طفيف في الشحنات المجاورة', 
            expectedTime: '20 دقيقة',
            direction: 120,
            category: 'security'
          },
          { 
            id: 'sec3', 
            title: 'تتبع المسار الرقمي للشحنة', 
            description: 'تحليل بيانات المصدر والوجهة والارتباطات السابقة لتحديد مستوى التهديد بدقة.',
            successRate: 75, 
            riskLevel: 'Low', 
            operationalImpact: 'لا يوجد تأثير تشغيلي', 
            expectedTime: '10 دقائق',
            direction: 240,
            category: 'security'
          }
        ];
      default:
        return [];
    }
  };

  const currentOptions = useMemo(() => {
    return activeSituation ? getOptionsForSituation(activeSituation.id) : [];
  }, [activeSituation]);

  const bestOption = useMemo(() => {
    if (currentOptions.length === 0) return null;
    return [...currentOptions].sort((a, b) => b.successRate - a.successRate)[0];
  }, [currentOptions]);

  useEffect(() => {
    if (bestOption && isVoiceActive) {
      handleReadRecommendation(bestOption);
    }
  }, [bestOption, isVoiceActive]);

  const handleReadRecommendation = (option: DecisionOption) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const text = `بناءً على البيانات الحالية، أنصح بتنفيذ قرار: ${option.title} فوراً. نسبة النجاح المتوقعة هي ${option.successRate}%، مع تأثير إيجابي على العمليات يشمل ${option.operationalImpact}.`;
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ar-AE';
      setIsReading(true);
      utterance.onend = () => setIsReading(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  const analyzeSituation = (sit: Situation) => {
    setIsAnalyzing(true);
    setActiveSituation(null);
    setSelectedOption(null);
    
    setTimeout(() => {
      setActiveSituation(sit);
      setIsAnalyzing(false);
    }, 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black text-white flex items-center gap-3 font-display uppercase tracking-tight">
            <Compass className="text-dubai-gold w-8 h-8 animate-spin-slow" /> بوصلة القرار الذكي
          </h2>
          <p className="micro-label mt-1 text-dubai-gold/60">Smart Decision Compass · AI-Driven Strategic Guidance</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setIsVoiceActive(!isVoiceActive)}
            className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 border ${
              isVoiceActive 
                ? 'bg-dubai-gold text-dubai-navy border-dubai-gold shadow-[0_0_15px_rgba(212,175,55,0.4)]' 
                : 'bg-white/5 text-gray-400 border-white/10 hover:bg-white/10'
            }`}
          >
            {isVoiceActive ? <Volume2 size={14} /> : <VolumeX size={14} />}
            {isVoiceActive ? 'المستشار الصوتي: نشط' : 'تفعيل المستشار الصوتي'}
          </button>
          <div className="bg-dubai-purple/20 text-dubai-purple px-4 py-2 rounded-xl text-[10px] font-black border border-dubai-purple/30 flex items-center gap-2">
            <Brain size={14} /> نمط التعلم العميق: مفعل
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Situation Selection & Analysis */}
        <div className="lg:col-span-4 space-y-6">
          <div className="glass-card p-6 border-white/5">
            <h3 className="text-xs font-black text-white uppercase tracking-widest mb-6 flex items-center gap-2">
              <Target size={14} className="text-dubai-gold" /> اختيار الموقف الحالي
            </h3>
            <div className="space-y-3">
              {situations.map((sit) => (
                <button
                  key={sit.id}
                  onClick={() => analyzeSituation(sit)}
                  className={`w-full p-4 rounded-2xl border transition-all text-right group relative overflow-hidden ${
                    activeSituation?.id === sit.id 
                      ? 'bg-dubai-gold/10 border-dubai-gold shadow-lg' 
                      : 'bg-white/5 border-white/10 hover:bg-white/10'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className={`text-[8px] font-black px-2 py-0.5 rounded-full uppercase ${
                      sit.severity === 'Critical' ? 'bg-red-500 text-white' :
                      sit.severity === 'High' ? 'bg-orange-500 text-white' : 'bg-blue-500 text-white'
                    }`}>
                      {sit.severity}
                    </span>
                    <Zap size={14} className={activeSituation?.id === sit.id ? 'text-dubai-gold' : 'text-gray-600'} />
                  </div>
                  <h4 className={`text-sm font-black mb-1 ${activeSituation?.id === sit.id ? 'text-dubai-gold' : 'text-white'}`}>
                    {sit.title}
                  </h4>
                  <p className="text-[10px] text-gray-500 leading-relaxed line-clamp-2">{sit.description}</p>
                  
                  {activeSituation?.id === sit.id && (
                    <motion.div 
                      layoutId="active-sit-indicator"
                      className="absolute left-0 top-0 bottom-0 w-1 bg-dubai-gold"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="glass-card p-6 border-white/5 bg-dubai-navy/40">
            <h3 className="text-xs font-black text-white uppercase tracking-widest mb-6 flex items-center gap-2">
              <History size={14} className="text-dubai-gold" /> الارتباط بذاكرة القرارات
            </h3>
            <div className="space-y-4">
              <div className="p-3 bg-black/40 rounded-xl border border-white/5">
                <p className="text-[10px] text-gray-400 mb-2">آخر قرار مشابه ناجح:</p>
                <p className="text-xs font-bold text-white">تحويل مسار ميناء جبل علي (مارس 2024)</p>
                <div className="mt-2 flex items-center gap-2">
                  <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 w-[88%]" />
                  </div>
                  <span className="text-[9px] font-black text-emerald-400">88% نجاح</span>
                </div>
              </div>
              <div className="p-3 bg-black/40 rounded-xl border border-white/5">
                <p className="text-[10px] text-gray-400 mb-2">درس مستفاد:</p>
                <p className="text-[10px] text-gray-300 italic leading-relaxed">
                  "المسار البديل B أثبت كفاءة أعلى بنسبة 15% من المسار A في ظروف الضباب الكثيف."
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Center: The Compass UI */}
        <div className="lg:col-span-8 glass-card p-8 border-white/5 flex flex-col items-center justify-center relative overflow-hidden min-h-[600px]">
          <div className="absolute inset-0 ai-grid opacity-5" />
          
          <AnimatePresence mode="wait">
            {isAnalyzing ? (
              <motion.div 
                key="analyzing"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.1 }}
                className="text-center z-10"
              >
                <div className="relative w-48 h-48 mx-auto mb-8">
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 border-4 border-dubai-gold/20 border-t-dubai-gold rounded-full"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Brain size={48} className="text-dubai-gold animate-pulse" />
                  </div>
                </div>
                <h3 className="text-2xl font-black text-white mb-2">جاري تحليل الموقف...</h3>
                <p className="text-gray-500 font-mono text-xs tracking-widest uppercase">Consulting Decision Memory · Evaluating Risks</p>
              </motion.div>
            ) : activeSituation ? (
              <motion.div 
                key="compass-active"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="w-full h-full flex flex-col items-center justify-center relative"
              >
                {/* The Compass Circle */}
                <div className="relative w-[400px] h-[400px] flex items-center justify-center">
                  {/* Outer Ring */}
                  <div className="absolute inset-0 border-2 border-white/5 rounded-full" />
                  <div className="absolute inset-4 border border-white/10 rounded-full border-dashed" />
                  
                  {/* Decision Nodes */}
                  {currentOptions.map((opt, idx) => {
                    const radius = 160;
                    const x = Math.sin((opt.direction * Math.PI) / 180) * radius;
                    const y = -Math.cos((opt.direction * Math.PI) / 180) * radius;
                    
                    return (
                      <motion.button
                        key={opt.id}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1, x, y }}
                        transition={{ delay: idx * 0.1 + 0.5, type: 'spring' }}
                        onClick={() => setSelectedOption(opt)}
                        className={`absolute w-16 h-16 rounded-2xl flex items-center justify-center border-2 transition-all group ${
                          selectedOption?.id === opt.id 
                            ? 'bg-dubai-gold border-dubai-gold text-dubai-navy shadow-[0_0_30px_rgba(212,175,55,0.5)]' 
                            : 'bg-dubai-navy border-white/10 text-dubai-gold hover:border-dubai-gold/50'
                        }`}
                      >
                        <div className="relative">
                          {opt.category === 'logistics' ? <TrendingUp size={24} /> :
                           opt.category === 'security' ? <ShieldAlert size={24} /> :
                           opt.category === 'human' ? <Brain size={24} /> : <Zap size={24} />}
                          
                          {/* Tooltip-like label */}
                          <div className="absolute top-20 left-1/2 -translate-x-1/2 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                            <div className="bg-black/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                              <p className="text-[10px] font-black text-white">{opt.title}</p>
                            </div>
                          </div>
                        </div>
                      </motion.button>
                    );
                  })}

                  {/* Center: Recommended Decision */}
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 1, type: 'spring' }}
                    className="relative z-20 w-48 h-48 rounded-full bg-gradient-to-br from-dubai-gold to-yellow-600 p-1 shadow-[0_0_60px_rgba(212,175,55,0.3)]"
                  >
                    <div className="w-full h-full rounded-full bg-dubai-navy flex flex-col items-center justify-center text-center p-4 border-4 border-dubai-navy">
                      <p className="text-[9px] font-black text-dubai-gold uppercase tracking-[0.2em] mb-2">أفضل قرار موصى به</p>
                      <h4 className="text-sm font-black text-white leading-tight mb-2">{bestOption?.title}</h4>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 size={14} className="text-emerald-400" />
                        <span className="text-xl font-black text-emerald-400">{bestOption?.successRate}%</span>
                      </div>
                    </div>
                    
                    {/* Pulsing Ring */}
                    <motion.div 
                      animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute inset-0 border-2 border-dubai-gold rounded-full -z-10"
                    />
                  </motion.div>

                  {/* Connecting Lines */}
                  <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
                    {currentOptions.map((opt) => (
                      <line 
                        key={opt.id}
                        x1="200" y1="200" 
                        x2={200 + Math.sin((opt.direction * Math.PI) / 180) * 160} 
                        y2={200 - Math.cos((opt.direction * Math.PI) / 180) * 160} 
                        stroke="var(--color-dubai-gold)" 
                        strokeWidth="1" 
                        strokeDasharray="4 4"
                      />
                    ))}
                  </svg>
                </div>

                {/* Selected Option Details */}
                <AnimatePresence>
                  {selectedOption && (
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="mt-12 w-full max-w-2xl bg-white/5 border border-white/10 rounded-[32px] p-8 backdrop-blur-xl"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                          <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 bg-dubai-gold/20 rounded-xl text-dubai-gold">
                              <Zap size={20} />
                            </div>
                            <h3 className="text-xl font-black text-white">{selectedOption.title}</h3>
                          </div>
                          <p className="text-sm text-gray-400 leading-relaxed mb-6">{selectedOption.description}</p>
                          <button className="w-full py-4 bg-dubai-gold text-dubai-navy rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-[1.02] transition-all shadow-lg shadow-dubai-gold/20 flex items-center justify-center gap-2">
                            <CheckCircle2 size={16} /> تنفيذ القرار المختار
                          </button>
                        </div>
                        
                        <div className="space-y-4">
                          {[
                            { label: 'نسبة النجاح المتوقعة', value: `${selectedOption.successRate}%`, icon: <TrendingUp size={14} />, color: 'text-emerald-400' },
                            { label: 'مستوى المخاطر', value: selectedOption.riskLevel, icon: <AlertTriangle size={14} />, color: selectedOption.riskLevel === 'Low' ? 'text-blue-400' : 'text-orange-400' },
                            { label: 'الأثر التشغيلي', value: selectedOption.operationalImpact, icon: <Target size={14} />, color: 'text-white' },
                            { label: 'الزمن المتوقع للتنفيذ', value: selectedOption.expectedTime, icon: <Clock size={14} />, color: 'text-dubai-gold' },
                          ].map((stat, i) => (
                            <div key={i} className="flex items-center justify-between p-3 bg-black/40 rounded-2xl border border-white/5">
                              <div className="flex items-center gap-3">
                                <span className="text-gray-500">{stat.icon}</span>
                                <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{stat.label}</span>
                              </div>
                              <span className={`text-xs font-black ${stat.color}`}>{stat.value}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ) : (
              <motion.div 
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center"
              >
                <div className="w-32 h-32 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6 border border-white/10">
                  <Compass size={48} className="text-gray-600" />
                </div>
                <h3 className="text-xl font-black text-white mb-2">بانتظار تحديد الموقف</h3>
                <p className="text-gray-500 text-sm">اختر أحد المواقف الحرجة من القائمة الجانبية لبدء عملية اتخاذ القرار الذكي</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Integration Footer */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: 'الرؤية الاستباقية', desc: 'تحليل التهديدات العالمية قبل وصولها', icon: <Radar className="text-blue-400" /> },
          { title: 'بصمة المخاطر', desc: 'تقييم المخاطر بناءً على الأنماط التاريخية', icon: <ShieldAlert className="text-red-400" /> },
          { title: 'محاكي السيناريوهات', desc: 'اختبار نتائج القرار قبل التنفيذ الفعلي', icon: <Target className="text-dubai-gold" /> },
        ].map((item, i) => (
          <div key={i} className="glass-card p-6 border-white/5 flex items-center gap-4 group hover:bg-white/5 transition-all">
            <div className="p-3 bg-black/40 rounded-2xl group-hover:scale-110 transition-transform">
              {item.icon}
            </div>
            <div>
              <h4 className="text-xs font-black text-white mb-1">{item.title}</h4>
              <p className="text-[10px] text-gray-500">{item.desc}</p>
            </div>
            <ArrowRight size={14} className="mr-auto text-gray-700 group-hover:text-white transition-colors" />
          </div>
        ))}
      </div>
    </motion.div>
  );
};
