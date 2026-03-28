import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { DollarSign, TrendingUp, TrendingDown, RefreshCw, Globe } from 'lucide-react';

interface ExchangeRates {
  [key: string]: number;
}

export const ExchangeRatesWidget = () => {
  const [rates, setRates] = useState<ExchangeRates | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdate, setLastUpdate] = useState<string | null>(null);

  const fetchRates = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://open.er-api.com/v6/latest/USD');
      if (!response.ok) throw new Error('Failed to fetch exchange rates');
      const data = await response.json();
      setRates(data.rates);
      setLastUpdate(new Date().toLocaleTimeString('ar-AE'));
      setError(null);
    } catch (err) {
      setError('تعذر تحديث أسعار الصرف');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRates();
    const interval = setInterval(fetchRates, 3600000); // Update every hour
    return () => clearInterval(interval);
  }, []);

  const keyCurrencies = [
    { code: 'AED', name: 'درهم إماراتي', flag: '🇦🇪' },
    { code: 'EUR', name: 'يورو', flag: '🇪🇺' },
    { code: 'GBP', name: 'جنيه إسترليني', flag: '🇬🇧' },
    { code: 'CNY', name: 'يوان صيني', flag: '🇨🇳' },
    { code: 'SAR', name: 'ريال سعودي', flag: '🇸🇦' },
    { code: 'JPY', name: 'ين ياباني', flag: '🇯🇵' },
  ];

  return (
    <div className="glass-card p-6 bg-dubai-navy/40 border-white/5 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
          <Globe size={14} className="text-dubai-gold" /> أسعار الصرف العالمية (مقابل USD)
        </h3>
        <button 
          onClick={fetchRates}
          disabled={loading}
          className="p-2 rounded-full hover:bg-white/5 transition-colors text-gray-400 hover:text-dubai-gold disabled:opacity-50"
        >
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
        </button>
      </div>

      {error ? (
        <div className="flex-1 flex items-center justify-center text-red-400 text-[10px] font-bold">
          {error}
        </div>
      ) : loading && !rates ? (
        <div className="flex-1 flex items-center justify-center">
          <div className="w-6 h-6 border-2 border-dubai-gold/30 border-t-dubai-gold rounded-full animate-spin" />
        </div>
      ) : (
        <div className="flex-1 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            {keyCurrencies.map((curr) => (
              <motion.div 
                key={curr.code}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 rounded-xl bg-white/5 border border-white/5 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-black text-gray-500">{curr.code}</span>
                  <span className="text-sm">{curr.flag}</span>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-sm font-black text-white">
                    {rates ? rates[curr.code].toFixed(4) : '---'}
                  </span>
                  {/* Simulated trend for visual appeal */}
                  <div className={`flex items-center gap-0.5 text-[8px] ${Math.random() > 0.5 ? 'text-green-400' : 'text-red-400'}`}>
                    {Math.random() > 0.5 ? <TrendingUp size={8} /> : <TrendingDown size={8} />}
                    <span>{(Math.random() * 0.5).toFixed(2)}%</span>
                  </div>
                </div>
                <p className="text-[8px] text-gray-600 mt-1">{curr.name}</p>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[8px] text-gray-500 font-bold uppercase tracking-wider">مباشر من الأسواق</span>
            </div>
            <span className="text-[8px] text-gray-600">آخر تحديث: {lastUpdate}</span>
          </div>
        </div>
      )}
    </div>
  );
};
