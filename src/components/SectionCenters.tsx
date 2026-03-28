import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Ship, Plane, Truck, Box, Anchor, Building2, ChevronLeft, ChevronRight, Activity, Users, Clock, Zap, Target, TrendingUp, AlertTriangle, BarChart3 } from 'lucide-react';
import { DubaiCustomsMap } from './DubaiCustomsMap';
import { StatusDot } from './common/StatusDot';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export const SectionCenters = () => {
  const [selectedCenter, setSelectedCenter] = useState<any>(null);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [centers, setCenters] = useState([
    { 
      name: 'ميناء جبل علي', 
      status: 'نشط', 
      statusColor: 'text-green-400', 
      dot: 'green',
      icon: <Ship className="w-6 h-6" />, 
      kpiValue: 2.1, 
      volumeValue: 15.4,
      performance: 98,
      trendValue: 2.4,
      capacity: 85,
      avgResponseTime: '3.2m',
      peakHours: '08:00 - 14:00',
      utilization: 82,
      employeeSatisfaction: 92,
      dailyTransactions: 12450,
      revenueContribution: '45%',
      noticeImpact: {
        title: 'إعلان 03 & 04 / 2026',
        description: 'استقبال الحاويات المحولة براً من خورفكان والفجيرة وعمان. ضغط على ساحات الاستلام.',
        level: 'عالي'
      }
    },
    { 
      name: 'مطار دبي الدولي', 
      status: 'مزدحم', 
      statusColor: 'text-orange-400', 
      dot: 'yellow',
      icon: <Plane className="w-6 h-6" />, 
      kpiValue: 1.8, 
      volumeValue: 8.2,
      performance: 85,
      trendValue: 5.1,
      capacity: 92,
      avgResponseTime: '4.5m',
      peakHours: '10:00 - 16:00',
      utilization: 94,
      employeeSatisfaction: 88,
      dailyTransactions: 8900,
      revenueContribution: '28%',
      noticeImpact: {
        title: 'إعلان 04/2026',
        description: 'وصول شحنات جوية محولة براً من مطارات عمان (Road Feeder Service).',
        level: 'متوسط'
      }
    },
    { 
      name: 'منفذ حتا الحدودي', 
      status: 'نشط - ضغط عالي', 
      statusColor: 'text-red-400', 
      dot: 'red',
      icon: <Truck className="w-6 h-6" />, 
      kpiValue: 4.8, 
      volumeValue: 12.5,
      performance: 88,
      trendValue: 8.5,
      capacity: 95,
      avgResponseTime: '18.5m',
      peakHours: '06:00 - 22:00',
      utilization: 92,
      employeeSatisfaction: 72,
      dailyTransactions: 8500,
      revenueContribution: '15%',
      noticeImpact: {
        title: 'إعلان 04/2026 (الممر الأخضر)',
        description: 'زيادة كبيرة في حركة الشاحنات العابرة المحولة من عمان. تفعيل مسارات الممر الأخضر.',
        level: 'عالي جداً'
      }
    },
    { 
      name: 'قرية الشحن', 
      status: 'نشط', 
      statusColor: 'text-green-400', 
      dot: 'green',
      icon: <Box className="w-6 h-6" />, 
      kpiValue: 1.2, 
      volumeValue: 12.5,
      performance: 95,
      trendValue: 0.8,
      capacity: 78,
      avgResponseTime: '2.1m',
      peakHours: '22:00 - 04:00',
      utilization: 76,
      employeeSatisfaction: 91,
      dailyTransactions: 15600,
      revenueContribution: '12%'
    },
    { 
      name: 'ميناء راشد', 
      status: 'نشط', 
      statusColor: 'text-green-400', 
      dot: 'green',
      icon: <Anchor className="w-6 h-6" />, 
      kpiValue: 2.4, 
      volumeValue: 4.8,
      performance: 92,
      trendValue: 1.5,
      capacity: 65,
      avgResponseTime: '5.4m',
      peakHours: '09:00 - 13:00',
      utilization: 62,
      employeeSatisfaction: 85,
      dailyTransactions: 3200,
      revenueContribution: '6%'
    },
    { 
      name: 'المنطقة الحرة (DAFZA)', 
      status: 'نشط', 
      statusColor: 'text-green-400', 
      dot: 'green',
      icon: <Building2 className="w-6 h-6" />, 
      kpiValue: 1.5, 
      volumeValue: 6.3,
      performance: 94,
      trendValue: 3.2,
      capacity: 82,
      avgResponseTime: '2.8m',
      peakHours: '08:00 - 17:00',
      utilization: 88,
      employeeSatisfaction: 90,
      dailyTransactions: 5400,
      revenueContribution: '4%'
    },
  ]);

  const workloadData = centers.map(c => ({
    name: c.name,
    volume: c.volumeValue,
    transactions: c.dailyTransactions
  }));

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setCenters(prev => prev.map(c => {
        const newPerformance = Math.min(100, Math.max(70, c.performance + (Math.random() * 2 - 1)));
        const newCapacity = Math.min(100, Math.max(40, c.capacity + (Math.random() * 4 - 2)));
        const newKpiValue = Math.max(0.5, c.kpiValue + (Math.random() * 0.2 - 0.1));
        const newVolumeValue = Math.max(1.0, c.volumeValue + (Math.random() * 0.4 - 0.2));
        const newTrendValue = c.trendValue + (Math.random() * 1.0 - 0.5);
        const newUtilization = Math.min(100, Math.max(30, c.utilization + (Math.random() * 6 - 3)));
        
        const pressureImpact = (newCapacity - 70) * 0.15;
        const workloadImpact = (newVolumeValue - 10) * 0.1;
        const performanceImpact = (newPerformance - 90) * 0.25;
        const newSatisfaction = Math.min(100, Math.max(40, c.employeeSatisfaction + performanceImpact - pressureImpact - workloadImpact + (Math.random() * 0.5 - 0.25)));
        
        return {
          ...c,
          performance: newPerformance,
          capacity: newCapacity,
          utilization: newUtilization,
          kpiValue: newKpiValue,
          volumeValue: newVolumeValue,
          trendValue: newTrendValue,
          employeeSatisfaction: newSatisfaction
        };
      }));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  if (selectedCenter) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="space-y-6"
      >
        <button 
          onClick={() => setSelectedCenter(null)}
          className="flex items-center gap-2 text-dubai-gold hover:text-white transition-colors font-black text-xs uppercase tracking-widest"
        >
          <ChevronRight size={16} /> العودة إلى قائمة المراكز
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="glass-card p-8 border-dubai-gold/20">
              <div className="flex justify-between items-start mb-8">
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 rounded-2xl bg-dubai-gold/10 flex items-center justify-center text-dubai-gold border border-dubai-gold/20">
                    {selectedCenter.icon}
                  </div>
                  <div>
                    <h2 className="text-3xl font-black text-white font-display">{selectedCenter.name}</h2>
                    <div className="flex items-center gap-3 mt-2">
                      <StatusDot color={selectedCenter.dot} />
                      <span className={`text-xs font-black uppercase tracking-widest ${selectedCenter.statusColor}`}>{selectedCenter.status}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest mb-1">مؤشر الأداء اللحظي</p>
                  <p className="text-4xl font-black text-white font-mono">{selectedCenter.performance.toFixed(1)}%</p>
                </div>
              </div>

              {selectedCenter.noticeImpact && (
                <div className="mb-8 p-4 rounded-2xl bg-dubai-gold/10 border border-dubai-gold/30 flex items-start gap-4">
                  <div className="p-2 rounded-xl bg-dubai-gold/20">
                    <AlertTriangle size={20} className="text-dubai-gold" />
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h4 className="text-xs font-black text-white uppercase tracking-widest">تأثير الإعلانات الجمركية</h4>
                      <span className="text-[8px] font-black px-2 py-0.5 rounded-full bg-dubai-gold text-dubai-navy">
                        تأثير {selectedCenter.noticeImpact.level}
                      </span>
                    </div>
                    <p className="text-[10px] text-gray-400 leading-relaxed">
                      <span className="text-dubai-gold font-bold">{selectedCenter.noticeImpact.title}:</span> {selectedCenter.noticeImpact.description}
                    </p>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: 'زمن الاستجابة', value: selectedCenter.avgResponseTime, icon: <Clock size={14} />, color: 'text-blue-400' },
                  { label: 'حجم العمليات', value: `${selectedCenter.volumeValue.toFixed(1)}k`, icon: <Activity size={14} />, color: 'text-green-400' },
                  { label: 'المعاملات اليومية', value: selectedCenter.dailyTransactions.toLocaleString(), icon: <Box size={14} />, color: 'text-dubai-gold' },
                  { label: 'المساهمة في الإيرادات', value: selectedCenter.revenueContribution, icon: <TrendingUp size={14} />, color: 'text-purple-400' },
                ].map((stat, i) => (
                  <div key={i} className="glass-panel p-4 border-white/5">
                    <div className="flex items-center gap-2 mb-2 opacity-60">
                      {stat.icon}
                      <span className="text-[9px] font-black uppercase tracking-widest">{stat.label}</span>
                    </div>
                    <p className={`text-lg font-black font-mono ${stat.color}`}>{stat.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="glass-card p-6">
                <h3 className="text-xs font-black text-dubai-gold uppercase tracking-widest mb-6 flex items-center gap-2">
                  <TrendingUp size={14} /> تحليل السعة التشغيلية
                </h3>
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-[10px] font-black text-gray-400">السعة الحالية</span>
                      <span className="text-[10px] font-black text-white">{selectedCenter.capacity.toFixed(1)}%</span>
                    </div>
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${selectedCenter.capacity}%` }}
                        className={`h-full ${selectedCenter.capacity > 90 ? 'bg-red-500' : selectedCenter.capacity > 75 ? 'bg-yellow-500' : 'bg-green-500'}`}
                      />
                    </div>
                  </div>
                  <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                    <p className="text-[10px] text-gray-400 leading-relaxed">
                      {selectedCenter.capacity > 90 
                        ? 'تنبيه: المركز يعمل بالقرب من طاقته القصوى. يوصى بتفعيل خطة توزيع الأحمال.' 
                        : 'الحالة التشغيلية مستقرة. السعة المتاحة كافية للتعامل مع الزيادات المتوقعة.'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="glass-card p-6">
                <h3 className="text-xs font-black text-dubai-gold uppercase tracking-widest mb-6 flex items-center gap-2">
                  <Users size={14} /> سعادة الموظفين والإنتاجية
                </h3>
                <div className="flex items-center gap-6">
                  <div className="relative w-24 h-24">
                    <svg className="w-full h-full" viewBox="0 0 36 36">
                      <path
                        className="text-white/5"
                        strokeDasharray="100, 100"
                        strokeWidth="3"
                        stroke="currentColor"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                      <motion.path
                        initial={{ strokeDasharray: "0, 100" }}
                        animate={{ strokeDasharray: `${selectedCenter.employeeSatisfaction}, 100` }}
                        className="text-dubai-gold"
                        strokeWidth="3"
                        strokeLinecap="round"
                        stroke="currentColor"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-xl font-black text-white font-mono">{selectedCenter.employeeSatisfaction.toFixed(0)}%</span>
                    </div>
                  </div>
                  <div className="flex-1 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-black text-gray-500 uppercase">معدل الدوران</span>
                      <span className="text-[10px] font-black text-green-400">منخفض</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-black text-gray-500 uppercase">ساعات العمل</span>
                      <span className="text-[10px] font-black text-white">8.5h</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-black text-gray-500 uppercase">التدريب</span>
                      <span className="text-[10px] font-black text-dubai-gold">مكتمل</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="glass-card p-6 border-white/10">
              <h3 className="text-xs font-black text-white uppercase tracking-widest mb-6">الموقع الجغرافي والمسارات اللوجستية</h3>
              <div className="h-[500px] rounded-2xl overflow-hidden border border-white/5 relative">
                <DubaiCustomsMap />
              </div>
            </div>

            <div className="glass-card p-6 bg-red-500/5 border-red-500/20">
              <h3 className="text-xs font-black text-red-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                <AlertTriangle size={14} /> تنبيهات المخاطر
              </h3>
              <div className="space-y-3">
                <div className="p-3 bg-red-500/10 rounded-lg border border-red-500/10">
                  <p className="text-[10px] text-red-200 font-bold leading-relaxed">توقع زيادة في حجم الشحنات بنسبة 15% خلال الـ 24 ساعة القادمة.</p>
                </div>
                <button className="w-full py-3 bg-red-600 text-white text-[10px] font-black rounded-xl uppercase tracking-widest hover:bg-red-500 transition-all">تفعيل خطة الطوارئ</button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-black text-white font-display">المراكز الجمركية</h2>
          <p className="text-dubai-gold/60 text-xs mt-2 uppercase tracking-[4px] font-bold">Customs Operational Centers</p>
        </div>
        <div className="flex gap-4">
          <div className="glass-panel px-6 py-3 flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-[10px] font-black text-white uppercase tracking-widest">جميع الأنظمة تعمل بكفاءة</span>
          </div>
        </div>
      </div>

      {/* Workload Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'إجمالي حجم العمل اليومي', value: '49.3k', delta: '+5.2%', icon: <Activity size={16} />, color: 'text-blue-400' },
          { label: 'متوسط زمن التخليص', value: '4.2m', delta: '-12%', icon: <Clock size={16} />, color: 'text-green-400' },
          { label: 'كفاءة الموارد البشرية', value: '94.8%', delta: '+0.4%', icon: <Users size={16} />, color: 'text-dubai-gold' },
          { label: 'توفير التكاليف التشغيلية', value: '$2.4M', delta: '+8%', icon: <TrendingUp size={16} />, color: 'text-purple-400' },
        ].map((stat, i) => (
          <div key={i} className="glass-card p-4 border-white/5 flex items-center gap-4">
            <div className={`p-3 rounded-xl bg-white/5 ${stat.color}`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-[8px] text-gray-500 font-black uppercase tracking-widest mb-1">{stat.label}</p>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-black text-white font-mono">{stat.value}</span>
                <span className={`text-[8px] font-bold ${stat.delta.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>{stat.delta}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Workload Distribution Chart */}
      <div className="glass-card p-6">
        <h3 className="text-xs font-black text-white uppercase tracking-widest mb-6 flex items-center gap-2">
          <BarChart3 size={14} className="text-dubai-gold" /> توزيع حجم العمل عبر المراكز (Workload Distribution)
        </h3>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={workloadData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#9ca3af', fontSize: 10, fontWeight: 700 }}
                interval={0}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#9ca3af', fontSize: 10, fontWeight: 700 }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#0a1628', 
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '12px',
                  fontSize: '10px',
                  fontWeight: 'bold'
                }}
                itemStyle={{ color: '#c9a357' }}
              />
              <Bar dataKey="transactions" radius={[4, 4, 0, 0]}>
                {workloadData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#c9a357' : '#4a5568'} fillOpacity={0.8} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {centers.map((center, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`glass-card group cursor-pointer transition-all duration-500 hover:border-dubai-gold/30 relative overflow-hidden ${expandedIndex === index ? 'ring-2 ring-dubai-gold/20' : ''}`}
            onClick={() => setSelectedCenter(center)}
          >
            {/* High Workload Warning Indicator */}
            {(center.capacity > 85 || center.utilization > 85) && (
              <div className="absolute top-0 left-0 w-16 h-16 pointer-events-none overflow-hidden z-20">
                <div className="absolute top-3 -left-8 w-24 bg-red-500/80 text-white text-[7px] font-black py-1 text-center -rotate-45 flex items-center justify-center gap-1 shadow-lg backdrop-blur-sm">
                  <AlertTriangle size={8} /> حرج
                </div>
              </div>
            )}

            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <div className="p-4 rounded-2xl bg-white/5 text-dubai-gold group-hover:bg-dubai-gold/10 transition-colors border border-white/5 relative">
                  {center.icon}
                  {(center.capacity > 85 || center.utilization > 85) && (
                    <motion.div 
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                      className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-white border-2 border-dubai-navy shadow-lg"
                      title="ضغط عمل مرتفع - High Workload"
                    >
                      <AlertTriangle size={8} />
                    </motion.div>
                  )}
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-2 justify-end mb-1">
                    <StatusDot color={center.dot as 'green' | 'yellow' | 'red' | 'blue'} />
                    <span className={`text-[10px] font-black uppercase tracking-widest ${center.statusColor}`}>{center.status}</span>
                  </div>
                  <p className="text-[9px] text-gray-500 font-bold">KPI: {center.kpiValue.toFixed(1)}m</p>
                </div>
              </div>

              <h3 className="text-xl font-black text-white mb-6 group-hover:text-dubai-gold transition-colors">{center.name}</h3>

              <div className="flex gap-3 mb-6">
                <div className="flex-1 p-4 rounded-2xl bg-white/5 border border-white/10 relative overflow-hidden group/stat hover:bg-white/10 transition-colors">
                  <div className="absolute -top-2 -right-2 p-4 opacity-5 group-hover/stat:opacity-10 transition-opacity rotate-12">
                    <Activity size={40} className="text-white" />
                  </div>
                  <p className="text-[8px] text-gray-500 uppercase font-black tracking-widest mb-1">المعاملات اليومية</p>
                  <p className="text-xl font-black text-white font-mono leading-none">{center.dailyTransactions.toLocaleString()}</p>
                </div>
                <div className="flex-1 p-4 rounded-2xl bg-dubai-gold/5 border border-dubai-gold/20 relative overflow-hidden group/stat hover:bg-dubai-gold/10 transition-colors">
                  <div className="absolute -top-2 -right-2 p-4 opacity-5 group-hover/stat:opacity-10 transition-opacity rotate-12">
                    <TrendingUp size={40} className="text-dubai-gold" />
                  </div>
                  <p className="text-[8px] text-dubai-gold/60 uppercase font-black tracking-widest mb-1">المساهمة المالية</p>
                  <p className="text-xl font-black text-dubai-gold font-mono leading-none">{center.revenueContribution}</p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-[9px] font-black uppercase tracking-widest mb-1">
                  <span className="text-gray-500">السعة التشغيلية</span>
                  <span className="text-white">{center.capacity.toFixed(0)}%</span>
                </div>
                <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${center.capacity}%` }}
                    className={`h-full ${center.capacity > 90 ? 'bg-red-500' : center.capacity > 75 ? 'bg-yellow-500' : 'bg-green-500'}`}
                  />
                </div>
              </div>
            </div>
            
            <div className="px-6 py-4 border-t border-white/5 flex justify-between items-center group-hover:bg-white/5 transition-colors">
              <span className="text-[10px] font-black text-dubai-gold uppercase tracking-widest">عرض التفاصيل الاستراتيجية</span>
              <ChevronLeft size={14} className="text-dubai-gold group-hover:-translate-x-1 transition-transform" />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
