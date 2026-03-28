import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Globe, RefreshCcw, Map, Activity, AlertTriangle, X, Info, Bot, ShieldCheck, Settings, Eye, EyeOff, GripVertical, Link2, Users } from 'lucide-react';
import { GoogleGenAI, Type } from "@google/genai";
import { UserInfo, ResilienceMetrics, MapHotspot, UserRole } from '../types';
import { WorldMap } from './WorldMap';
import { SmartAlerts } from './SmartAlerts';
import { StrategicScenarioSimulator } from './StrategicScenarioSimulator';
import { SmartResponseEngine } from './SmartResponseEngine';
import { OfficialDirectiveTrigger } from './OfficialDirectiveTrigger';
import { GlobalNewsFeed } from './GlobalNewsFeed';
import { HRResilienceImpact } from './HRResilienceImpact';

export const SectionIntelligence = ({ 
  activeScenario, 
  setActiveScenario, 
  onScenarioChange,
  user,
  addNotification,
  dismissNotification,
  notifications
}: { 
  activeScenario: string | null,
  setActiveScenario: (id: string | null) => void,
  onScenarioChange?: (id: string | null) => void,
  user: UserInfo | null,
  addNotification: (event: any) => void,
  dismissNotification: (id: string) => void,
  notifications: any[]
}) => {
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [isSyncing, setIsSyncing] = useState(false);
  const [geoEvents, setGeoEvents] = useState<MapHotspot[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<MapHotspot | null>(null);
  const [showCustomizer, setShowCustomizer] = useState(false);
  
  const [visibleModules, setVisibleModules] = useState(() => {
    const defaults = {
      alerts: true,
      simulator: true,
      response: true,
      map: true,
      risk: true,
      directives: true,
      news: true,
      hrResilience: true,
      // Data Points
      tradeRoutes: true,
      impactLines: true,
      hotspots: true
    };
    const saved = localStorage.getItem('intelligence_settings');
    if (!saved) return defaults;
    try {
      return { ...defaults, ...JSON.parse(saved) };
    } catch (e) {
      return defaults;
    }
  });

  useEffect(() => {
    localStorage.setItem('intelligence_settings', JSON.stringify(visibleModules));
  }, [visibleModules]);

  const toggleModule = (moduleId: string) => {
    setVisibleModules((prev: any) => ({ ...prev, [moduleId]: !prev[moduleId] }));
  };

  const modules = [
    { id: 'alerts', name: 'التنبيهات الذكية', icon: AlertTriangle, category: 'module' },
    { id: 'simulator', name: 'محاكي السيناريوهات', icon: Activity, category: 'module' },
    { id: 'response', name: 'محرك الاستجابة', icon: Bot, category: 'module' },
    { id: 'map', name: 'الخارطة الجيوسياسية', icon: Map, category: 'module' },
    { id: 'risk', name: 'مؤشرات الخطر', icon: ShieldCheck, category: 'module' },
    { id: 'directives', name: 'التوجيهات الرسمية', icon: Info, category: 'module' },
    { id: 'news', name: 'الأخبار العالمية', icon: Globe, category: 'module' },
    { id: 'hrResilience', name: 'مرونة الموارد البشرية', icon: Users, category: 'module' },
    // Data Points
    { id: 'tradeRoutes', name: 'مسارات التجارة', icon: GripVertical, category: 'data' },
    { id: 'impactLines', name: 'خطوط التأثير', icon: Link2, category: 'data' },
    { id: 'hotspots', name: 'نقاط الخطر', icon: Activity, category: 'data' }
  ];

  const [riskMetrics, setRiskMetrics] = useState([
    { title: 'مضيق هرمز', status: 'مغلق', risk: 98, color: 'border-red-500', bg: 'bg-red-500/5', text: 'text-red-400', desc: 'توقف كامل لحركة الناقلات' },
    { title: 'باب المندب', status: 'نشط', risk: 95, color: 'border-red-500', bg: 'bg-red-500/5', text: 'text-red-400', desc: 'تهديدات أمنية مستمرة' },
    { title: 'البحر الأحمر', status: 'نشط', risk: 92, color: 'border-orange-500', bg: 'bg-orange-500/5', text: 'text-orange-400', desc: 'تحويل المسارات للشحن' },
  ]);

  const [challenges, setChallenges] = useState([
    { title: 'الاضطرابات اللوجستية العالمية', level: 'مرتفع', desc: 'تأخر في سلاسل التوريد البحرية بنسبة 15% نتيجة التوترات الإقليمية.', trend: '▲ 2.4%' },
    { title: 'الأمن السيبراني المتقدم', level: 'متوسط', desc: 'زيادة في محاولات الاختراق المعتمدة على الذكاء الاصطناعي التوليدي.', trend: '▲ 0.8%' },
    { title: 'نقص الكوادر التخصصية', level: 'متوسط', desc: 'حاجة ملحة لمفتشين جمركيين متخصصين في تحليل البيانات الضخمة.', trend: '▼ 1.2%' },
  ]);

  const fetchGeoEvents = async () => {
    setIsSyncing(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `List 6-8 major current geopolitical events (as of March 2026) that could impact global trade and Dubai Customs. 
        For each event, provide:
        - name: Short title of the event
        - coords: [longitude, latitude]
        - riskLevel: One of 'Critical', 'High', 'Medium', 'Low'
        - description: A brief summary of the event
        - impact: Specific impact on Dubai Customs or global trade
        - economicImpact: A summary of the event's effect on global trade and economies (1-2 sentences).
        - impactAnalysis: A brief AI-driven analysis (2-3 sentences) of its potential impact on specific Dubai Customs centers (e.g., Jebel Ali, DXB Cargo) or major trade routes.
        - strategicRecommendation: A brief strategic recommendation for Dubai Customs to mitigate the risk or capitalize on the opportunity.
        
        Return as a JSON array of objects.`,
        config: {
          responseMimeType: "application/json",
          tools: [{ googleSearch: {} }],
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                coords: { type: Type.ARRAY, items: { type: Type.NUMBER } },
                riskLevel: { type: Type.STRING, enum: ['Critical', 'High', 'Medium', 'Low'] },
                description: { type: Type.STRING },
                impact: { type: Type.STRING },
                economicImpact: { type: Type.STRING },
                impactAnalysis: { type: Type.STRING },
                strategicRecommendation: { type: Type.STRING }
              },
              required: ["name", "coords", "riskLevel", "description", "impact", "economicImpact", "impactAnalysis", "strategicRecommendation"]
            }
          }
        }
      });

      const events = JSON.parse(response.text);
      
      const riskColors: Record<string, string> = {
        'Critical': '#ef4444',
        'High': '#f97316',
        'Medium': '#eab308',
        'Low': '#22c55e'
      };

      const mappedEvents = events.map((e: any) => ({
        ...e,
        color: riskColors[e.riskLevel] || '#94a3b8'
      }));

      // Trigger notifications for new critical/high events
      mappedEvents.forEach((e: any) => {
        if (e.riskLevel === 'Critical' || e.riskLevel === 'High') {
          // Check if we already have this event to avoid duplicates on refresh
          const exists = geoEvents.some(prev => prev.name === e.name);
          if (!exists) {
            addNotification(e);
          }
        }
      });

      setGeoEvents(mappedEvents);
    } catch (error) {
      console.error("Failed to fetch geo events:", error);
      // Fallback
      setGeoEvents([
        { name: "Dubai", coords: [55.27, 25.20], color: "#d4af37", impact: "مركز العمليات الرئيسي", description: "استقرار العمليات الجمركية" },
        { name: "Hormuz", coords: [56.45, 26.58], color: "#ef4444", impact: "تأثير حرج", description: "إغلاق جزئي للممرات الملاحية" }
      ]);
    } finally {
      setLastUpdate(new Date());
      setIsSyncing(false);
    }
  };

  useEffect(() => {
    fetchGeoEvents();
    
    // Simulate weather event detection
    const weatherTimer = setTimeout(() => {
      const weatherEvent = {
        title: 'عاصفة رملية شديدة',
        status: 'تحذير',
        risk: 85,
        color: 'border-orange-500',
        bg: 'bg-orange-500/5',
        text: 'text-orange-400',
        desc: 'تأثير محتمل على عمليات جبل علي والمطار'
      };
      
      setRiskMetrics(prev => {
        if (prev.some(m => m.title === weatherEvent.title)) return prev;
        return [weatherEvent, ...prev.slice(0, 2)];
      });
      
      addNotification({
        name: 'تنبيه طقس: عاصفة رملية',
        impact: 'انخفاض الرؤية قد يؤثر على حركة الشحن في جبل علي ومطار آل مكتوم',
        riskLevel: 'High'
      });
    }, 5000);

    const interval = setInterval(() => {
      setRiskMetrics(prev => prev.map(m => ({
        ...m,
        risk: Math.min(100, Math.max(80, m.risk + (Math.random() > 0.5 ? 0.5 : -0.5)))
      })));
      setChallenges(prev => prev.map(c => ({
        ...c,
        trend: `${Math.random() > 0.5 ? '▲' : '▼'} ${(Math.random() * 3).toFixed(1)}%`
      })));
    }, 10000);
    
    return () => {
      clearInterval(interval);
      clearTimeout(weatherTimer);
    };
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-8 relative"
    >
      {/* Real-time Notifications Overlay */}
      <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[100] flex flex-col gap-3 w-full max-w-md px-4 pointer-events-none">
        <AnimatePresence>
          {notifications.map((n) => n.visible && (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, y: -50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
              className={`pointer-events-auto glass-card p-4 border-l-4 flex items-start gap-4 shadow-2xl backdrop-blur-xl ${
                n.type === 'Critical' ? 'border-l-red-500 bg-red-500/10' : 
                n.type === 'High' ? 'border-l-orange-500 bg-orange-500/10' : 'border-l-dubai-gold bg-dubai-gold/10'
              }`}
            >
              <div className={`p-2 rounded-lg ${
                n.type === 'Critical' ? 'bg-red-500/20 text-red-400' : 
                n.type === 'High' ? 'bg-orange-500/20 text-orange-400' : 'bg-dubai-gold/20 text-dubai-gold'
              }`}>
                <AlertTriangle size={20} className={n.type === 'Critical' ? 'animate-pulse' : ''} />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="text-xs font-black text-white uppercase tracking-widest">{n.title}</h4>
                  <button onClick={() => dismissNotification(n.id)} className="text-gray-500 hover:text-white transition-colors">
                    <X size={14} />
                  </button>
                </div>
                <p className="text-[10px] text-gray-400 leading-relaxed mb-3 line-clamp-2">{n.message}</p>
                <div className="flex gap-3">
                  <button className="text-[9px] font-black text-dubai-gold uppercase tracking-widest hover:underline">عرض التفاصيل</button>
                  <button onClick={() => dismissNotification(n.id)} className="text-[9px] font-black text-gray-500 uppercase tracking-widest hover:text-white">تجاهل</button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Customization Toggle */}
      <div className="fixed bottom-8 left-8 z-50">
        <button 
          onClick={() => setShowCustomizer(!showCustomizer)}
          className="w-14 h-14 rounded-full bg-dubai-gold text-dubai-navy shadow-2xl flex items-center justify-center hover:scale-110 transition-transform group relative"
        >
          <Settings size={24} className={showCustomizer ? 'rotate-90' : 'group-hover:rotate-45 transition-transform duration-500'} />
          <div className="absolute -top-12 right-0 bg-dubai-navy text-dubai-gold text-[10px] font-black px-3 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-dubai-gold/30">
            تخصيص واجهة الاستخبارات
          </div>
        </button>

        <AnimatePresence>
          {showCustomizer && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="absolute bottom-20 left-0 w-72 glass-card p-6 border-dubai-gold/30 shadow-2xl"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xs font-black text-white uppercase tracking-widest">تخصيص الوحدات</h3>
                <button onClick={() => setShowCustomizer(false)} className="text-gray-500 hover:text-white">
                  <X size={16} />
                </button>
              </div>
              <div className="space-y-6 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                <div>
                  <h4 className="text-[9px] font-black text-dubai-gold uppercase tracking-widest mb-3 opacity-50">الوحدات الاستخباراتية</h4>
                  <div className="space-y-2">
                    {modules.filter(m => m.category === 'module').map((m) => (
                      <button
                        key={m.id}
                        onClick={() => toggleModule(m.id)}
                        className={`w-full flex items-center justify-between p-3 rounded-xl border transition-all ${
                          visibleModules[m.id] 
                            ? 'bg-dubai-gold/10 border-dubai-gold/30 text-white' 
                            : 'bg-white/5 border-white/5 text-gray-500'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <m.icon size={16} className={visibleModules[m.id] ? 'text-dubai-gold' : 'text-gray-600'} />
                          <span className="text-[10px] font-black uppercase tracking-widest">{m.name}</span>
                        </div>
                        {visibleModules[m.id] ? <Eye size={14} /> : <EyeOff size={14} />}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-[9px] font-black text-dubai-gold uppercase tracking-widest mb-3 opacity-50">نقاط البيانات (Data Points)</h4>
                  <div className="space-y-2">
                    {modules.filter(m => m.category === 'data').map((m) => (
                      <button
                        key={m.id}
                        onClick={() => toggleModule(m.id)}
                        className={`w-full flex items-center justify-between p-3 rounded-xl border transition-all ${
                          visibleModules[m.id] 
                            ? 'bg-blue-500/10 border-blue-500/30 text-white' 
                            : 'bg-white/5 border-white/5 text-gray-500'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <m.icon size={16} className={visibleModules[m.id] ? 'text-blue-400' : 'text-gray-600'} />
                          <span className="text-[10px] font-black uppercase tracking-widest">{m.name}</span>
                        </div>
                        {visibleModules[m.id] ? <Eye size={14} /> : <EyeOff size={14} />}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-white/10">
                <p className="text-[8px] text-gray-500 font-bold leading-relaxed">
                  * يتم حفظ تفضيلاتك تلقائياً بناءً على دورك الوظيفي وأولوياتك الاستراتيجية.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Alerts Section */}
      {visibleModules.alerts && <SmartAlerts />}

      {/* Strategic Simulator & HR Resilience */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {visibleModules.simulator && (
          <div className="lg:col-span-1">
            <StrategicScenarioSimulator 
              activeScenario={activeScenario}
              onScenarioChange={setActiveScenario}
            />
          </div>
        )}
        {visibleModules.hrResilience && (
          <div className="lg:col-span-2">
            <HRResilienceImpact />
          </div>
        )}
      </div>

      {/* Smart Response Engine */}
      {visibleModules.response && (
        <SmartResponseEngine activeScenario={activeScenario} role={user?.role || UserRole.DIRECTOR_GENERAL} />
      )}

      {/* Live Map Header */}
      {visibleModules.map && (
        <>
          <div className="glass-card p-8 bg-gradient-to-br from-dubai-navy to-dubai-purple/20 border-dubai-gold/20 relative overflow-hidden">
            <div className="absolute inset-0 ai-grid opacity-10" />
            <div className="relative z-10 flex flex-col lg:flex-row justify-between items-center gap-8">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-dubai-gold/10 border border-dubai-gold/30 flex items-center justify-center">
                    <Globe className="text-dubai-gold w-6 h-6 animate-spin-slow" />
                  </div>
                  <h2 className="text-3xl font-black text-white font-display">مركز الاستخبارات الجيوسياسية المباشر</h2>
                </div>
                <p className="text-gray-400 text-lg leading-relaxed max-w-2xl">
                  تحليل مباشر للأحداث العالمية وتأثيرها على سلاسل التوريد والعمليات الجمركية في دبي. يتم تحديث البيانات عبر محرك الذكاء الاصطناعي الاستراتيجي باستخدام البحث المباشر.
                </p>
              </div>
              <div className="flex flex-col items-end gap-3">
                <button 
                  onClick={fetchGeoEvents}
                  disabled={isSyncing}
                  className="glass-panel px-6 py-3 flex items-center gap-3 hover:bg-white/5 transition-all group"
                >
                  <RefreshCcw size={16} className={`${isSyncing ? 'animate-spin' : 'group-hover:rotate-180 transition-transform duration-500'}`} />
                  <span className="text-xs font-black uppercase tracking-widest">تحديث البيانات المباشرة</span>
                </button>
                <div className="text-[10px] font-black text-dubai-gold/40 uppercase tracking-[4px]">
                  آخر مزامنة: {lastUpdate.toLocaleTimeString()}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Interactive Map */}
            <div className="lg:col-span-2 glass-card p-6 min-h-[500px] flex flex-col">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
                  <Map size={16} className="text-dubai-gold" /> خارطة التهديدات والفرص العالمية
                </h3>
                <div className="flex gap-2">
                  <span className="px-2 py-1 rounded bg-red-500/10 text-red-500 text-[9px] font-black border border-red-500/20">تهديد حرج</span>
                  <span className="px-2 py-1 rounded bg-blue-500/10 text-blue-500 text-[9px] font-black border border-blue-500/20">فرصة نمو</span>
                </div>
              </div>
              <div className="flex-1 bg-black/20 rounded-2xl border border-white/5 relative overflow-hidden">
                <WorldMap 
                  hotspots={geoEvents} 
                  onHotspotClick={(event) => setSelectedEvent(event)} 
                  selectedHotspotName={selectedEvent?.name}
                />
              </div>
            </div>

            {/* Event Analysis Sidebar */}
            <div className="space-y-6">
              <h3 className="text-sm font-black text-white uppercase tracking-widest mb-4 flex items-center gap-2">
                <Activity size={16} className="text-dubai-gold" /> تحليل الأحداث الجارية
              </h3>
              <div className="space-y-4 max-h-[450px] overflow-y-auto pr-2 scrollbar-hide">
                {geoEvents.map((event, i) => (
                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    key={i} 
                    onClick={() => setSelectedEvent(event)}
                    className={`glass-panel p-4 border-white/5 hover:border-dubai-gold/30 transition-all cursor-pointer group relative overflow-hidden ${
                      selectedEvent?.name === event.name ? 'border-dubai-gold/50 bg-dubai-gold/5 shadow-[0_0_15px_rgba(212,175,55,0.1)]' : ''
                    }`}
                  >
                    <div className="absolute top-0 right-0 w-1 h-full" style={{ backgroundColor: event.color }} />
                    {selectedEvent?.name === event.name && (
                      <motion.div 
                        layoutId="active-indicator"
                        className="absolute inset-0 bg-dubai-gold/5 pointer-events-none"
                      />
                    )}
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-xs font-black text-white group-hover:text-dubai-gold transition-colors">{event.name}</h4>
                      <span className={`text-[8px] font-black px-2 py-0.5 rounded border uppercase tracking-widest`} style={{ 
                        backgroundColor: `${event.color}10`, 
                        color: event.color,
                        borderColor: `${event.color}30`
                      }}>
                        {event.riskLevel}
                      </span>
                    </div>
                    <p className="text-[10px] text-gray-400 leading-relaxed mb-3 line-clamp-2">{event.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Activity size={10} className="text-dubai-gold" />
                        <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest">تأثير دبي: {event.impact}</span>
                      </div>
                      <Info size={12} className="text-gray-600 group-hover:text-dubai-gold transition-colors" />
                    </div>
                  </motion.div>
                ))}
                {geoEvents.length === 0 && (
                  <div className="text-center py-12">
                    <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
                      <RefreshCcw className="text-gray-600 animate-spin" />
                    </div>
                    <p className="text-xs text-gray-600 font-black uppercase tracking-widest">جاري تحليل الأحداث العالمية...</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      )}

      {/* Risk Metrics Grid */}
      {visibleModules.risk && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {riskMetrics.map((metric, i) => (
            <div key={i} className={`glass-card p-6 border-l-4 ${metric.color} ${metric.bg}`}>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="text-xs font-black text-white mb-1">{metric.title}</h4>
                  <p className="text-[10px] text-gray-500">{metric.desc}</p>
                </div>
                <span className={`text-[10px] font-black px-2 py-1 rounded bg-white/5 ${metric.text}`}>{metric.status}</span>
              </div>
              <div className="flex items-end justify-between">
                <div className="text-2xl font-black text-white font-display">{metric.risk}%</div>
                <div className="text-[10px] font-black text-gray-600 uppercase tracking-widest">مؤشر الخطر</div>
              </div>
              <div className="mt-4 h-1 bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${metric.risk}%` }}
                  className={`h-full ${metric.text === 'text-red-400' ? 'bg-red-500' : 'bg-orange-500'}`} 
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Official Directive / Operational Trigger */}
      {visibleModules.directives && <OfficialDirectiveTrigger />}

      {/* Global News Section */}
      {visibleModules.news && <GlobalNewsFeed />}

      {/* Event Detail Side Panel */}
      <AnimatePresence>
        {selectedEvent && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedEvent(null)}
              className="fixed inset-0 z-[1000] bg-black/40 backdrop-blur-sm lg:hidden"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full max-w-md z-[1100] glass-card border-l border-dubai-gold/30 shadow-2xl overflow-y-auto custom-scrollbar"
            >
              <div className="sticky top-0 z-20 bg-dubai-navy/80 backdrop-blur-md p-6 border-b border-white/10 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-dubai-gold/10 border border-dubai-gold/30 flex items-center justify-center">
                    <ShieldCheck className="text-dubai-gold w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-black text-dubai-gold uppercase tracking-widest">تحليل استخباراتي</h3>
                    <p className="text-[10px] text-gray-400 font-mono uppercase">{selectedEvent.riskLevel} Risk Level</p>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedEvent(null)}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors text-gray-400 hover:text-white"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="p-8 space-y-8">
                {/* Header */}
                <div>
                  <h2 className="text-2xl font-black text-white font-display leading-tight mb-4">{selectedEvent.name}</h2>
                  <div className="flex items-center gap-4 text-[10px] text-gray-500 font-mono">
                    <span className="flex items-center gap-1"><Map size={12} /> {selectedEvent.coords[1].toFixed(2)}°N, {selectedEvent.coords[0].toFixed(2)}°E</span>
                    <span className="w-1 h-1 rounded-full bg-white/20" />
                    <span className="flex items-center gap-1"><RefreshCcw size={12} /> {new Date().toLocaleTimeString()}</span>
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-3">
                  <h4 className="text-[10px] font-black text-dubai-gold uppercase tracking-widest flex items-center gap-2">
                    <Info size={14} /> وصف الحدث الجيوسياسي
                  </h4>
                  <div className="glass-panel p-4 border-white/5 bg-white/5">
                    <p className="text-sm text-gray-300 leading-relaxed">{selectedEvent.description}</p>
                  </div>
                </div>

                {/* Immediate Impact */}
                <div className="space-y-3">
                  <h4 className="text-[10px] font-black text-dubai-gold uppercase tracking-widest flex items-center gap-2">
                    <Activity size={14} /> التأثير المباشر على التجارة
                  </h4>
                  <div className="glass-panel p-4 border-white/5 bg-white/5">
                    <p className="text-sm text-gray-300 leading-relaxed">{selectedEvent.impact}</p>
                  </div>
                </div>

                {/* Economic Impact */}
                {selectedEvent.economicImpact && (
                  <div className="space-y-3">
                    <h4 className="text-[10px] font-black text-dubai-gold uppercase tracking-widest flex items-center gap-2">
                      <Globe size={14} /> الأثر الاقتصادي العالمي
                    </h4>
                    <div className="glass-panel p-4 border-white/5 bg-white/5">
                      <p className="text-sm text-gray-300 leading-relaxed">{selectedEvent.economicImpact}</p>
                    </div>
                  </div>
                )}

                {/* AI Impact Analysis */}
                <div className="space-y-3">
                  <h4 className="text-[10px] font-black text-dubai-gold uppercase tracking-widest flex items-center gap-2">
                    <Bot size={14} /> تحليل الذكاء الاصطناعي للأثر
                  </h4>
                  <div className="glass-panel p-5 border-blue-500/30 bg-blue-500/5 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 blur-2xl rounded-full -mr-12 -mt-12 group-hover:bg-blue-500/20 transition-colors" />
                    <p className="text-sm text-blue-100 italic leading-relaxed relative z-10">
                      "{selectedEvent.impactAnalysis}"
                    </p>
                  </div>
                </div>

                {/* Strategic Recommendations */}
                <div className="space-y-3">
                  <h4 className="text-[10px] font-black text-dubai-gold uppercase tracking-widest flex items-center gap-2">
                    <ShieldCheck size={14} /> التوصيات الاستراتيجية (جمارك دبي)
                  </h4>
                  <div className="glass-panel p-5 border-emerald-500/30 bg-emerald-500/5 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/10 blur-2xl rounded-full -mr-12 -mt-12 group-hover:bg-emerald-500/20 transition-colors" />
                    <div className="flex gap-3 relative z-10">
                      <div className="mt-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      </div>
                      <p className="text-sm text-emerald-100/90 leading-relaxed">
                        {selectedEvent.strategicRecommendation}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="pt-6 grid grid-cols-2 gap-4">
                  <button className="bg-dubai-gold text-dubai-navy py-3 rounded-xl text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-transform">
                    تفعيل خطة الطوارئ
                  </button>
                  <button className="bg-white/10 text-white py-3 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white/20 transition-colors">
                    إرسال تقرير للمدير
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
