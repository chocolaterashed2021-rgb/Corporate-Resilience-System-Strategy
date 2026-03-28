import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FileText, Zap, Building2, Users, Ship, Globe, Activity, BarChart3, ShieldCheck, ListTodo, RefreshCcw, List, ArrowLeft, AlertTriangle, CheckCircle2, Box, Clock } from 'lucide-react';

export const OfficialDirectiveTrigger = () => {
  const [activeTab, setActiveTab] = useState<'news' | 'appRole' | 'dubaiCustoms' | 'departments' | 'centers' | 'system'>('news');

  return (
    <div className="glass-card border-dubai-gold/30 overflow-hidden relative mb-6">
      {/* Background styling */}
      <div className="absolute inset-0 bg-gradient-to-br from-dubai-navy/80 to-dubai-deep/90 z-0" />
      <div className="absolute top-0 right-0 w-64 h-64 bg-dubai-gold/5 rounded-full blur-3xl z-0" />
      
      <div className="relative z-10 p-6">
        <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-4">
          <div className="w-12 h-12 rounded-xl bg-dubai-gold/20 flex items-center justify-center border border-dubai-gold/40 shadow-[0_0_20px_rgba(212,175,55,0.3)]">
            <FileText className="text-dubai-gold w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2 py-0.5 rounded bg-red-500/20 text-red-400 text-[9px] font-black uppercase border border-red-500/30 animate-pulse">
                توجيه استراتيجي
              </span>
              <span className="text-[10px] text-gray-400 font-mono">{new Date().toLocaleDateString('ar-AE')}</span>
            </div>
            <h2 className="text-xl font-black text-white font-display">خبر رسمي | جمارك دبي</h2>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Tabs/Navigation */}
          <div className="lg:w-1/4 flex flex-col gap-2">
            {[
              { id: 'news', label: 'الخبر الرسمي', icon: <FileText size={16} /> },
              { id: 'appRole', label: 'دور الخبر في التطبيق', icon: <Zap size={16} /> },
              { id: 'dubaiCustoms', label: 'مستوى جمارك دبي', icon: <Building2 size={16} /> },
              { id: 'departments', label: 'مستوى الإدارات', icon: <Users size={16} /> },
              { id: 'centers', label: 'مستوى المراكز', icon: <Ship size={16} /> },
              { id: 'system', label: 'ربط المنظومة', icon: <Globe size={16} /> },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                  activeTab === tab.id 
                    ? 'bg-dubai-gold/20 text-dubai-gold border border-dubai-gold/30 shadow-[0_0_15px_rgba(212,175,55,0.15)]' 
                    : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-transparent'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>

          {/* Content Area */}
          <div className="lg:w-3/4 bg-black/20 rounded-2xl p-6 border border-white/5 min-h-[400px]">
            <AnimatePresence mode="wait">
              {activeTab === 'news' && (
                <motion.div
                  key="news"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-4 text-gray-200 leading-relaxed text-sm"
                >
                  <p className="font-bold text-white text-lg mb-4">تعزيز جاهزية واستدامة القطاع اللوجستي</p>
                  <p>ضمن جهودها المستمرة لتعزيز جاهزية واستدامة القطاع اللوجستي، شاركت جمارك دبي في الاجتماع التنسيقي رفيع المستوى الذي ترأسه ثاني بن أحمد الزيودي، ونظمته مؤسسة الموانئ والجمارك والمنطقة الحرة، بمشاركة شركات الملاحة العالمية وممثلي جمعيات الشحن البحري.</p>
                  <p>ويأتي هذا الاجتماع في إطار تعزيز التكامل والتنسيق المشترك لمواجهة التحديات الراهنة التي تشهدها سلاسل الإمداد الإقليمية، بما يضمن استمرارية تدفق التجارة وسلاسة حركة البضائع عبر المنافذ الجمركية.</p>
                  <p>وأكد عبدالله بو سناد أن جمارك دبي تواصل تطوير منظومتها الجمركية وفق أفضل الممارسات العالمية، من خلال تبني الحلول الذكية وتعزيز التكامل مع الشركاء الاستراتيجيين، بما يسهم في رفع كفاءة العمليات وتسريع الإجراءات.</p>
                  <div className="bg-white/5 p-4 rounded-xl border border-white/10 my-4">
                    <p className="font-bold text-dubai-gold mb-2">وشهد الاجتماع مناقشة عدد من المحاور الاستراتيجية، أبرزها:</p>
                    <ul className="list-disc list-inside space-y-1 text-gray-300">
                      <li>جاهزية الموانئ والمراكز الجمركية</li>
                      <li>ضمان استمرارية العمليات دون انقطاع</li>
                      <li>تطوير الحلول اللوجستية المتكاملة</li>
                      <li>تعزيز التنسيق بين الجهات الحكومية والخاصة</li>
                      <li>اعتماد خطط بديلة لمواجهة التحديات الطارئة</li>
                    </ul>
                  </div>
                  <p>كما تم التأكيد على أهمية تعزيز مرونة سلاسل الإمداد من خلال رفع كفاءة العمليات التشغيلية في المراكز الجمركية، وتبني حلول مبتكرة تدعم استدامة التجارة.</p>
                  <p>وتواصل جمارك دبي التزامها بتوفير بيئة جمركية آمنة وفعالة، تدعم النمو الاقتصادي وتعزز مكانة إمارة دبي كمركز عالمي للتجارة والخدمات اللوجستية.</p>
                </motion.div>
              )}

              {activeTab === 'appRole' && (
                <motion.div
                  key="appRole"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <div className="bg-dubai-gold/10 p-4 rounded-xl border border-dubai-gold/20">
                    <p className="text-dubai-gold font-bold mb-2 flex items-center gap-2">
                      <Zap size={18} /> محرك تشغيل ذكي (Operational Trigger)
                    </p>
                    <p className="text-sm text-gray-300">لم يعد الخبر مجرد محتوى إعلامي، بل يتحول داخل التطبيق إلى محرك تشغيل ذكي يدعم الاستجابة الفورية واتخاذ القرار.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                      <h4 className="font-black text-white mb-3 flex items-center gap-2">
                        <Activity size={16} className="text-blue-400" /> 1. رصد المخاطر
                      </h4>
                      <p className="text-xs text-gray-400 mb-2">يقوم التطبيق بتحليل الخبر واستخلاص مؤشرات:</p>
                      <ul className="text-xs text-gray-300 list-disc list-inside mb-3">
                        <li>اضطرابات سلاسل الإمداد</li>
                        <li>تحديات جيوسياسية</li>
                      </ul>
                      <div className="bg-blue-500/10 p-2 rounded border border-blue-500/20 text-xs text-blue-300">
                        <span className="font-bold block mb-1">النتيجة:</span>
                        ⚠️ تنبيهات مرونة فورية<br/>
                        📈 رفع مستوى الجاهزية التشغيلية
                      </div>
                    </div>

                    <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                      <h4 className="font-black text-white mb-3 flex items-center gap-2">
                        <Zap size={16} className="text-yellow-400" /> 2. تفعيل الوضع الذكي
                      </h4>
                      <p className="text-xs text-gray-400 mb-2">بمجرد إدخال الخبر يتم:</p>
                      <ul className="text-xs text-gray-300 space-y-2">
                        <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-yellow-400" /> تفعيل وضع الاستجابة السريعة</li>
                        <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-yellow-400" /> تشغيل سيناريوهات بديلة تلقائيًا</li>
                        <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-yellow-400" /> عرض لوحات تحكم لحظية</li>
                      </ul>
                    </div>

                    <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                      <h4 className="font-black text-white mb-3 flex items-center gap-2">
                        <BarChart3 size={16} className="text-emerald-400" /> 3. دعم اتخاذ القرار
                      </h4>
                      <p className="text-xs text-gray-400 mb-2">يغذي الخبر:</p>
                      <ul className="text-xs text-gray-300 list-disc list-inside mb-3">
                        <li>محرك التحليل الذكي</li>
                        <li>مؤشرات الأداء (KPIs)</li>
                        <li>نماذج التنبؤ بالمخاطر</li>
                      </ul>
                      <div className="bg-emerald-500/10 p-2 rounded border border-emerald-500/20 text-xs text-emerald-300">
                        <span className="font-bold block mb-1">النتيجة:</span>
                        ✓ قرارات أسرع<br/>
                        ✓ تقليل التعطل<br/>
                        ✓ رفع الكفاءة التشغيلية
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'dubaiCustoms' && (
                <motion.div
                  key="dubaiCustoms"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <p className="text-gray-300 text-sm">يمثل الخبر توجيهًا استراتيجيًا رسميًا ينعكس مباشرة على المنظومة الجمركية:</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white/5 p-5 rounded-xl border border-white/10 hover:border-dubai-gold/30 transition-all">
                      <ShieldCheck className="text-dubai-gold w-8 h-8 mb-3" />
                      <h4 className="font-black text-white mb-2">رفع الجاهزية</h4>
                      <ul className="text-sm text-gray-400 space-y-1">
                        <li>• تعزيز التفتيش الذكي</li>
                        <li>• تسريع عمليات التخليص</li>
                        <li>• مراقبة تدفق البضائع</li>
                      </ul>
                    </div>
                    <div className="bg-white/5 p-5 rounded-xl border border-white/10 hover:border-dubai-gold/30 transition-all">
                      <ListTodo className="text-dubai-gold w-8 h-8 mb-3" />
                      <h4 className="font-black text-white mb-2">توحيد الإجراءات</h4>
                      <ul className="text-sm text-gray-400 space-y-1">
                        <li>• مرجع تشغيلي موحد</li>
                        <li>• رسالة قيادية واضحة لجميع القطاعات</li>
                      </ul>
                    </div>
                    <div className="bg-white/5 p-5 rounded-xl border border-white/10 hover:border-dubai-gold/30 transition-all">
                      <Globe className="text-dubai-gold w-8 h-8 mb-3" />
                      <h4 className="font-black text-white mb-2">تعزيز الشراكات</h4>
                      <ul className="text-sm text-gray-400 space-y-1">
                        <li>• تكامل مع الموانئ</li>
                        <li>• تنسيق مع شركات الملاحة العالمية</li>
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'departments' && (
                <motion.div
                  key="departments"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <p className="text-gray-300 text-sm">يتحول الخبر إلى خطة تشغيلية تنفيذية في الإدارات الجمركية:</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-gradient-to-br from-white/10 to-transparent p-5 rounded-xl border border-white/10">
                      <h4 className="font-black text-white mb-4 flex items-center gap-2">
                        <Activity className="text-dubai-gold" size={18} /> إجراءات مباشرة
                      </h4>
                      <ul className="space-y-3">
                        <motion.li 
                          whileHover={{ scale: 1.02, x: -5 }}
                          className="flex items-center gap-3 text-sm text-white bg-white/5 p-2 rounded-lg cursor-pointer border border-white/10 hover:border-blue-500/50 hover:bg-blue-500/10 transition-colors"
                        >
                          <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center shrink-0"><RefreshCcw size={14} className="text-blue-400" /></div>
                          تحديث خطط الطوارئ
                        </motion.li>
                        <motion.li 
                          whileHover={{ scale: 1.02, x: -5 }}
                          className="flex items-center gap-3 text-sm text-white bg-white/5 p-2 rounded-lg cursor-pointer border border-white/10 hover:border-emerald-500/50 hover:bg-emerald-500/10 transition-colors"
                        >
                          <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center shrink-0"><List size={14} className="text-emerald-400" /></div>
                          مراجعة الإجراءات
                        </motion.li>
                        <li className="flex items-center gap-3 text-sm text-gray-300 p-2">
                          <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0"><FileText size={14} className="text-orange-400" /></div>
                          رفع تقارير الجاهزية
                        </li>
                      </ul>
                    </div>

                    <div className="bg-gradient-to-br from-white/10 to-transparent p-5 rounded-xl border border-white/10">
                      <h4 className="font-black text-white mb-4 flex items-center gap-2">
                        <Box className="text-dubai-gold" size={18} /> أمثلة تطبيقية
                      </h4>
                      <ul className="space-y-3">
                        <li className="flex items-center gap-3 text-sm text-gray-300 p-2">
                          <span className="font-bold text-white w-24">إدارة المخاطر</span>
                          <ArrowLeft size={14} className="text-gray-500" />
                          <span className="text-dubai-gold">تحديث قائمة المخاطر</span>
                        </li>
                        <motion.li 
                          animate={{ scale: [1, 1.02, 1], boxShadow: ["0px 0px 0px rgba(212,175,55,0)", "0px 0px 15px rgba(212,175,55,0.3)", "0px 0px 0px rgba(212,175,55,0)"] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="flex items-center gap-3 text-sm text-gray-300 p-2 rounded-lg bg-dubai-gold/10 border border-dubai-gold/30 relative overflow-hidden"
                        >
                          <div className="absolute inset-0 bg-gradient-to-r from-dubai-gold/20 to-transparent animate-pulse" />
                          <span className="font-bold text-white w-24 relative z-10">العمليات</span>
                          <ArrowLeft size={14} className="text-dubai-gold relative z-10" />
                          <span className="text-dubai-gold font-black relative z-10">تعزيز فرق العمل</span>
                        </motion.li>
                        <li className="flex items-center gap-3 text-sm text-gray-300 p-2">
                          <span className="font-bold text-white w-24">التفتيش</span>
                          <ArrowLeft size={14} className="text-gray-500" />
                          <span className="text-dubai-gold">رفع مستوى التدقيق</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'centers' && (
                <motion.div
                  key="centers"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <p className="text-gray-300 text-sm">هنا يتحول الخبر إلى تنفيذ ميداني فوري في المراكز الجمركية:</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white/5 p-4 rounded-xl border border-white/10 relative overflow-hidden group">
                      <div className="absolute top-0 right-0 w-16 h-16 bg-blue-500/10 rounded-full blur-xl group-hover:bg-blue-500/20 transition-all" />
                      <Ship className="text-blue-400 w-6 h-6 mb-3 relative z-10" />
                      <h4 className="font-black text-white mb-2 relative z-10">تشغيل مرن</h4>
                      <ul className="text-xs text-gray-400 space-y-1 relative z-10">
                        <li>• إعادة توجيه مسارات الشحن</li>
                        <li>• التعامل مع ضغط العمليات</li>
                      </ul>
                    </div>
                    
                    <div className="bg-white/5 p-4 rounded-xl border border-white/10 relative overflow-hidden group">
                      <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-500/10 rounded-full blur-xl group-hover:bg-emerald-500/20 transition-all" />
                      <Clock className="text-emerald-400 w-6 h-6 mb-3 relative z-10" />
                      <h4 className="font-black text-white mb-2 relative z-10">تسريع الإجراءات</h4>
                      <ul className="text-xs text-gray-400 space-y-1 relative z-10">
                        <li>• تقليل زمن التخليص</li>
                        <li>• إعطاء أولوية للبضائع الحيوية</li>
                      </ul>
                    </div>

                    <div className="bg-white/5 p-4 rounded-xl border border-white/10 relative overflow-hidden group">
                      <div className="absolute top-0 right-0 w-16 h-16 bg-purple-500/10 rounded-full blur-xl group-hover:bg-purple-500/20 transition-all" />
                      <Zap className="text-purple-400 w-6 h-6 mb-3 relative z-10" />
                      <h4 className="font-black text-white mb-2 relative z-10">استجابة لحظية</h4>
                      <ul className="text-xs text-gray-400 space-y-1 relative z-10">
                        <li>• استقبال التعليمات من التطبيق</li>
                        <li>• تحديث الحالة التشغيلية بشكل فوري</li>
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'system' && (
                <motion.div
                  key="system"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <p className="text-gray-300 text-sm">يحوّل التطبيق الخبر إلى مركز تحكم للمرونة المؤسسية يربط بين جميع المستويات:</p>
                  
                  <div className="flex flex-col items-center py-4">
                    <div className="flex items-center gap-4 w-full max-w-2xl justify-between relative">
                      {/* Connecting Line */}
                      <div className="absolute top-1/2 left-8 right-8 h-0.5 bg-gradient-to-r from-dubai-gold/10 via-dubai-gold/50 to-dubai-gold/10 -translate-y-1/2 z-0" />
                      
                      <div className="flex flex-col items-center gap-2 relative z-10">
                        <div className="w-12 h-12 rounded-full bg-dubai-navy border-2 border-dubai-gold flex items-center justify-center shadow-[0_0_15px_rgba(212,175,55,0.4)]">
                          <Users className="text-dubai-gold w-5 h-5" />
                        </div>
                        <span className="text-xs font-bold text-white">القيادة</span>
                      </div>
                      <div className="flex flex-col items-center gap-2 relative z-10">
                        <div className="w-12 h-12 rounded-full bg-dubai-navy border-2 border-dubai-gold flex items-center justify-center shadow-[0_0_15px_rgba(212,175,55,0.4)]">
                          <Building2 className="text-dubai-gold w-5 h-5" />
                        </div>
                        <span className="text-xs font-bold text-white">جمارك دبي</span>
                      </div>
                      <div className="flex flex-col items-center gap-2 relative z-10">
                        <div className="w-12 h-12 rounded-full bg-dubai-navy border-2 border-dubai-gold flex items-center justify-center shadow-[0_0_15px_rgba(212,175,55,0.4)]">
                          <Box className="text-dubai-gold w-5 h-5" />
                        </div>
                        <span className="text-xs font-bold text-white">الإدارات</span>
                      </div>
                      <div className="flex flex-col items-center gap-2 relative z-10">
                        <div className="w-12 h-12 rounded-full bg-dubai-navy border-2 border-dubai-gold flex items-center justify-center shadow-[0_0_15px_rgba(212,175,55,0.4)]">
                          <Ship className="text-dubai-gold w-5 h-5" />
                        </div>
                        <span className="text-xs font-bold text-white">المراكز</span>
                      </div>
                    </div>

                    <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-2xl">
                      <div className="bg-white/5 p-3 rounded-lg text-center border border-white/10">
                        <BarChart3 className="w-5 h-5 text-blue-400 mx-auto mb-2" />
                        <span className="text-xs text-gray-300">لوحات تحكم ذكية</span>
                      </div>
                      <div className="bg-white/5 p-3 rounded-lg text-center border border-white/10">
                        <AlertTriangle className="w-5 h-5 text-orange-400 mx-auto mb-2" />
                        <span className="text-xs text-gray-300">تنبيهات فورية</span>
                      </div>
                      <div className="bg-white/5 p-3 rounded-lg text-center border border-white/10">
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 mx-auto mb-2" />
                        <span className="text-xs text-gray-300">قرارات تشغيلية مباشرة</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-dubai-gold/20 to-transparent p-4 rounded-xl border-r-4 border-dubai-gold">
                    <h4 className="font-black text-dubai-gold mb-2 flex items-center gap-2">
                      <Zap size={16} /> القيمة الاستراتيجية للخبر
                    </h4>
                    <p className="text-xs text-gray-300 mb-2">الخبر لم يعد مجرد نقل معلومات، بل أصبح:</p>
                    <div className="flex flex-wrap gap-3">
                      <span className="px-3 py-1 rounded-full bg-black/30 text-white text-[10px] font-bold border border-white/10">✔️ نظام إنذار مبكر</span>
                      <span className="px-3 py-1 rounded-full bg-black/30 text-white text-[10px] font-bold border border-white/10">✔️ أداة توجيه قيادي</span>
                      <span className="px-3 py-1 rounded-full bg-black/30 text-white text-[10px] font-bold border border-white/10">✔️ محرك لاتخاذ القرار</span>
                      <span className="px-3 py-1 rounded-full bg-black/30 text-white text-[10px] font-bold border border-white/10">✔️ منصة تشغيل للأزمات</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};
