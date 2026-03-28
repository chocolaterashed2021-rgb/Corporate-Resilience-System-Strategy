import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Globe, RefreshCcw, TrendingUp, Ship, Cpu, Copy, Building2, LayoutDashboard } from 'lucide-react';
import { GoogleGenAI, Type } from "@google/genai";
import { GlobalNews } from '../types';

export const GlobalNewsFeed = () => {
  const [news, setNews] = useState<GlobalNews[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchNews = async () => {
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: "Fetch 3 major global news items (March 2026) and analyze their impact on: 1. Global Economy, 2. Dubai Customs, 3. Customs Departments, 4. Customs Centers. Return as a JSON array of objects matching the GlobalNews interface.",
        config: {
          responseMimeType: "application/json",
          tools: [{ googleSearch: {} }],
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                title: { type: Type.STRING },
                summary: { type: Type.STRING },
                impactEconomy: { type: Type.STRING },
                impactDubaiCustoms: { type: Type.STRING },
                impactDepartments: { type: Type.STRING },
                impactCenters: { type: Type.STRING },
                timestamp: { type: Type.STRING },
                source: { type: Type.STRING },
                category: { type: Type.STRING, enum: ['geopolitics', 'economy', 'trade', 'technology'] }
              },
              required: ["id", "title", "summary", "impactEconomy", "impactDubaiCustoms", "impactDepartments", "impactCenters", "timestamp", "source", "category"]
            }
          }
        }
      });

      const data = JSON.parse(response.text);
      setNews(data);
    } catch (error) {
      console.error("News Fetch Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  const getCategoryStyles = (category: string) => {
    switch (category) {
      case 'geopolitics':
        return { color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/20', icon: <Globe size={10} /> };
      case 'economy':
        return { color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', icon: <TrendingUp size={10} /> };
      case 'trade':
        return { color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20', icon: <Ship size={10} /> };
      case 'technology':
        return { color: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/20', icon: <Cpu size={10} /> };
      default:
        return { color: 'text-dubai-gold', bg: 'bg-dubai-gold/10', border: 'border-dubai-gold/20', icon: <Globe size={10} /> };
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
          <Globe size={16} className="text-dubai-gold" /> موجز الأخبار العالمية والتحليل الاستراتيجي
        </h3>
        <button 
          onClick={fetchNews}
          disabled={loading}
          className="glass-panel px-4 py-2 flex items-center gap-2 hover:bg-white/5 transition-all"
        >
          <RefreshCcw size={14} className={loading ? 'animate-spin' : ''} />
          <span className="text-[10px] font-black uppercase">تحديث الأخبار</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {loading ? (
          <div className="py-20 text-center">
            <RefreshCcw className="w-8 h-8 text-dubai-gold animate-spin mx-auto mb-4" />
            <p className="text-xs font-black text-gray-500 uppercase tracking-widest">جاري تحليل الأخبار العالمية...</p>
          </div>
        ) : (
          news.map((item) => {
            const styles = getCategoryStyles(item.category);
            return (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                key={item.id} 
                className="glass-card p-6 border-white/5 hover:border-dubai-gold/20 transition-all"
              >
                <div className="flex flex-col lg:flex-row gap-8">
                  <div className="lg:w-1/3">
                    <div className="flex items-center gap-2 mb-3">
                      <span className={`px-2 py-0.5 rounded ${styles.bg} ${styles.color} text-[9px] font-black uppercase border ${styles.border} flex items-center gap-1.5`}>
                        {styles.icon}
                        {item.category}
                      </span>
                      <span className="text-[9px] text-gray-600 font-mono">{item.timestamp}</span>
                    </div>
                    <h4 className="text-lg font-black text-white mb-3 leading-tight">{item.title}</h4>
                  <p className="text-xs text-gray-400 leading-relaxed mb-4">{item.summary}</p>
                  <div className="text-[10px] text-gray-600 font-black uppercase tracking-widest flex justify-between items-center">
                    <span>المصدر: {item.source}</span>
                    <button 
                      onClick={() => navigator.clipboard.writeText(`${item.title}\n\n${item.summary}\n\nتحليل الأثر:\n- الاقتصاد: ${item.impactEconomy}\n- جمارك دبي: ${item.impactDubaiCustoms}`)}
                      className="p-2 rounded-xl hover:bg-white/10 transition-all text-gray-500 hover:text-dubai-gold flex items-center gap-2"
                      title="نسخ التحليل"
                    >
                      <Copy size={12} />
                      <span className="text-[8px] font-black uppercase tracking-widest">نسخ التحليل</span>
                    </button>
                  </div>
                </div>

                <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                    <h5 className="text-[10px] font-black text-dubai-gold uppercase tracking-widest mb-2 flex items-center gap-2">
                      <TrendingUp size={12} /> التأثير على الاقتصاد العالمي
                    </h5>
                    <p className="text-[11px] text-gray-300 leading-relaxed">{item.impactEconomy}</p>
                  </div>
                  <div className="p-4 bg-dubai-gold/5 rounded-2xl border border-dubai-gold/10">
                    <h5 className="text-[10px] font-black text-dubai-gold uppercase tracking-widest mb-2 flex items-center gap-2">
                      <Building2 size={12} /> التأثير على جمارك دبي
                    </h5>
                    <p className="text-[11px] text-gray-300 leading-relaxed">{item.impactDubaiCustoms}</p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                    <h5 className="text-[10px] font-black text-dubai-gold uppercase tracking-widest mb-2 flex items-center gap-2">
                      <LayoutDashboard size={12} /> التأثير على الإدارات الجمركية
                    </h5>
                    <p className="text-[11px] text-gray-300 leading-relaxed">{item.impactDepartments}</p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                    <h5 className="text-[10px] font-black text-dubai-gold uppercase tracking-widest mb-2 flex items-center gap-2">
                      <Ship size={12} /> التأثير على المراكز الجمركية
                    </h5>
                    <p className="text-[11px] text-gray-300 leading-relaxed">{item.impactCenters}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })
      )}
      </div>
    </div>
  );
};
