import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, Reorder } from 'motion/react';
import { 
  Activity, 
  Zap, 
  Box, 
  Cpu, 
  Building2, 
  Anchor, 
  Users, 
  TrendingUp, 
  Shield, 
  Plane, 
  Truck, 
  Mountain, 
  Target, 
  ArrowUpRight, 
  Globe, 
  ArrowRight, 
  AlertTriangle, 
  Bot, 
  CheckCircle2, 
  XCircle, 
  Bell,
  Settings,
  GripVertical,
  Eye,
  EyeOff,
  X,
  RefreshCw
} from 'lucide-react';
import { toast } from 'sonner';
import { SmartAlerts } from './SmartAlerts';
import { CustomsNoticeImpact } from './CustomsNoticeImpact';
import { UserInfo, UserRole, ResilienceMetrics, MetricDelta } from '../types';
import { StrategicScenarioSimulator } from './StrategicScenarioSimulator';
import { SmartResponseEngine } from './SmartResponseEngine';
import { TradePulseWidget } from './TradePulseWidget';
import { EmployeeSatisfactionWidget } from './EmployeeSatisfactionWidget';
import { RiskHeatmap } from './RiskHeatmap';
import { CustomsNoticesSection } from './CustomsNoticesSection';
import { DubaiCustomsCrisisMap } from './DubaiCustomsCrisisMap';
import { SecurityComplianceSection } from './SecurityComplianceSection';
import { ShipmentTrackingSystem } from './ShipmentTrackingSystem';
import { ExchangeRatesWidget } from './ExchangeRatesWidget';

interface LayoutItem {
  id: string;
  label: string;
  visible: boolean;
}

