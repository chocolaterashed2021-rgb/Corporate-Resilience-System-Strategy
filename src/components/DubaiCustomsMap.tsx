import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Anchor, Plane, Truck, Globe, Navigation, Activity, Shield, Mountain } from 'lucide-react';

export const DubaiCustomsMap = () => {
  const [hoveredCenter, setHoveredCenter] = useState<any>(null);
  const [activeRoute, setActiveRoute] = useState<number | null>(null);

  const centersData = [
    { id: 1, name: 'ميناء جبل علي', x: 20, y: 75, status: 'نشط', volume: '15.4k', type: 'بحري', route: 'إلى روتردام / سنغافورة' },
    { id: 2, name: 'مطار دبي الدولي', x: 65, y: 35, status: 'مزدحم', volume: '8.2k', type: 'جوي', route: 'إلى لندن / نيويورك' },
    { id: 3, name: 'منفذ حتا الحدودي', x: 92, y: 88, status: 'نشط', volume: '2.1k', type: 'بري', route: 'إلى مسقط / الرياض' },
    { id: 4, name: 'قرية الشحن', x: 62, y: 38, status: 'نشط', volume: '12.5k', type: 'جوي', route: 'إلى هونج كونج / فرانكفورت' },
    { id: 5, name: 'ميناء راشد', x: 55, y: 30, status: 'نشط', volume: '4.8k', type: 'بحري', route: 'إلى مومباي / كولومبو' },
    { id: 6, name: 'المنطقة الحرة (DAFZA)', x: 68, y: 32, status: 'نشط', volume: '6.3k', type: 'جوي', route: 'إلى طوكيو / سيول' },
    { id: 7, name: 'جبل علي (المنطقة الحرة)', x: 22, y: 78, status: 'نشط', volume: '5.1k', type: 'بري', route: 'إلى الدمام / الكويت' },
    { id: 8, name: 'مطار آل مكتوم', x: 35, y: 80, status: 'نشط', volume: '3.2k', type: 'جوي', route: 'إلى أديس أبابا / نيروبي' },
    { id: 9, name: 'ميناء الحمرية', x: 70, y: 25, status: 'نشط', volume: '1.8k', type: 'بحري', route: 'إلى كراتشي / بندر عباس' },
    { id: 10, name: 'مركز دوكامز', x: 75, y: 45, status: 'نشط', volume: '2.4k', type: 'بري', route: 'إلى المنامة / الدوحة' },
    { id: 11, name: 'مركز تفتيش تيكوم', x: 40, y: 55, status: 'نشط', volume: '1.2k', type: 'بري', route: 'إلى أبوظبي / العين' },
    { id: 12, name: 'مركز جمارك الخور', x: 60, y: 32, status: 'نشط', volume: '0.9k', type: 'بحري', route: 'إلى الدوحة / مسقط' },
  ];

  const landmarks = [
    { name: 'برج خليفة', x: 60, y: 45 },
    { name: 'نخلة جميرا', x: 35, y: 45 },
    { name: 'برج العرب', x: 45, y: 50 },
  ];

  const globalHubs = [
    { name: 'Rotterdam', x: -10, y: -10 },
    { name: 'Singapore', x: 110, y: 110 },
    { name: 'New York', x: -20, y: 40 },
    { name: 'Hong Kong', x: 115, y: 50 },
  ];

  return (
    <div className="relative w-full h-[500px] bg-black/40 rounded-3xl border border-white/10 overflow-hidden group/map">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-dubai-navy/20 to-black/40" />
      <div className="absolute inset-0 ai-grid opacity-10 pointer-events-none" />
      
      {/* Map Header */}
      <div className="absolute top-6 left-6 z-30 flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-dubai-gold/10 border border-dubai-gold/20 flex items-center justify-center text-dubai-gold">
          <Globe size={20} className="animate-pulse" />
        </div>
        <div>
          <h4 className="text-sm font-black text-white uppercase tracking-widest">خارطة المراكز والمسارات اللوجستية</h4>
          <p className="text-[10px] text-dubai-gold/60 font-bold uppercase tracking-[2px]">Logistics Hubs & Global Routes</p>
        </div>
      </div>

      {/* Map Content */}
      <div className="absolute inset-0 flex items-center justify-center">
        <svg className="w-full h-full opacity-40" viewBox="0 0 100 100" preserveAspectRatio="none">
          {/* Detailed Dubai Coastline */}
          <path 
            d="M 5,95 L 15,85 L 20,70 L 35,55 L 50,40 L 65,30 L 80,25 L 95,20 L 98,35 L 90,55 L 85,75 L 95,95 Z" 
            fill="rgba(201, 163, 87, 0.05)" 
            stroke="rgba(201, 163, 87, 0.3)" 
            strokeWidth="0.5" 
          />
          {/* Main Logistics Arteries */}
          <path 
            d="M 20,75 L 40,55 L 65,35 M 65,35 L 92,88 M 20,75 L 92,88" 
            fill="none" 
            stroke="rgba(201, 163, 87, 0.1)" 
            strokeWidth="0.2" 
          />
        </svg>

        {/* Landmarks */}
        {landmarks.map((landmark, i) => (
          <div 
            key={`landmark-${i}`}
            className="absolute pointer-events-none opacity-20"
            style={{ left: `${landmark.x}%`, top: `${landmark.y}%` }}
          >
            <div className="flex flex-col items-center">
              <Mountain size={10} className="text-dubai-gold" />
              <span className="text-[6px] font-black text-dubai-gold uppercase tracking-widest mt-1">{landmark.name}</span>
            </div>
          </div>
        ))}

        {/* Global Routes (Lines going out of bounds) */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <defs>
            <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(212, 175, 55, 0.8)" />
              <stop offset="100%" stopColor="rgba(212, 175, 55, 0)" />
            </linearGradient>
          </defs>
          {centersData.map((center) => (
            <motion.path
              key={`route-${center.id}`}
              d={`M ${center.x} ${center.y} L ${center.x > 50 ? 120 : -20} ${center.y > 50 ? 120 : -20}`}
              stroke="url(#routeGradient)"
              strokeWidth={activeRoute === center.id || hoveredCenter?.id === center.id ? 1.5 : 0.3}
              fill="none"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ 
                pathLength: activeRoute === center.id || hoveredCenter?.id === center.id ? 1 : 0.5, 
                opacity: activeRoute === center.id || hoveredCenter?.id === center.id ? 0.8 : 0.2 
              }}
              transition={{ duration: 2 }}
              strokeDasharray="4,4"
            />
          ))}
        </svg>

        {/* Center Markers */}
        {centersData.map((center) => (
          <motion.div
            key={center.id}
            className="absolute group cursor-pointer z-20"
            style={{ left: `${center.x}%`, top: `${center.y}%` }}
            onMouseEnter={() => {
              setHoveredCenter(center);
              setActiveRoute(center.id);
            }}
            onMouseLeave={() => {
              setHoveredCenter(null);
              setActiveRoute(null);
            }}
          >
            <div className="relative -translate-x-1/2 -translate-y-1/2">
              {/* Pulse Effect */}
              <div className={`absolute inset-0 rounded-full animate-ping opacity-20 ${
                center.status === 'نشط' ? 'bg-green-500' : 
                center.status === 'مزدحم' ? 'bg-orange-500' : 'bg-blue-500'
              }`} />
              
              {/* Marker Container */}
              <div className={`relative w-8 h-8 rounded-xl border-2 transition-all duration-500 flex items-center justify-center shadow-2xl ${
                hoveredCenter?.id === center.id ? 'scale-125 border-dubai-gold bg-dubai-navy' : 'border-white/10 bg-black/60'
              }`}>
                {center.type === 'بحري' ? <Anchor size={14} className={center.status === 'نشط' ? 'text-green-400' : 'text-orange-400'} /> : 
                 center.type === 'جوي' ? <Plane size={14} className={center.status === 'نشط' ? 'text-blue-400' : 'text-orange-400'} /> : 
                 <Truck size={14} className={center.status === 'نشط' ? 'text-dubai-gold' : 'text-orange-400'} />}
              </div>

              {/* Center Name Label */}
              <div className={`absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap transition-all duration-300 ${
                hoveredCenter?.id === center.id ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
              }`}>
                <div className="bg-black/80 backdrop-blur-md border border-dubai-gold/30 px-3 py-1 rounded-full shadow-2xl">
                  <p className="text-[10px] font-black text-white">{center.name}</p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Map Legend & Stats */}
      <div className="absolute bottom-6 left-6 right-6 z-30 flex justify-between items-end pointer-events-none">
        <div className="flex gap-4">
          {[
            { label: 'بحري', icon: <Anchor size={12} />, color: 'text-green-400' },
            { label: 'جوي', icon: <Plane size={12} />, color: 'text-blue-400' },
            { label: 'بري', icon: <Truck size={12} />, color: 'text-dubai-gold' },
          ].map((item, i) => (
            <div key={i} className="glass-panel px-3 py-1.5 flex items-center gap-2 border-white/5">
              <span className={item.color}>{item.icon}</span>
              <span className="text-[9px] font-black text-white uppercase tracking-widest">{item.label}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-2 items-end">
          <div className="glass-panel px-4 py-2 border-dubai-gold/20 flex items-center gap-3">
            <Activity size={14} className="text-dubai-gold" />
            <div className="text-right">
              <p className="text-[8px] text-gray-500 uppercase font-black">إجمالي الشحنات اللحظية</p>
              <p className="text-xs font-black text-white font-mono">62.8k / يوم</p>
            </div>
          </div>
        </div>
      </div>

      {/* Active Route Info Overlay */}
      <AnimatePresence>
        {hoveredCenter && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="absolute top-24 left-6 z-40 w-64 pointer-events-none"
          >
            <div className="glass-card p-5 border-dubai-gold/30 bg-dubai-navy/80 backdrop-blur-xl shadow-2xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-dubai-gold/10 flex items-center justify-center text-dubai-gold border border-dubai-gold/20">
                  <Navigation size={18} />
                </div>
                <div>
                  <h5 className="text-xs font-black text-white uppercase tracking-widest">تحليل المسار</h5>
                  <p className="text-[9px] text-dubai-gold/60 font-bold">{hoveredCenter.name}</p>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center p-2 bg-white/5 rounded-lg border border-white/5">
                  <span className="text-[9px] text-gray-400 uppercase font-bold">المسار الرئيسي</span>
                  <span className="text-[9px] font-black text-white">{hoveredCenter.route}</span>
                </div>
                <div className="flex justify-between items-center p-2 bg-white/5 rounded-lg border border-white/5">
                  <span className="text-[9px] text-gray-400 uppercase font-bold">زمن العبور المتوقع</span>
                  <span className="text-[9px] font-black text-green-400">12 - 18 ساعة</span>
                </div>
                <div className="flex justify-between items-center p-2 bg-white/5 rounded-lg border border-white/5">
                  <span className="text-[9px] text-gray-400 uppercase font-bold">مستوى الأمان</span>
                  <div className="flex items-center gap-1">
                    <Shield size={10} className="text-blue-400" />
                    <span className="text-[9px] font-black text-blue-400">مرتفع جداً</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
