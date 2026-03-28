import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Ship, 
  Plane, 
  Users, 
  Truck, 
  Package, 
  AlertTriangle, 
  X, 
  TrendingUp, 
  TrendingDown, 
  CloudFog, 
  Wind, 
  CloudRain 
} from 'lucide-react';

export const DubaiCustomsCrisisMap = ({ activeScenario }: { activeScenario: string | null }) => {
  const [selectedCenterId, setSelectedCenterId] = useState<string | null>(null);
  const [liveMetrics, setLiveMetrics] = useState<Record<string, { kpi: number, volume: number, trend: 'up' | 'down' | 'stable' }>>({});
  const [weatherAlerts, setWeatherAlerts] = useState<Record<string, { type: string, severity: 'عالي' | 'متوسط', impact: string }>>({});

  const centers = useMemo(() => {
    const baseCenters = [
      // إدارة المراكز الجمركية البحرية
      { id: 'ja', name: 'جبل علي وتيكوم', fullName: 'مركز تفتيش ميناء جبل علي وتيكوم', x: 20, y: 65, type: 'maritime', icon: Ship },
      { id: 'pr', name: 'ميناء راشد', fullName: 'مركز جمارك ميناء راشد', x: 32, y: 25, type: 'maritime', icon: Ship },
      { id: 'hm', name: 'ميناء الحمرية', fullName: 'مركز جمارك ميناء الحمرية', x: 45, y: 18, type: 'maritime', icon: Ship },
      { id: 'kh', name: 'الخور ومرفأ ديرة', fullName: 'مركز جمارك الخور ومرفأ ديرة', x: 38, y: 30, type: 'maritime', icon: Ship },
      { id: 'ko', name: 'عمليات الخور', fullName: 'عمليات الخور البحرية', x: 36, y: 28, type: 'maritime', icon: Ship },
      { id: 'dlc', name: 'مدينة دبي اللوجستية', fullName: 'مركز تفتيش مدينة دبي اللوجستية', x: 25, y: 70, type: 'maritime', icon: Ship },
      
      // إدارة مراكز الشحن الجوي
      { id: 'cv', name: 'قرية الشحن', fullName: 'مركز جمارك قرية الشحن', x: 45, y: 32, type: 'air', icon: Package },
      { id: 'am_cargo', name: 'شحن آل مكتوم', fullName: 'مركز تفتيش الشحن بمطار آل مكتوم', x: 30, y: 78, type: 'air', icon: Package },
      { id: 'dafza', name: 'المنطقة الحرة بالمطار', fullName: 'مركز تفتيش المنطقة الحرة بالمطار', x: 50, y: 28, type: 'air', icon: Plane },
      { id: 'dmcc', name: 'دبي للسلع المتعددة', fullName: 'مركز تفتيش دبي للسلع المتعددة', x: 28, y: 55, type: 'air', icon: Package },
      
      // إدارة عمليات المسافرين
      { id: 't1', name: 'مبنى المطار 1', fullName: 'مبنى المطار رقم 1', x: 48, y: 30, type: 'passenger', icon: Users },
      { id: 't2', name: 'مبنى المطار 2', fullName: 'مبنى المطار رقم 2', x: 52, y: 26, type: 'passenger', icon: Users },
      { id: 't3', name: 'مبنى المطار 3', fullName: 'مبنى المطار رقم 3', x: 51, y: 32, type: 'passenger', icon: Users },
      { id: 'am_pass', name: 'مسافري آل مكتوم', fullName: 'عمليات المسافرين بمطار آل مكتوم', x: 32, y: 80, type: 'passenger', icon: Users },
      
      // إدارة المراكز الجمركية البرية
      { id: 'ducamz', name: 'دوكامز', fullName: 'مركز تفتيش دوكامز', x: 55, y: 45, type: 'land', icon: Truck },
      { id: 'dryport', name: 'الميناء الجاف والأقمشة', fullName: 'مركز جمارك الميناء الجاف والأقمشة', x: 42, y: 42, type: 'land', icon: Truck },
      
      // إدارة المراكز حتا البرية
      { id: 'hatta', name: 'منفذ حتا', fullName: 'مركز جمارك حتا', x: 85, y: 85, type: 'land', icon: Truck },
    ];

    return baseCenters.map(c => {
      let risk = 'منخفض';
      let status = 'نشط';
      let weather = weatherAlerts[c.id] || null;

      if (activeScenario === 'hormuz' && c.type === 'maritime') {
        risk = 'عالي';
        status = 'تأهب قصوى';
      } else if (activeScenario === 'cyber') {
        risk = 'عالي';
        status = 'فحص أمني';
      } else if (activeScenario === 'pandemic' && c.type === 'air') {
        risk = 'عالي';
        status = 'إجراءات صحية';
      } else if (activeScenario === 'weather' && c.type === 'land') {
        risk = 'متوسط';
        status = 'ظروف جوية';
      } else if (activeScenario === 'policy_change') {
        risk = 'متوسط';
        status = 'تحديث أنظمة';
      }

      if (weather) {
        risk = weather.severity;
        status = weather.type;
      }

      const metrics = liveMetrics[c.id] || { kpi: 95, volume: 2500, trend: 'stable' };
      
      if (!weather && risk !== 'عالي' && metrics.kpi < 60) {
        risk = 'عالي';
        status = 'ضغط عمليات';
      } else if (!weather && risk === 'منخفض' && metrics.kpi < 80) {
        risk = 'متوسط';
        status = 'مزدحم';
      }

      let icon = c.icon;
      if (weather) {
        if (weather.type.includes('ضباب')) icon = CloudFog;
        else if (weather.type.includes('عاصفة') || weather.type.includes('رملية')) icon = Wind;
        else if (weather.type.includes('مطر')) icon = CloudRain;
      }

      return { ...c, risk, status, weather, icon, ...metrics };
    });
  }, [activeScenario, liveMetrics, weatherAlerts]);

  const selectedCenter = useMemo(() => centers.find(c => c.id === selectedCenterId), [centers, selectedCenterId]);

  useEffect(() => {
    const initial: any = {};
    const ids = ['ja', 'pr', 'hm', 'kh', 'ko', 'dlc', 'cv', 'am_cargo', 'dafza', 'dmcc', 't1', 't2', 't3', 'am_pass', 'ducamz', 'dryport', 'hatta'];
    ids.forEach(id => {
      initial[id] = { kpi: Math.floor(Math.random() * 20) + 80, volume: Math.floor(Math.random() * 5000) + 1000, trend: 'stable' };
    });
    setLiveMetrics(initial);

    // Simulate weather events
    const weatherTimer = setTimeout(() => {
      setWeatherAlerts({
        'ja': { type: 'ضباب كثيف', severity: 'عالي', impact: 'انخفاض الرؤية وتأخير في حركة الرافعات البحرية' },
        'am_cargo': { type: 'عاصفة رملية', severity: 'متوسط', impact: 'تأخير في عمليات الشحن والتفريغ الجوي' },
        'hatta': { type: 'عاصفة رملية', severity: 'متوسط', impact: 'تأخير في تفتيش الشاحنات البرية' }
      });
    }, 6000);

    const interval = setInterval(() => {
      setLiveMetrics(prev => {
        const next = { ...prev };
        Object.keys(next).forEach(id => {
          const kpiChange = Math.floor(Math.random() * 7) - 3;
          const volChange = Math.floor(Math.random() * 301) - 150;
          const newKpi = Math.min(100, Math.max(40, next[id].kpi + kpiChange));
          next[id] = {
            kpi: newKpi,
            volume: Math.max(500, next[id].volume + volChange),
            trend: kpiChange > 0 ? 'up' : kpiChange < 0 ? 'down' : 'stable'
          };
        });
        return next;
      });
    }, 2500);
    return () => {
      clearInterval(interval);
      clearTimeout(weatherTimer);
    };
  }, []);

  return (
    <div className="relative w-full h-[600px] bg-[#0a192f] rounded-3xl overflow-hidden border border-white/10 shadow-2xl flex">
      {/* Map Background */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          {/* Stylized Coastline */}
          <path d="M 0 400 Q 200 350 300 200 T 600 50 T 1000 0" fill="none" stroke="#d4af37" strokeWidth="2" opacity="0.3" />
          <path d="M 0 400 Q 200 350 300 200 T 600 50 T 1000 0 L 1000 600 L 0 600 Z" fill="rgba(212, 175, 55, 0.05)" />
        </svg>
      </div>

      {/* Markers */}
      {centers.map(center => {
        const isSelected = selectedCenterId === center.id;
        let colorClass = center.risk === 'عالي' ? 'text-red-400 bg-red-500/20 border-red-500/50' : 
                         center.risk === 'متوسط' ? 'text-orange-400 bg-orange-500/20 border-orange-500/50' : 
                         'text-emerald-400 bg-emerald-500/20 border-emerald-500/50';
        
        if (center.weather) {
          colorClass += ' border-dashed border-2';
        }

        const pulseColor = center.risk === 'عالي' ? 'bg-red-500' : center.risk === 'متوسط' ? 'bg-orange-500' : 'bg-emerald-500';

        return (
          <div 
            key={center.id}
            className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-300 ${isSelected ? 'z-50 scale-110' : 'z-10 hover:z-40 hover:scale-105'}`}
            style={{ left: `${center.x}%`, top: `${center.y}%` }}
            onClick={() => setSelectedCenterId(center.id)}
          >
            <div className="relative flex flex-col items-center">
              {/* Pulse Effect */}
              <div className={`absolute inset-0 rounded-full ${pulseColor} animate-ping opacity-20`} style={{ width: '100%', height: '100%' }} />
              
              {/* Icon Container */}
              <div className="relative">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center border backdrop-blur-md shadow-lg ${colorClass}`}>
                  <center.icon className="w-5 h-5" />
                </div>
                {/* Weather Alert Badge */}
                {center.weather && (
                  <div 
                    className={`absolute -top-1 -right-1 w-4 h-4 rounded-full border border-white flex items-center justify-center shadow-lg z-20 animate-bounce ${center.weather.severity === 'عالي' ? 'bg-red-500' : 'bg-orange-500'}`}
                    title={`تنبيه طقس: ${center.weather.type}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedCenterId(center.id);
                    }}
                  >
                    <AlertTriangle className="w-2.5 h-2.5 text-white" />
                  </div>
                )}
              </div>

              {/* Label */}
              <div className={`mt-2 px-3 py-1 rounded-lg backdrop-blur-md border whitespace-nowrap transition-all ${isSelected ? 'bg-dubai-navy/90 border-dubai-gold text-white shadow-[0_0_15px_rgba(212,175,55,0.3)]' : 'bg-black/60 border-white/10 text-gray-300'}`}>
                <span className="text-[11px] font-bold">{center.name}</span>
              </div>
            </div>
          </div>
        );
      })}

      {/* Selected Center Details Panel */}
      <AnimatePresence>
        {selectedCenter && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="absolute top-6 left-6 bottom-6 w-80 glass-card border-dubai-gold/30 p-6 flex flex-col z-50 shadow-2xl bg-dubai-navy/95 backdrop-blur-xl"
          >
            <button 
              onClick={() => setSelectedCenterId(null)}
              className="absolute top-4 left-4 p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3 mb-6 pr-8">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${
                selectedCenter.risk === 'عالي' ? 'text-red-400 bg-red-500/20 border-red-500/50' : 
                selectedCenter.risk === 'متوسط' ? 'text-orange-400 bg-orange-500/20 border-orange-500/50' : 
                'text-emerald-400 bg-emerald-500/20 border-emerald-500/50'
              } ${selectedCenter.weather ? 'border-dashed border-2' : ''}`}>
                <selectedCenter.icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-sm font-black text-white">{selectedCenter.fullName}</h3>
                <span className="text-[10px] text-gray-400">{selectedCenter.type === 'maritime' ? 'منفذ بحري' : selectedCenter.type === 'air' ? 'منفذ جوي' : selectedCenter.type === 'land' ? 'منفذ بري' : selectedCenter.type === 'passenger' ? 'عمليات المسافرين' : 'منطقة لوجستية'}</span>
              </div>
            </div>

            <div className="space-y-4 flex-1">
              <div className="p-3 rounded-xl bg-black/40 border border-white/5">
                <span className="text-[10px] text-gray-500 uppercase block mb-1">الحالة التشغيلية</span>
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${
                    selectedCenter.status === 'نشط' ? 'bg-emerald-400' : 
                    selectedCenter.status === 'مزدحم' ? 'bg-orange-400' : 'bg-red-400'
                  } animate-pulse`} />
                  <span className="text-sm font-bold text-white">{selectedCenter.status}</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-black/40 border border-white/5">
                <span className="text-[10px] text-gray-500 uppercase block mb-1">مؤشر الأداء (KPI)</span>
                <div className="flex items-end justify-between">
                  <span className={`text-2xl font-black ${
                    selectedCenter.kpi >= 80 ? 'text-emerald-400' : 
                    selectedCenter.kpi >= 60 ? 'text-orange-400' : 'text-red-400'
                  }`}>
                    {selectedCenter.kpi}%
                  </span>
                  <span className={`text-[11px] font-bold flex items-center gap-1 ${
                    selectedCenter.trend === 'up' ? 'text-emerald-400' : 
                    selectedCenter.trend === 'down' ? 'text-red-400' : 'text-gray-400'
                  }`}>
                    {selectedCenter.trend === 'up' ? <TrendingUp className="w-3 h-3" /> : selectedCenter.trend === 'down' ? <TrendingDown className="w-3 h-3" /> : '-'}
                    {selectedCenter.trend === 'up' ? 'تحسن' : selectedCenter.trend === 'down' ? 'تراجع' : 'مستقر'}
                  </span>
                </div>
                {/* Progress Bar */}
                <div className="w-full h-1.5 bg-white/10 rounded-full mt-3 overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${selectedCenter.kpi}%` }}
                    className={`h-full rounded-full ${
                      selectedCenter.kpi >= 80 ? 'bg-emerald-400' : 
                      selectedCenter.kpi >= 60 ? 'bg-orange-400' : 'bg-red-400'
                    }`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-black/40 border border-white/5">
                  <span className="text-[10px] text-gray-500 uppercase block mb-1">حجم الشحنات</span>
                  <span className="text-sm font-bold text-blue-400">{selectedCenter.volume.toLocaleString()}</span>
                </div>
                <div className="p-3 rounded-xl bg-black/40 border border-white/5">
                  <span className="text-[10px] text-gray-500 uppercase block mb-1">مستوى المخاطر</span>
                  <span className={`text-sm font-bold ${
                    selectedCenter.risk === 'عالي' ? 'text-red-400' : 
                    selectedCenter.risk === 'متوسط' ? 'text-orange-400' : 'text-emerald-400'
                  }`}>{selectedCenter.risk}</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