export const SectionHome = ({ 
  user, 
  metrics, 
  deltas, 
  isUpdating = false, 
  setIsChatOpen, 
  activeScenario,
  setActiveScenario,
  onScenarioChange,
  setActiveSection,
  isWarRoomMode
}: { 
  user: UserInfo | null, 
  metrics: ResilienceMetrics, 
  deltas: MetricDelta, 
  isUpdating?: boolean, 
  setIsChatOpen: (open: boolean) => void, 
  activeScenario: string | null,
  setActiveScenario: (id: string | null) => void,
  onScenarioChange?: (id: string | null) => void,
  setActiveSection: (section: string) => void,
  isWarRoomMode: boolean
}) => {
  const isDG = user?.role === UserRole.DIRECTOR_GENERAL || user?.role === UserRole.EXECUTIVE_DIRECTOR;
  const isDept = user?.role === UserRole.DEPARTMENT_MANAGER;
  const isCenter = user?.role === UserRole.CENTER_MANAGER;

  const [showCustomizer, setShowCustomizer] = useState(false);

  // Default metrics based on role
  const getDefaultMetrics = () => {
    if (isDG) {
      return [
        { id: 'overall', label: 'المرونة الشاملة', visible: true },
        { id: 'operational', label: 'الكفاءة التشغيلية', visible: true },
        { id: 'logistics', label: 'سلاسل الإمداد', visible: true },
        { id: 'technical', label: 'الاستعداد التقني', visible: true },
      ];
    }
    if (isDept) {
      return [
        { id: 'dept_perf', label: 'أداء الإدارة', visible: true },
        { id: 'logistics', label: 'اللوجستيات', visible: true },
        { id: 'human', label: 'الموارد البشرية', visible: true },
        { id: 'financial', label: 'الاستدامة المالية', visible: true },
      ];
    }
    return [
      { id: 'center_perf', label: 'أداء المركز', visible: true },
      { id: 'technical', label: 'الجاهزية التقنية', visible: true },
      { id: 'reputation', label: 'مؤشر السمعة', visible: true },
      { id: 'center_status', label: 'حالة المركز', visible: true },
    ];
  };

  const getDefaultWidgets = () => {
    return [
      { id: 'war_room', label: 'غرفة العمليات الاستراتيجية', visible: true },
      { id: 'notice_impact', label: 'تحليل أثر الإعلانات الجمركية', visible: true },
      { id: 'trade_pulse', label: 'نبض التجارة', visible: true },
      { id: 'esi', label: 'رضا الموظفين', visible: true },
      { id: 'risk_heatmap', label: 'خارطة المخاطر', visible: true },
      { id: 'exchange_rates', label: 'أسعار الصرف', visible: true },
      { id: 'customs_notices', label: 'الإشعارات الجمركية', visible: true },
      { id: 'crisis_map', label: 'خريطة الأزمات', visible: true },
      { id: 'performance_grid', label: 'شبكة الأداء', visible: true },
      { id: 'security_compliance', label: 'الأمن والامتثال', visible: true },
      { id: 'ai_copilot', label: 'خبير الذكاء', visible: true },
      { id: 'smart_alerts', label: 'التنبيهات الذكية', visible: true },
      { id: 'shipment_tracking', label: 'تتبع الشحنات', visible: true },
    ];
  };

  const [metricLayout, setMetricLayout] = useState<LayoutItem[]>(() => {
    const saved = localStorage.getItem(`home_metrics_${user?.role}`);
    return saved ? JSON.parse(saved) : getDefaultMetrics();
  });

  const [widgetLayout, setWidgetLayout] = useState<LayoutItem[]>(() => {
    const saved = localStorage.getItem(`home_widgets_${user?.role}`);
    return saved ? JSON.parse(saved) : getDefaultWidgets();
  });

  useEffect(() => {
    localStorage.setItem(`home_metrics_${user?.role}`, JSON.stringify(metricLayout));
  }, [metricLayout, user?.role]);

  useEffect(() => {
    localStorage.setItem(`home_widgets_${user?.role}`, JSON.stringify(widgetLayout));
  }, [widgetLayout, user?.role]);

  // Reset layouts when role changes
  useEffect(() => {
    const savedMetrics = localStorage.getItem(`home_metrics_${user?.role}`);
    setMetricLayout(savedMetrics ? JSON.parse(savedMetrics) : getDefaultMetrics());
    
    const savedWidgets = localStorage.getItem(`home_widgets_${user?.role}`);
    setWidgetLayout(savedWidgets ? JSON.parse(savedWidgets) : getDefaultWidgets());
  }, [user?.role]);

  // Metrics based on role
  const getMetrics = () => {
    const formatValue = (base: number, delta: number) => {
      const final = Math.max(0, Math.min(100, base + delta));
      return {
        value: final.toFixed(1),
        delta: delta !== 0 ? `${delta > 0 ? '+' : ''}${delta}%` : 'مستقر'
      };
    };

    const allMetrics: Record<string, any> = {
      overall: { title: 'المرونة الشاملة', value: formatValue(metrics.overall, deltas.overall).value + '%', delta: formatValue(metrics.overall, deltas.overall).delta, icon: <Activity />, color: 'text-dubai-gold' },
      operational: { title: 'الكفاءة التشغيلية', value: formatValue(metrics.operational, deltas.operational).value + '%', delta: formatValue(metrics.operational, deltas.operational).delta, icon: <Zap />, color: 'text-yellow-400' },
      logistics: { title: 'سلاسل الإمداد', value: formatValue(metrics.logistics, deltas.logistics).value + '%', delta: formatValue(metrics.logistics, deltas.logistics).delta, icon: <Box />, color: 'text-blue-400' },
      technical: { title: 'الاستعداد التقني', value: formatValue(metrics.technical, deltas.technical).value + '%', delta: formatValue(metrics.technical, deltas.technical).delta, icon: <Cpu />, color: 'text-purple-400' },
      dept_perf: { title: 'أداء الإدارة', value: formatValue(metrics.operational, deltas.operational).value + '%', delta: formatValue(metrics.operational, deltas.operational).delta, icon: <Building2 />, color: 'text-blue-400' },
      human: { title: 'الموارد البشرية', value: formatValue(metrics.human, deltas.human).value + '%', delta: formatValue(metrics.human, deltas.human).delta, icon: <Users />, color: 'text-yellow-400' },
      financial: { title: 'الاستدامة المالية', value: formatValue(metrics.financial, deltas.financial).value + '%', delta: formatValue(metrics.financial, deltas.financial).delta, icon: <TrendingUp />, color: 'text-green-400' },
      center_perf: { title: 'أداء المركز', value: formatValue(metrics.operational, deltas.operational).value + '%', delta: formatValue(metrics.operational, deltas.operational).delta, icon: <Box />, color: 'text-blue-400' },
      reputation: { title: 'مؤشر السمعة', value: formatValue(metrics.reputation, deltas.reputation).value + '%', delta: formatValue(metrics.reputation, deltas.reputation).delta, icon: <Shield />, color: 'text-orange-400' },
      center_status: { title: 'حالة المركز', value: 'مستقر', delta: 'OK', icon: <Activity />, color: 'text-green-400' },
    };

    return metricLayout
      .filter(item => item.visible)
      .map(item => allMetrics[item.id])
      .filter(Boolean);
  };

  const currentMetrics = getMetrics();

  const departments = [
    { name: 'الإدارة البحرية', status: 'نشط', performance: 94, icon: <Anchor />, color: 'text-blue-400' },
    { name: 'إدارة الشحن الجوي', status: 'نشط', performance: 91, icon: <Plane />, color: 'text-purple-400' },
    { name: 'إدارة عمليات المسافرين', status: 'مزدحم', performance: 88, icon: <Users />, color: 'text-yellow-400' },
    { name: 'إدارة المراكز البرية', status: 'نشط', performance: 96, icon: <Truck />, color: 'text-green-400' },
    { name: 'مركز حتا الجمركي', status: 'نشط', performance: 98, icon: <Mountain />, color: 'text-emerald-400' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Role Header */}
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-black text-white font-display">
            {isDG ? 'لوحة القيادة العامة' : isDept ? `إدارة: ${user?.department}` : `مركز: ${user?.center}`}
          </h2>
          <p className="text-dubai-gold/60 text-[10px] uppercase tracking-[4px] font-bold">
            {isDG ? 'Strategic Command Center' : isDept ? 'Departmental Oversight' : 'Operational Center View'}
          </p>
        </div>
        <div className="text-right flex items-center gap-4">
          <button 
            onClick={() => setShowCustomizer(true)}
            className="glass-panel px-4 py-2 flex items-center gap-2 hover:bg-white/5 transition-all group"
          >
            <Settings size={14} className="group-hover:rotate-90 transition-transform duration-500" />
            <span className="text-[10px] font-black uppercase tracking-widest">تخصيص اللوحة</span>
          </button>
          <p className="text-[10px] text-gray-500 font-mono uppercase">آخر تحديث: {new Date().toLocaleTimeString()}</p>
        </div>
      </div>

      {/* Customizer Modal */}
      <AnimatePresence>
        {showCustomizer && (
          <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCustomizer(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl glass-card p-8 border-dubai-gold/30 shadow-2xl overflow-hidden"
            >
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h3 className="text-xl font-black text-white font-display uppercase tracking-tight">تخصيص لوحة القيادة</h3>
                  <p className="text-[10px] text-gray-500 uppercase tracking-widest">Personalize your dashboard layout</p>
                </div>
                <button onClick={() => setShowCustomizer(false)} className="p-2 hover:bg-white/10 rounded-lg transition-colors text-gray-400 hover:text-white">
                  <X size={20} />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-h-[60vh] overflow-y-auto pr-4 custom-scrollbar">
                {/* Metrics Reorder */}
                <div>
                  <h4 className="text-[10px] font-black text-dubai-gold uppercase tracking-widest mb-4 opacity-50">ترتيب المؤشرات السريعة</h4>
                  <Reorder.Group axis="y" values={metricLayout} onReorder={setMetricLayout} className="space-y-2">
                    {metricLayout.map((item) => (
                      <Reorder.Item 
                        key={item.id} 
                        value={item}
                        className={`p-3 rounded-xl border flex items-center justify-between cursor-grab active:cursor-grabbing transition-colors ${
                          item.visible ? 'bg-dubai-gold/10 border-dubai-gold/30 text-white' : 'bg-white/5 border-white/5 text-gray-500'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <GripVertical size={14} className="text-gray-600" />
                          <span className="text-[10px] font-black uppercase tracking-widest">{item.label}</span>
                        </div>
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            setMetricLayout(prev => prev.map(m => m.id === item.id ? { ...m, visible: !m.visible } : m));
                          }}
                          className="p-1 hover:bg-white/10 rounded"
                        >
                          {item.visible ? <Eye size={14} /> : <EyeOff size={14} />}
                        </button>
                      </Reorder.Item>
                    ))}
                  </Reorder.Group>
                </div>

                {/* Widgets Reorder */}
                <div>
                  <h4 className="text-[10px] font-black text-dubai-gold uppercase tracking-widest mb-4 opacity-50">ترتيب الوحدات والودجات</h4>
                  <Reorder.Group axis="y" values={widgetLayout} onReorder={setWidgetLayout} className="space-y-2">
                    {widgetLayout.map((item) => (
                      <Reorder.Item 
                        key={item.id} 
                        value={item}
                        className={`p-3 rounded-xl border flex items-center justify-between cursor-grab active:cursor-grabbing transition-colors ${
                          item.visible ? 'bg-blue-500/10 border-blue-500/30 text-white' : 'bg-white/5 border-white/5 text-gray-500'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <GripVertical size={14} className="text-gray-600" />
                          <span className="text-[10px] font-black uppercase tracking-widest">{item.label}</span>
                        </div>
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            setWidgetLayout(prev => prev.map(w => w.id === item.id ? { ...w, visible: !w.visible } : w));
                          }}
                          className="p-1 hover:bg-white/10 rounded"
                        >
                          {item.visible ? <Eye size={14} /> : <EyeOff size={14} />}
                        </button>
                      </Reorder.Item>
                    ))}
                  </Reorder.Group>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex justify-end gap-4">
                <button 
                  onClick={() => {
                    setMetricLayout(getDefaultMetrics());
                    setWidgetLayout(getDefaultWidgets());
                    toast.info('تمت إعادة تعيين اللوحة إلى الإعدادات الافتراضية');
                  }}
                  className="px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest text-gray-500 hover:text-white transition-colors flex items-center gap-2"
                >
                  <RefreshCw size={14} /> إعادة ضبط المصنع
                </button>
                <button 
                  onClick={() => {
                    setShowCustomizer(false);
                    toast.success('تم حفظ تفضيلات اللوحة بنجاح');
                  }}
                  className="bg-dubai-gold text-dubai-navy px-8 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-transform"
                >
                  حفظ التغييرات
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Quick Stats */}
      <div className={`grid grid-cols-1 md:grid-cols-4 gap-4 transition-all duration-500 ${isWarRoomMode ? 'scale-105' : ''}`}>
        {currentMetrics.map((m, i) => (
          <motion.div 
            layout
            key={m.title} 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`glass-card p-5 flex items-center justify-between group hover:border-dubai-gold/30 transition-all ${isWarRoomMode ? 'border-red-500/50 bg-red-500/5' : ''}`}
          >
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-xl bg-white/5 border border-white/10 ${m.color}`}>
                {React.cloneElement(m.icon as React.ReactElement<any>, { size: 24 })}
              </div>
              <div>
                <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{m.title}</p>
                <h3 className="text-2xl font-black text-white">{m.value}</h3>
              </div>
            </div>
            <div className={`text-[10px] font-black px-2 py-1 rounded-lg ${m.delta.startsWith('+') || m.delta === 'OK' || m.delta === 'نشط' ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
              {m.delta}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Dynamic Widgets Rendering */}
      <div className="space-y-6">
        {widgetLayout.filter(w => w.visible).map((widget) => {
          switch (widget.id) {
            case 'war_room':
              return (
                <div key={widget.id} className={`p-6 rounded-[32px] border transition-all duration-700 ${
                  activeScenario 
                    ? 'bg-red-950/20 border-red-500/30 shadow-[0_0_50px_rgba(239,68,68,0.1)]' 
                    : 'bg-dubai-navy/40 border-white/5'
                }`}>
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-2xl ${activeScenario ? 'bg-red-500/20 animate-pulse' : 'bg-dubai-gold/20'}`}>
                        <Target className={activeScenario ? 'text-red-500' : 'text-dubai-gold'} size={24} />
                      </div>
                      <div>
                        <h2 className="text-xl font-black text-white font-display uppercase tracking-tight">غرفة العمليات الاستراتيجية</h2>
                        <p className="text-[10px] text-gray-500 uppercase tracking-[3px] font-bold">Strategic War Room & Scenario Simulation</p>
                      </div>
                    </div>
                    {activeScenario && (
                      <div className="flex items-center gap-3">
                        <span className="flex h-3 w-3 relative">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                        </span>
                        <span className="text-[10px] font-black text-red-500 uppercase tracking-widest">CRISIS MODE ACTIVE</span>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <StrategicScenarioSimulator 
                      activeScenario={activeScenario}
                      onScenarioChange={setActiveScenario} 
                    />
                    <div className="flex flex-col h-full">
                      <SmartResponseEngine activeScenario={activeScenario} role={user?.role || UserRole.CENTER_MANAGER} />
                      {activeScenario && (
                        <motion.div 
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="mt-4 p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between group cursor-pointer hover:bg-white/10 transition-all"
                          onClick={() => setActiveSection('scenario-simulator')}
                        >
                          <div className="flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-dubai-gold/10">
                              <Zap size={14} className="text-dubai-gold" />
                            </div>
                            <div>
                              <p className="text-[10px] font-black text-white uppercase">تحليل معمق (Deep Analysis)</p>
                              <p className="text-[9px] text-gray-500">انتقل إلى المحاكي المتقدم لرؤية الأثر التفصيلي</p>
                            </div>
                          </div>
                          <ArrowUpRight size={16} className="text-gray-600 group-hover:text-dubai-gold transition-colors" />
                        </motion.div>
                      )}
                    </div>
                  </div>
                </div>
              );
            case 'trade_pulse':
            case 'esi':
            case 'risk_heatmap':
            case 'exchange_rates':
              // These are in a row, so we handle them specially or just render them as blocks
              // To keep it simple and respect the order, I'll render them as a grid if they appear sequentially
              return null; // Handled below
            case 'customs_notices':
              return <div key={widget.id} className="grid grid-cols-1 gap-6"><CustomsNoticesSection /></div>;
            case 'notice_impact':
              return <div key={widget.id} className="grid grid-cols-1 gap-6"><CustomsNoticeImpact /></div>;
            case 'crisis_map':
              return (
                <div key={widget.id} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2 space-y-6">
                    <div className="glass-card p-6 min-h-[400px] relative overflow-hidden group">
                      <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-black text-white flex items-center gap-3">
                          <Globe className="text-dubai-gold" /> خريطة الأزمات (المراكز الجمركية)
                        </h2>
                        <div className="flex gap-2">
                          <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-400 text-[10px] font-black border border-green-500/20">آمن</span>
                          {isDG && <span className="px-3 py-1 rounded-full bg-red-500/10 text-red-400 text-[10px] font-black border border-red-500/20 animate-pulse">تنبيه: هرمز</span>}
                        </div>
                      </div>
                      <DubaiCustomsCrisisMap activeScenario={activeScenario} />
                      <div className="mt-6">
                        <div className="glass-card p-6 bg-dubai-gold/5 border-dubai-gold/10 h-full flex flex-col">
                          <h3 className="text-xs font-black text-dubai-gold uppercase tracking-widest mb-6 flex items-center gap-2">
                            <Activity size={14} /> مؤشر الجاهزية الجمركية (CRI)
                          </h3>
                          <div className="flex-1 flex flex-col justify-center space-y-6">
                            <div className="text-center">
                              <span className="text-5xl font-black text-white font-display">{metrics.customsResilience}%</span>
                              <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-2">Customs Resilience Index</p>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                              {[
                                { label: 'سرعة تفعيل التسهيلات', value: 98 },
                                { label: 'كفاءة التخليص في الأزمات', value: 92 },
                                { label: 'القدرة على التكيف التنظيمي', value: 95 },
                              ].map((item, i) => (
                                <div key={i} className="space-y-2">
                                  <div className="flex justify-between text-[9px] font-bold">
                                    <span className="text-gray-400">{item.label}</span>
                                    <span className="text-dubai-gold">{item.value}%</span>
                                  </div>
                                  <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                                    <div className="h-full bg-dubai-gold" style={{ width: `${item.value}%` }} />
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                        <div className="space-y-4">
                          <div className="p-4 rounded-2xl bg-black/40 border border-white/10 backdrop-blur-md">
                            <h4 className="text-xs font-black text-dubai-gold mb-2 uppercase tracking-tighter">تحليل الحالة</h4>
                            <p className="text-[11px] text-gray-300 leading-relaxed">
                              {isDG ? 'إغلاق مضيق هرمز: تأثير محتمل على 35% من الشحنات البحرية. تم تفعيل خطة الطوارئ (ب).' : 
                               isDept ? 'تأخير بنسبة 12% في مناولة الحاويات بميناء جبل علي بسبب عطل في رافعة جسرية.' :
                               'تدفق الشحنات مستقر حالياً. تم الانتهاء من فحص 85% من الشحنات المجدولة لليوم.'}
                            </p>
                          </div>
                          <div className="p-4 rounded-2xl bg-black/40 border border-white/10 backdrop-blur-md">
                            <h4 className="text-xs font-black text-green-400 mb-2 uppercase tracking-tighter">الإجراءات المقترحة</h4>
                            <ul className="text-[10px] text-gray-400 space-y-2">
                              <li className="flex items-center gap-2"><ArrowRight size={10} /> {isDG ? 'تحويل 15% للشحن الجوي' : isDept ? 'تحويل جزئي لمركز الحمرية' : 'توزيع الكوادر على بوابات الخروج'}</li>
                              <li className="flex items-center gap-2"><ArrowRight size={10} /> {isDG ? 'تفعيل المسار البري عبر ميناء صحار' : isDept ? 'استدعاء فريق الصيانة الطارئ' : 'تفعيل المسار السريع للشحنات الغذائية'}</li>
                            </ul>
                          </div>
                        </div>
                        <div className="flex items-center justify-center">
                          <div className="relative">
                            <motion.div 
                              animate={{ scale: [1, 1.2, 1] }}
                              transition={{ duration: 2, repeat: Infinity }}
                              className={`w-32 h-32 ${isDG ? 'bg-red-500/20' : 'bg-dubai-gold/20'} rounded-full blur-2xl absolute -inset-4`}
                            />
                            <div className={`w-24 h-24 rounded-full border-2 ${isDG ? 'border-red-500/50' : 'border-dubai-gold/50'} flex items-center justify-center relative bg-black/60`}>
                              {isDG ? <AlertTriangle className="text-red-500 w-10 h-10" /> : <Activity className="text-dubai-gold w-10 h-10" />}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            case 'performance_grid':
              return (
                <div key={widget.id} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {(isDG ? departments.slice(0, 4) : isDept ? departments.slice(0, 2) : departments.slice(4, 5)).map((dept, i) => (
                    <div key={i} className="glass-card p-5 group hover:bg-white/5 transition-all">
                      <div className="flex justify-between items-start mb-4">
                        <div className={`p-3 rounded-xl bg-white/5 border border-white/10 ${dept.color}`}>
                          {dept.icon}
                        </div>
                        <div className="text-right">
                          <span className="text-[9px] font-black text-green-400 uppercase">{dept.status}</span>
                          <h4 className="text-sm font-black text-white mt-1">{dept.name}</h4>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-[10px] font-bold">
                          <span className="text-gray-500">مؤشر الأداء</span>
                          <span className="text-dubai-gold">{dept.performance}%</span>
                        </div>
                        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${dept.performance}%` }}
                            className={`h-full bg-gradient-to-r from-transparent to-current ${dept.color}`}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              );
            case 'security_compliance':
              return <SecurityComplianceSection key={widget.id} />;
            case 'ai_copilot':
              return (
                <div key={widget.id} className="glass-card p-6 border-dubai-gold/20 bg-gradient-to-b from-dubai-navy/40 to-dubai-purple/20 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-dubai-gold/5 blur-3xl rounded-full" />
                  <div className="flex items-center gap-4 mb-6 relative z-10">
                    <div className="w-14 h-14 rounded-2xl bg-dubai-purple flex items-center justify-center border border-dubai-gold/30 shadow-lg relative">
                      <Bot className="text-white w-8 h-8" />
                      <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-dubai-navy animate-pulse" />
                    </div>
                    <div>
                      <h4 className="font-black text-white text-lg font-display leading-none">خبير الذكاء (الاستراتيجي)</h4>
                      <span className="micro-label text-dubai-gold">AI Copilot Active</span>
                    </div>
                  </div>
                  <div className="bg-black/40 p-4 rounded-2xl border border-white/5 mb-6 relative z-10">
                    <p className="text-[11px] text-gray-300 leading-relaxed italic">
                      {isDG ? '"سعادة المدير، بناءً على تحليل الأزمة الحالية، أقترح عقد اجتماع طارئ مع مدراء المراكز البحرية والبرية خلال 15 دقيقة. هل أقوم بجدولة الاجتماع؟"' :
                       isDept ? '"دكتور خالد، تم رصد ازدحام متزايد في ميناء جبل علي. أقترح تحويل 20% من الشحنات غير العاجلة لمركز الحمرية لتخفيف الضغط."' :
                       '"أستاذ أحمد، أداء المركز اليوم ممتاز. هناك تنبيه بسيط بخصوص صيانة جهاز الفحص رقم 4، هل ترغب في مراجعة جدول الصيانة؟"'}
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-3 relative z-10">
                    <button onClick={() => setIsChatOpen(true)} className="bg-dubai-gold text-dubai-navy font-black py-3 rounded-xl text-[10px] flex items-center justify-center gap-2 hover:bg-white transition-all">
                      <CheckCircle2 size={14} /> {isDG ? 'نعم، جدولة' : 'اعتماد الاقتراح'}
                    </button>
                    <button onClick={() => setIsChatOpen(true)} className="bg-white/5 text-white font-bold py-3 rounded-xl text-[10px] flex items-center justify-center gap-2 hover:bg-white/10 transition-all border border-white/10">
                      <XCircle size={14} /> لا، لاحقاً
                    </button>
                  </div>
                </div>
              );
            case 'smart_alerts':
              return <SmartAlerts key={widget.id} />;
            case 'shipment_tracking':
              return <ShipmentTrackingSystem key={widget.id} />;
            default:
              return null;
          }
        })}

        {/* Special handling for the Insights Row if they are visible */}
        {widgetLayout.some(w => ['trade_pulse', 'esi', 'risk_heatmap', 'exchange_rates'].includes(w.id) && w.visible) && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {widgetLayout.filter(w => ['trade_pulse', 'esi', 'risk_heatmap', 'exchange_rates'].includes(w.id) && w.visible).map(w => {
              if (w.id === 'trade_pulse') return <div key={w.id} className="lg:col-span-1"><TradePulseWidget onClick={() => setActiveSection('trade-pulse')} /></div>;
              if (w.id === 'esi') return <div key={w.id} className="lg:col-span-1"><EmployeeSatisfactionWidget onClick={() => setActiveSection('esi')} /></div>;
              if (w.id === 'risk_heatmap') return <div key={w.id} className="lg:col-span-1"><RiskHeatmap /></div>;
              if (w.id === 'exchange_rates') return <div key={w.id} className="lg:col-span-1"><ExchangeRatesWidget /></div>;
              return null;
            })}
          </div>
        )}
      </div>
    </motion.div>
  );
};
