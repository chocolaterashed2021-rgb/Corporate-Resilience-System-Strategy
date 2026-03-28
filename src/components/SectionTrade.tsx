import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BarChart3, RefreshCcw, Upload, CheckCircle2, Package, TrendingUp, TrendingDown, Activity, Globe, AlertTriangle, AlertCircle } from 'lucide-react';
import { ShipmentTrackingSystem } from './ShipmentTrackingSystem';

export const SectionTrade = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [reportGenerated, setReportGenerated] = useState(false);

  const handleGenerateReport = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setReportGenerated(true);
      setTimeout(() => setReportGenerated(false), 3000);
    }, 2000);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      {/* Header & KPIs */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="text-2xl font-black text-white font-display uppercase tracking-tight flex items-center gap-3">
            <BarChart3 className="text-dubai-gold w-8 h-8" /> تجارة دبي المباشرة غير النفطية
          </h2>
          <p className="text-gray-400 mt-2 text-sm">تحليل شامل لحجم التجارة، البضائع، والتأثيرات الاقتصادية</p>
        </div>
        <button 
          onClick={handleGenerateReport}
          disabled={isGenerating}
          className="bg-dubai-gold text-dubai-navy px-6 py-3 rounded-xl font-black flex items-center gap-2 hover:bg-white transition-colors disabled:opacity-50"
        >
          {isGenerating ? <RefreshCcw className="w-5 h-5 animate-spin" /> : <Upload className="w-5 h-5" />}
          {isGenerating ? 'جاري رفع التقرير...' : 'رفع تقرير شامل عن حجم التجارة'}
        </button>
      </div>

      <AnimatePresence>
        {reportGenerated && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: -20 }} 
            animate={{ opacity: 1, scale: 1, y: 0 }} 
            exit={{ opacity: 0, scale: 0.9, y: -20 }}
            className="bg-green-500/20 border border-green-500/50 text-green-400 p-4 rounded-xl flex items-center gap-3"
          >
            <CheckCircle2 className="w-5 h-5" />
            تم رفع التقرير الشامل بنجاح إلى النظام المركزي.
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Types of Goods */}
        <div className="glass-card p-6 md:col-span-2">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Package className="text-dubai-gold w-5 h-5" /> أنواع البضائع التجارية (صادرات وواردات)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { name: 'الذهب والمجوهرات والألماس', value: '35%', trend: 'up' },
              { name: 'الهواتف والأجهزة الذكية', value: '22%', trend: 'up' },
              { name: 'السيارات وقطع الغيار', value: '15%', trend: 'down' },
              { name: 'الزيوت النفطية (معاد تصديرها)', value: '12%', trend: 'up' },
              { name: 'المواد الغذائية والأساسية', value: '10%', trend: 'up' },
              { name: 'أخرى', value: '6%', trend: 'neutral' },
            ].map((item, i) => (
              <div key={i} className="bg-white/5 border border-white/10 p-4 rounded-xl flex justify-between items-center hover:bg-white/10 transition-colors">
                <span className="text-sm text-gray-300 font-bold">{item.name}</span>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-black text-white">{item.value}</span>
                  {item.trend === 'up' ? <TrendingUp className="w-4 h-4 text-green-400" /> : 
                   item.trend === 'down' ? <TrendingDown className="w-4 h-4 text-red-400" /> : 
                   <Activity className="w-4 h-4 text-gray-400" />}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Countries */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Globe className="text-dubai-gold w-5 h-5" /> أكثر الدول تعاملاً
          </h3>
          <div className="space-y-4">
            {[
              { country: 'الصين', type: 'واردات: إلكترونيات، آلات', color: 'bg-blue-500' },
              { country: 'الهند', type: 'صادرات/واردات: مجوهرات، أغذية', color: 'bg-orange-500' },
              { country: 'الولايات المتحدة', type: 'واردات: سيارات، طائرات', color: 'bg-red-500' },
              { country: 'السعودية', type: 'صادرات: سلع استهلاكية، مواد بناء', color: 'bg-green-500' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 p-3 bg-white/5 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                <div className={`w-3 h-3 mt-1.5 rounded-full shadow-[0_0_10px_currentColor] ${item.color} text-${item.color.split('-')[1]}-400`} />
                <div>
                  <h4 className="text-sm font-black text-white">{item.country}</h4>
                  <p className="text-[11px] text-gray-400 mt-1">{item.type}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Shipment Tracking System Integration */}
      <div className="grid grid-cols-1 gap-6">
        <div className="h-[500px]">
          <ShipmentTrackingSystem />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Impact on Dubai & Customs */}
        <div className="glass-card p-6 border-emerald-500/20 bg-emerald-500/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 blur-3xl rounded-full" />
          <h3 className="text-lg font-bold text-emerald-400 mb-4 flex items-center gap-2 relative z-10">
            <TrendingUp className="w-5 h-5" /> تأثير التجارة على دبي وإيرادات الجمارك
          </h3>
          <ul className="space-y-4 relative z-10">
            <li className="flex gap-3 text-sm text-gray-300 bg-black/20 p-3 rounded-xl border border-white/5">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <span><strong className="text-white">النمو الاقتصادي:</strong> تساهم التجارة غير النفطية بأكثر من 25% من الناتج المحلي الإجمالي لإمارة دبي، مما يعزز التنوع الاقتصادي.</span>
            </li>
            <li className="flex gap-3 text-sm text-gray-300 bg-black/20 p-3 rounded-xl border border-white/5">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <span><strong className="text-white">إيرادات الجمارك:</strong> ارتفاع ملحوظ في الإيرادات الجمركية نتيجة زيادة حجم التبادل التجاري وتسهيل الإجراءات عبر الأنظمة الذكية.</span>
            </li>
            <li className="flex gap-3 text-sm text-gray-300 bg-black/20 p-3 rounded-xl border border-white/5">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <span><strong className="text-white">الاستثمار الأجنبي:</strong> تعزيز مكانة دبي كمركز لوجستي عالمي يجذب المزيد من الاستثمارات الأجنبية المباشرة.</span>
            </li>
          </ul>
        </div>

        {/* Impact of Challenges */}
        <div className="glass-card p-6 border-red-500/20 bg-red-500/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/10 blur-3xl rounded-full" />
          <h3 className="text-lg font-bold text-red-400 mb-4 flex items-center gap-2 relative z-10">
            <AlertTriangle className="w-5 h-5" /> تأثير التحديات الحالية على التجارة والجمارك
          </h3>
          <ul className="space-y-4 relative z-10">
            <li className="flex gap-3 text-sm text-gray-300 bg-black/20 p-3 rounded-xl border border-white/5">
              <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
              <span><strong className="text-white">اضطرابات سلاسل التوريد:</strong> أزمة البحر الأحمر أدت إلى زيادة تكاليف الشحن وتأخير وصول بعض الواردات، مما يتطلب مرونة جمركية أعلى.</span>
            </li>
            <li className="flex gap-3 text-sm text-gray-300 bg-black/20 p-3 rounded-xl border border-white/5">
              <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
              <span><strong className="text-white">الضغط التشغيلي:</strong> تحول جزء من الشحن البحري إلى الشحن الجوي زاد من الضغط على المراكز الجمركية الجوية في دبي.</span>
            </li>
            <li className="flex gap-3 text-sm text-gray-300 bg-black/20 p-3 rounded-xl border border-white/5">
              <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
              <span><strong className="text-white">التأثير على الإيرادات:</strong> تقلبات مؤقتة في الإيرادات نتيجة تأخر الشحنات، يقابلها زيادة في إيرادات التخليص السريع والشحن الجوي.</span>
            </li>
          </ul>
        </div>
      </div>
    </motion.div>
  );
};
