import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Radar, CloudRain, Wind, Thermometer, RefreshCcw, AlertTriangle, Ship, MapPin, Info, Zap } from 'lucide-react';
import { GoogleGenAI, Type } from "@google/genai";

interface WeatherAlert {
  id: string;
  location: string;
  condition: string;
  temperature: number;
  windSpeed: string;
  waveHeight: string;
  visibility: string;
  impact: string;
  recommendation: string;
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  coords: [number, number]; // [x, y] for radar positioning (0-100)
}

export const SectionEarlyWarning = () => {
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [weatherAlerts, setWeatherAlerts] = useState<WeatherAlert[]>([]);
  const [selectedAlert, setSelectedAlert] = useState<WeatherAlert | null>(null);

  const fetchMaritimeWeather = async () => {
    setIsSyncing(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Get the current real-time meteorological data (as of March 2026) for these key maritime locations:
        1. Strait of Hormuz (مضيق هرمز)
        2. Bab el-Mandeb (باب المندب)
        3. Suez Canal (قناة السويس)
        4. Jebel Ali Port (ميناء جبل علي)
        5. Port of Singapore (ميناء سنغافورة)
        6. Port of Rotterdam (ميناء روتردام)
        
        For each location, provide:
        - location: Name in Arabic
        - condition: Weather condition in Arabic (e.g., عاصف, مشمس, ضبابي)
        - temperature: Current temp in Celsius
        - windSpeed: Wind speed in knots (e.g., 25 knots)
        - waveHeight: Wave height in meters (e.g., 2.5m)
        - visibility: Visibility in nautical miles (e.g., 5nm)
        - impact: Specific impact on Dubai Customs or trade operations in Arabic
        - recommendation: Actionable strategic recommendation for Dubai Customs in Arabic
        - severity: 'Low', 'Medium', 'High', or 'Critical' based on weather severity
        
        Return as a JSON array of objects.`,
        config: {
          responseMimeType: "application/json",
          tools: [{ googleSearch: {} }],
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                location: { type: Type.STRING },
                condition: { type: Type.STRING },
                temperature: { type: Type.NUMBER },
                windSpeed: { type: Type.STRING },
                waveHeight: { type: Type.STRING },
                visibility: { type: Type.STRING },
                impact: { type: Type.STRING },
                recommendation: { type: Type.STRING },
                severity: { type: Type.STRING, enum: ['Low', 'Medium', 'High', 'Critical'] }
              },
              required: ["location", "condition", "temperature", "windSpeed", "waveHeight", "visibility", "impact", "recommendation", "severity"]
            }
          }
        }
      });

      const data = JSON.parse(response.text);
      
      // Map to radar coordinates (simulated for visual effect)
      const mappedAlerts = data.map((item: any, index: number) => ({
        ...item,
        id: `weather-${index}`,
        // Distribute points on the radar circle
        coords: [
          50 + Math.cos((index * 60) * Math.PI / 180) * (30 + Math.random() * 15),
          50 + Math.sin((index * 60) * Math.PI / 180) * (30 + Math.random() * 15)
        ]
      }));

      setWeatherAlerts(mappedAlerts);
      setLastUpdate(new Date());
    } catch (error) {
      console.error("Failed to fetch maritime weather:", error);
    } finally {
      setIsSyncing(false);
    }
  };

  useEffect(() => {
    fetchMaritimeWeather();
    const interval = setInterval(fetchMaritimeWeather, 600000); // Every 10 mins
    return () => clearInterval(interval);
  }, []);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Critical': return 'text-red-500 bg-red-500/10 border-red-500/20';
      case 'High': return 'text-orange-500 bg-orange-500/10 border-orange-500/20';
      case 'Medium': return 'text-dubai-gold bg-dubai-gold/10 border-dubai-gold/20';
      default: return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20';
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black text-white flex items-center gap-4">
            <Radar className="text-dubai-gold animate-pulse w-8 h-8" /> 
            الرؤية الاستباقية العالمية (Global Early Warning Radar)
          </h2>
          <p className="text-gray-500 text-sm mt-2 font-bold uppercase tracking-widest">Live Meteorological & Geopolitical Intelligence</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-[10px] font-black text-dubai-gold/40 uppercase tracking-widest">آخر تحديث للبيانات</p>
            <p className="text-xs font-black text-white">{lastUpdate.toLocaleTimeString()}</p>
          </div>
          <button 
            onClick={fetchMaritimeWeather}
            disabled={isSyncing}
            className="glass-panel p-4 hover:bg-white/5 transition-all group border-white/10"
          >
            <RefreshCcw size={20} className={`${isSyncing ? 'animate-spin' : 'group-hover:rotate-180 transition-transform duration-500'}`} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Radar Map Container */}
        <div className="lg:col-span-8 glass-card p-8 min-h-[600px] relative overflow-hidden bg-gradient-to-br from-dubai-navy to-black">
          <div className="absolute inset-0 radar-grid opacity-10" />
          
          {/* Radar Circles */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-[500px] h-[500px] border border-white/5 rounded-full relative flex items-center justify-center">
              <div className="w-[350px] h-[350px] border border-white/5 rounded-full" />
              <div className="w-[200px] h-[200px] border border-white/5 rounded-full" />
              <div className="w-[50px] h-[50px] border border-dubai-gold/20 rounded-full bg-dubai-gold/5 flex items-center justify-center">
                <div className="w-2 h-2 bg-dubai-gold rounded-full animate-ping" />
              </div>
              
              {/* Radar Sweep */}
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 bg-gradient-to-tr from-dubai-gold/10 to-transparent rounded-full origin-center z-10"
              />

              {/* Weather Points on Radar */}
              {weatherAlerts.map((alert) => (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute z-20 cursor-pointer group"
                  style={{ left: `${alert.coords[0]}%`, top: `${alert.coords[1]}%` }}
                  onClick={() => setSelectedAlert(alert)}
                >
                  <div className={`w-4 h-4 rounded-full border-2 border-white shadow-lg relative ${
                    alert.severity === 'Critical' ? 'bg-red-500' : 
                    alert.severity === 'High' ? 'bg-orange-500' : 'bg-dubai-gold'
                  }`}>
                    <div className={`absolute inset-0 rounded-full animate-ping opacity-50 ${
                      alert.severity === 'Critical' ? 'bg-red-500' : 
                      alert.severity === 'High' ? 'bg-orange-500' : 'bg-dubai-gold'
                    }`} />
                  </div>
                  
                  {/* Label on Hover */}
                  <div className="absolute top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-30">
                    <div className="glass-panel px-3 py-1.5 border-white/20 text-[10px] font-black text-white shadow-2xl">
                      {alert.location}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="relative z-20">
            <h3 className="text-xl font-black text-white mb-2">نظام الرصد الجوي الاستراتيجي</h3>
            <p className="text-gray-500 text-sm font-bold">تتبع حي للظواهر الجوية المؤثرة على الممرات الملاحية العالمية</p>
          </div>

          {/* Radar Legend */}
          <div className="absolute bottom-8 left-8 z-20 flex gap-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">حرج (Critical)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-orange-500" />
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">مرتفع (High)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-dubai-gold" />
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">متوسط (Medium)</span>
            </div>
          </div>
        </div>

        {/* Alerts Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-black text-dubai-gold uppercase tracking-widest flex items-center gap-2">
              <AlertTriangle size={16} /> التنبيهات الجوية النشطة
            </h3>
            <span className="px-2 py-0.5 rounded bg-white/5 text-[10px] font-black text-gray-500">{weatherAlerts.length} نشط</span>
          </div>

          <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
            <AnimatePresence mode="popLayout">
              {weatherAlerts.map((alert) => (
                <motion.div 
                  layout
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  key={alert.id} 
                  onClick={() => setSelectedAlert(alert)}
                  className={`glass-card p-5 border-white/5 hover:bg-white/5 transition-all cursor-pointer group relative overflow-hidden ${selectedAlert?.id === alert.id ? 'border-dubai-gold/40 bg-white/5' : ''}`}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${getSeverityColor(alert.severity)}`}>
                        {alert.severity === 'Critical' ? <AlertTriangle size={16} /> : <CloudRain size={16} />}
                      </div>
                      <div>
                        <h4 className="text-sm font-black text-white group-hover:text-dubai-gold transition-colors">{alert.location}</h4>
                        <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">{alert.condition}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-white font-black text-sm">
                        <Thermometer size={12} className="text-dubai-gold" />
                        {alert.temperature}°C
                      </div>
                      <div className="flex items-center gap-1 text-gray-500 font-bold text-[9px] mt-1">
                        <Wind size={10} />
                        {alert.windSpeed}
                      </div>
                    </div>
                  </div>

                  <div className="bg-black/40 p-4 rounded-xl border border-white/5 relative z-10">
                    <p className="text-[9px] font-black text-dubai-gold uppercase tracking-widest mb-2 flex items-center gap-2">
                      <Info size={12} /> تحليل الأثر التشغيلي
                    </p>
                    <p className="text-xs text-gray-300 leading-relaxed">{alert.impact}</p>
                  </div>
                  
                  {/* Progress bar for severity */}
                  <div className="mt-4 h-1 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: alert.severity === 'Critical' ? '100%' : alert.severity === 'High' ? '75%' : '50%' }}
                      className={`h-full ${alert.severity === 'Critical' ? 'bg-red-500' : alert.severity === 'High' ? 'bg-orange-500' : 'bg-dubai-gold'}`}
                    />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {weatherAlerts.length === 0 && !isSyncing && (
              <div className="text-center py-12 glass-card border-dashed border-white/10">
                <Radar className="mx-auto text-gray-600 mb-4 opacity-20" size={48} />
                <p className="text-xs text-gray-500 font-black uppercase tracking-widest">لا توجد تنبيهات جوية حرجة حالياً</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Detail Modal Overlay */}
      <AnimatePresence>
        {selectedAlert && (
          <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedAlert(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg glass-card p-8 border-dubai-gold/30 shadow-2xl overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-dubai-gold/5 blur-3xl rounded-full -mr-16 -mt-16" />
              
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-8">
                  <div className="flex items-center gap-4">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border ${getSeverityColor(selectedAlert.severity)}`}>
                      {selectedAlert.severity === 'Critical' ? <AlertTriangle size={28} /> : <CloudRain size={28} />}
                    </div>
                    <div>
                      <h2 className="text-2xl font-black text-white">{selectedAlert.location}</h2>
                      <p className="text-dubai-gold text-xs font-black uppercase tracking-widest mt-1">{selectedAlert.condition} | {selectedAlert.severity} Risk</p>
                    </div>
                  </div>
                  <button onClick={() => setSelectedAlert(null)} className="text-gray-500 hover:text-white p-2">
                    <RefreshCcw className="rotate-45" size={24} />
                  </button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                  <div className="glass-panel p-4 border-white/5">
                    <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-1">درجة الحرارة</p>
                    <p className="text-xl font-black text-white">{selectedAlert.temperature}°C</p>
                  </div>
                  <div className="glass-panel p-4 border-white/5">
                    <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-1">سرعة الرياح</p>
                    <p className="text-xl font-black text-white">{selectedAlert.windSpeed}</p>
                  </div>
                  <div className="glass-panel p-4 border-white/5">
                    <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-1">ارتفاع الموج</p>
                    <p className="text-xl font-black text-white">{selectedAlert.waveHeight}</p>
                  </div>
                  <div className="glass-panel p-4 border-white/5">
                    <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-1">مدى الرؤية</p>
                    <p className="text-xl font-black text-white">{selectedAlert.visibility}</p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                      <h4 className="text-[10px] font-black text-dubai-gold uppercase tracking-widest mb-3 flex items-center gap-2">
                        <Info size={14} /> تحليل الأثر الاستراتيجي
                      </h4>
                      <p className="text-sm text-gray-300 leading-relaxed">
                        {selectedAlert.impact}
                      </p>
                    </div>
                    <div className="bg-dubai-gold/5 p-6 rounded-2xl border border-dubai-gold/20">
                      <h4 className="text-[10px] font-black text-dubai-gold uppercase tracking-widest mb-3 flex items-center gap-2">
                        <Zap size={14} /> التوصية الاستراتيجية
                      </h4>
                      <p className="text-sm text-white leading-relaxed font-bold">
                        {selectedAlert.recommendation}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <button className="flex-1 bg-dubai-gold text-dubai-navy py-4 rounded-xl text-xs font-black uppercase tracking-widest hover:scale-105 transition-transform">
                      تفعيل بروتوكول الطوارئ
                    </button>
                    <button className="px-6 bg-white/5 text-white border border-white/10 rounded-xl hover:bg-white/10 transition-colors">
                      <Ship size={20} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
