import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Package, Search, Filter, MapPin, Clock, CheckCircle2, AlertTriangle, Ship, Plane, Truck, Plus } from 'lucide-react';

import { toast } from 'sonner';

export const ShipmentTrackingSystem = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState<'all' | 'maritime' | 'air' | 'land'>('all');
  const [shipments, setShipments] = useState([
    { id: 'DXB-7721-A', origin: 'شنغهاي، الصين', destination: 'جبل علي، دبي', type: 'maritime', status: 'in-transit', progress: 65, eta: '2026-03-25', risk: 'low' },
    { id: 'DXB-8832-B', origin: 'لندن، المملكة المتحدة', destination: 'مطار دبي الدولي', type: 'air', status: 'cleared', progress: 100, eta: '2026-03-23', risk: 'low' },
    { id: 'DXB-9943-C', origin: 'الرياض، السعودية', destination: 'منفذ حتا، دبي', type: 'land', status: 'inspection', progress: 85, eta: '2026-03-23', risk: 'medium' },
    { id: 'DXB-1154-D', origin: 'روتردام، هولندا', destination: 'جبل علي، دبي', type: 'maritime', status: 'delayed', progress: 40, eta: '2026-03-28', risk: 'high' },
    { id: 'DXB-2265-E', origin: 'نيويورك، الولايات المتحدة', destination: 'مطار دبي الدولي', type: 'air', status: 'in-transit', progress: 25, eta: '2026-03-26', risk: 'low' },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setShipments(prev => {
        const newShipments = prev.map(s => {
          // Randomly delay a shipment
          if (s.status === 'in-transit' && Math.random() < 0.05) {
            const reason = "اضطرابات جوية" + (s.type === 'maritime' ? " / أحوال بحرية" : "");
            toast.error(`تأخير في الشحنة: ${s.id}`, {
              description: `من: ${s.origin} إلى: ${s.destination}. السبب: ${reason}`,
              duration: 10000,
            });
            return { ...s, status: 'delayed', risk: 'high' };
          }

          if (s.status === 'in-transit' && s.progress < 100) {
            const newProgress = Math.min(100, s.progress + Math.random() * 2);
            return { ...s, progress: newProgress, status: newProgress === 100 ? 'cleared' : s.status };
          }
          return s;
        });
        return newShipments;
      });
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const filteredShipments = shipments.filter(s => {
    const matchesSearch = s.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         s.origin.includes(searchTerm) || 
                         s.destination.includes(searchTerm);
    const matchesFilter = filter === 'all' || s.type === filter;
    return matchesSearch && matchesFilter;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'cleared': return <CheckCircle2 size={14} className="text-emerald-400" />;
      case 'inspection': return <Search size={14} className="text-orange-400 animate-pulse" />;
      case 'delayed': return <AlertTriangle size={14} className="text-red-400" />;
      default: return <Clock size={14} className="text-dubai-gold animate-pulse" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'cleared': return 'تم التخليص';
      case 'inspection': return 'قيد التفتيش';
      case 'delayed': return 'متأخرة';
      case 'in-transit': return 'في الطريق';
      default: return status;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'maritime': return <Ship size={14} />;
      case 'air': return <Plane size={14} />;
      case 'land': return <Truck size={14} />;
      default: return <Package size={14} />;
    }
  };

  const handleAddShipment = () => {
    const types: ('maritime' | 'air' | 'land')[] = ['maritime', 'air', 'land'];
    const origins = ['شنغهاي، الصين', 'لندن، المملكة المتحدة', 'روتردام، هولندا', 'نيويورك، الولايات المتحدة', 'سنغافورة', 'هامبورغ', 'طوكيو', 'مومباي', 'برشلونة'];
    const destinations = ['جبل علي، دبي', 'مطار دبي الدولي', 'منفذ حتا، دبي'];
    
    const type = types[Math.floor(Math.random() * types.length)];
    const origin = origins[Math.floor(Math.random() * origins.length)];
    const destination = destinations[Math.floor(Math.random() * destinations.length)];
    const id = `DXB-${Math.floor(1000 + Math.random() * 9000)}-${String.fromCharCode(65 + Math.floor(Math.random() * 26))}`;
    
    const newShipment = {
      id,
      origin,
      destination,
      type,
      status: 'in-transit' as const,
      progress: 0,
      eta: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
      risk: 'low' as const
    };
    
    setShipments(prev => [newShipment, ...prev]);
    toast.success(`تم تسجيل شحنة جديدة: ${id}`, {
      description: `من: ${origin} إلى: ${destination}`,
    });
  };

  return (
    <div className="glass-card p-6 bg-dubai-navy/40 border-white/5 h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
          <Package size={14} className="text-dubai-gold" /> نظام تتبع الشحنات الذكي
        </h3>
        <div className="flex items-center gap-2">
          <button 
            onClick={handleAddShipment}
            className="p-2 bg-dubai-gold text-dubai-navy rounded-full hover:scale-110 transition-transform shadow-lg"
            title="إضافة شحنة جديدة"
          >
            <Plus size={14} />
          </button>
          <div className="relative">
            <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input 
              type="text" 
              placeholder="بحث برقم الشحنة..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-full py-1.5 pl-8 pr-4 text-[10px] text-white focus:outline-none focus:border-dubai-gold/50 transition-all w-48"
            />
          </div>
          <div className="flex bg-white/5 rounded-full p-1 border border-white/10">
            {(['all', 'maritime', 'air', 'land'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-tighter transition-all ${
                  filter === f ? 'bg-dubai-gold text-dubai-navy shadow-lg' : 'text-gray-500 hover:text-white'
                }`}
              >
                {f === 'all' ? 'الكل' : f === 'maritime' ? 'بحري' : f === 'air' ? 'جوي' : 'بري'}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
        <AnimatePresence mode="popLayout">
          {filteredShipments.map((s) => (
            <motion.div 
              key={s.id}
              layout
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all group"
            >
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${
                    s.status === 'delayed' ? 'bg-red-500/10 border-red-500/30 text-red-400' : 
                    s.status === 'cleared' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 
                    'bg-dubai-gold/10 border-dubai-gold/30 text-dubai-gold'
                  }`}>
                    {getTypeIcon(s.type)}
                  </div>
                  <div>
                    <h4 className="text-[11px] font-black text-white group-hover:text-dubai-gold transition-colors">{s.id}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <MapPin size={10} className="text-gray-600" />
                      <span className="text-[9px] text-gray-500 font-bold">{s.origin} ➔ {s.destination}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1.5 justify-end mb-1">
                    {getStatusIcon(s.status)}
                    <span className={`text-[10px] font-black ${
                      s.status === 'delayed' ? 'text-red-400' : 
                      s.status === 'cleared' ? 'text-emerald-400' : 
                      'text-dubai-gold'
                    }`}>
                      {getStatusText(s.status)}
                    </span>
                  </div>
                  <span className="text-[9px] text-gray-600 font-mono uppercase tracking-tighter">ETA: {s.eta}</span>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-[9px] font-black uppercase tracking-widest">
                  <span className="text-gray-600">التقدم</span>
                  <span className="text-white">{Math.round(s.progress)}%</span>
                </div>
                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${s.progress}%` }}
                    className={`h-full rounded-full ${
                      s.status === 'delayed' ? 'bg-red-500' : 
                      s.status === 'cleared' ? 'bg-emerald-500' : 
                      'bg-dubai-gold shadow-[0_0_10px_rgba(212,175,55,0.5)]'
                    }`}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
