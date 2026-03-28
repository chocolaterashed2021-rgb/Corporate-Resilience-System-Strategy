import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, CloudRain, Wind, Thermometer, RefreshCcw, AlertTriangle, CloudSun } from 'lucide-react';
import { WorldMap } from './WorldMap';
import { ResourceDeployment } from './ResourceDeployment';
import { MapHotspot } from '../types';
import { GoogleGenAI, Type } from "@google/genai";

interface SectionCrisisMapProps {
  isActive: boolean;
  onToggle: () => void;
}

export const SectionCrisisMap = ({ isActive, onToggle }: SectionCrisisMapProps) => {
  const [hotspots, setHotspots] = useState<MapHotspot[]>([
    { name: "دبي", coords: [55.2708, 25.2048], color: "#d4af37", description: "جاري جلب بيانات الطقس..." },
    { name: "مضيق هرمز", coords: [56.45, 26.58], color: isActive ? "#ff0000" : "#ef4444", description: "جاري جلب بيانات الطقس..." },
    { name: "الخليج العربي", coords: [51.0, 26.0], color: "#3b82f6", description: "جاري جلب بيانات الطقس..." },
    { name: "بحر العرب", coords: [63.0, 15.0], color: "#10b981", description: "جاري جلب بيانات الطقس..." },
    { name: "باب المندب", coords: [43.3, 12.6], color: "#f59e0b", description: "جاري جلب بيانات الطقس..." },
    { name: "البحر الأحمر", coords: [38.0, 20.0], color: "#8b5cf6", description: "جاري جلب بيانات الطقس..." },
    { name: "سنغافورة", coords: [103.8198, 1.3521], color: "#6366f1", description: "جاري جلب بيانات الطقس..." },
    { name: "روتردام", coords: [4.4777, 51.9225], color: "#14b8a6", description: "جاري جلب بيانات الطقس..." }
  ]);
  const [isSyncing, setIsSyncing] = useState(false);
  const [weatherAlerts, setWeatherAlerts] = useState<any[]>([]);

  const fetchWeatherIntelligence = async () => {
    setIsSyncing(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Get the current weather conditions (as of March 2026) for the following maritime and trade hubs:
        Dubai, Strait of Hormuz, Arabian Gulf, Arabian Sea, Bab el-Mandeb, Red Sea, Singapore, Rotterdam.
        
        For each location, provide:
        - name: The location name
        - condition: Current weather (e.g., Sunny, Stormy, Foggy, High Winds)
        - temperature: Current temperature in Celsius
        - riskImpact: How this weather impacts maritime trade or customs operations (1-2 sentences)
        - riskLevel: 'Low', 'Medium', 'High', 'Critical'
        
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
                condition: { type: Type.STRING },
                temperature: { type: Type.NUMBER },
                riskImpact: { type: Type.STRING },
                riskLevel: { type: Type.STRING, enum: ['Low', 'Medium', 'High', 'Critical'] }
              },
              required: ["name", "condition", "temperature", "riskImpact", "riskLevel"]
            }
          }
        }
      });

      const weatherData = JSON.parse(response.text);
      
      const updatedHotspots = hotspots.map(h => {
        const weather = weatherData.find((w: any) => 
          w.name.toLowerCase().includes(h.name.toLowerCase()) || 
          h.name.toLowerCase().includes(w.name.toLowerCase())
        );
        
        if (weather) {
          let riskColor = h.color;
          if (weather.riskLevel === 'Critical') riskColor = '#ef4444';
          else if (weather.riskLevel === 'High') riskColor = '#f59e0b';
          
          return {
            ...h,
            color: isActive ? (weather.riskLevel === 'Critical' ? '#ff0000' : riskColor) : riskColor,
            description: `${weather.condition}, ${weather.temperature}°C`,
            impact: weather.riskImpact,
            riskLevel: weather.riskLevel
          };
        }
        return h;
      });

      setHotspots(updatedHotspots);
      setWeatherAlerts(weatherData.filter((w: any) => w.riskLevel === 'High' || w.riskLevel === 'Critical'));
    } catch (error) {
      console.error("Failed to fetch weather intelligence:", error);
    } finally {
      setIsSyncing(false);
    }
  };

  useEffect(() => {
    fetchWeatherIntelligence();
    const interval = setInterval(fetchWeatherIntelligence, 300000); // Update every 5 minutes
    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`glass-card p-8 min-h-[600px] relative overflow-hidden transition-all duration-1000 ${isActive ? 'border-red-500/50 shadow-[0_0_50px_rgba(239,68,68,0.2)]' : ''}`}
    >
      <div className={`absolute inset-0 transition-colors duration-1000 ${isActive ? 'bg-red-900/20' : 'bg-dubai-navy/50'}`} />
      <div className="relative z-10">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-black text-white font-display">خارطة العمليات العالمية المباشرة</h2>
            <p className="text-dubai-gold/60 text-xs mt-2 uppercase tracking-[4px] font-bold">Global Strategic Operations Map</p>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={onToggle}
              className={`px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${
                isActive 
                ? 'bg-red-600 text-white shadow-[0_0_20px_rgba(220,38,38,0.5)] animate-pulse' 
                : 'bg-white/10 text-white hover:bg-white/20 border border-white/10'
              }`}
            >
              {isActive ? 'إيقاف خطة الاستجابة' : 'تفعيل خطة الاستجابة (أ)'}
            </button>
            <div className="glass-panel px-6 py-3 flex items-center gap-3">
              <div className={`w-3 h-3 rounded-full animate-ping ${isActive ? 'bg-red-500' : 'bg-dubai-gold'}`} />
              <span className="text-xs font-black">{isActive ? 'حالة الطوارئ: مفعلة' : 'تنبيه استراتيجي: مضيق هرمز'}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3 glass-panel h-[500px] border-white/10 relative overflow-hidden bg-black/20">
             <WorldMap hotspots={hotspots} />
             
             {/* Weather Intelligence Overlay */}
             <div className="absolute top-4 right-4 z-20 flex flex-col gap-2">
                <button 
                  onClick={fetchWeatherIntelligence}
                  disabled={isSyncing}
                  className="glass-panel p-3 flex items-center gap-2 hover:bg-white/10 transition-all border-white/10"
                >
                  <RefreshCcw size={14} className={isSyncing ? 'animate-spin' : ''} />
                  <span className="text-[10px] font-black uppercase tracking-widest">تحديث الطقس</span>
                </button>
                
                <AnimatePresence>
                  {weatherAlerts.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="glass-panel p-4 border-red-500/30 bg-red-500/5 max-w-[250px]"
                    >
                      <div className="flex items-center gap-2 mb-2 text-red-500">
                        <AlertTriangle size={14} />
                        <span className="text-[10px] font-black uppercase tracking-widest">تنبيهات جوية حرجة</span>
                      </div>
                      <div className="space-y-2">
                        {weatherAlerts.map((alert, i) => (
                          <div key={i} className="text-[9px] text-gray-300 leading-relaxed border-b border-white/5 pb-1 last:border-0">
                            <span className="font-bold text-white">{alert.name}:</span> {alert.condition} - {alert.riskImpact}
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
             </div>

             {/* Weather Status Bar */}
             <div className="absolute bottom-4 left-4 z-20 flex gap-3">
                <div className="glass-panel px-4 py-2 flex items-center gap-3 border-white/10">
                  <CloudSun size={14} className="text-dubai-gold" />
                  <div className="flex flex-col">
                    <span className="text-[8px] text-gray-500 uppercase font-bold">حالة الطقس العالمية</span>
                    <span className="text-[10px] text-white font-black">{isSyncing ? 'جاري التحديث...' : 'مستقرة نسبياً'}</span>
                  </div>
                </div>
                <div className="glass-panel px-4 py-2 flex items-center gap-3 border-white/10">
                  <Wind size={14} className="text-blue-400" />
                  <div className="flex flex-col">
                    <span className="text-[8px] text-gray-500 uppercase font-bold">سرعة الرياح</span>
                    <span className="text-[10px] text-white font-black">12-18 عقدة</span>
                  </div>
                </div>
             </div>
          </div>

          <div className="space-y-4">
            {/* Resource Deployment Section */}
            <ResourceDeployment isActive={isActive} />

            <h3 className="text-xs font-black text-dubai-gold uppercase tracking-widest mb-4">تحليل الأثر اللحظي</h3>
            {[
              { label: 'سلاسل التوريد', value: 72, status: 'critical' },
              { label: 'تكلفة الشحن', value: 15, status: 'warning' },
              { label: 'زمن الوصول', value: 24, status: 'warning' },
            ].map((item, i) => (
              <div key={i} className="glass-panel p-4 border-white/5">
                <div className="flex justify-between mb-2">
                  <span className="text-[10px] font-black text-gray-400">{item.label}</span>
                  <span className={`text-[10px] font-black ${item.status === 'critical' ? 'text-red-500' : 'text-yellow-500'}`}>+{item.value}%</span>
                </div>
                <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                  <div className={`h-full ${item.status === 'critical' ? 'bg-red-500' : 'bg-yellow-500'}`} style={{ width: `${item.value}%` }} />
                </div>
              </div>
            ))}
            
            <div className="pt-6">
              <button className="w-full bg-red-600 text-white font-black py-4 rounded-xl text-xs shadow-xl hover:bg-red-500 transition-all">تفعيل خطة الاستجابة (أ)</button>
              <p className="text-[9px] text-gray-500 mt-3 text-center leading-relaxed">8 مراكز جمركية متأثرة حالياً.<br/>3 مسارات بديلة متاحة للتفعيل.</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
