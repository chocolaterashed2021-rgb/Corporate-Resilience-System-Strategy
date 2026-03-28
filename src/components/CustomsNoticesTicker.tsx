import React from 'react';
import { motion } from 'motion/react';
import { Bell, ArrowRight } from 'lucide-react';

export const CustomsNoticesTicker = () => {
  const notices = [
    "إعلان جمركي رقم (1) لسنة 2024 بشأن تنظيم إجراءات الاستيراد والتصدير",
    "تحديث قائمة السلع المقيدة والمحظورة - مارس 2024",
    "تسهيلات جديدة للشركات المعتمدة في برنامج المشغل الاقتصادي المعتمد",
    "إرشادات جمركية للمسافرين عبر منافذ دبي الجوية والبرية",
    "تفعيل نظام التخليص المسبق للشحنات البحرية لتقليل زمن الانتظار",
    "تنبيه: تحديث أنظمة التفتيش الذكية في مركز جمارك جبل علي",
    "إطلاق مبادرة 'الجمارك الخضراء' لتعزيز الاستدامة في العمليات الجمركية"
  ];

  return (
    <div className="bg-dubai-navy/90 backdrop-blur-xl border-b border-dubai-gold/30 py-2.5 overflow-hidden relative z-[100] shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
      <div className="max-w-7xl mx-auto px-4 flex items-center gap-6">
        <div className="flex items-center gap-3 shrink-0 bg-dubai-gold/20 px-4 py-1.5 rounded-full border border-dubai-gold/40 shadow-[0_0_15px_rgba(201,163,87,0.2)]">
          <Bell size={14} className="text-dubai-gold animate-bounce" />
          <span className="text-[11px] font-black text-white uppercase tracking-widest whitespace-nowrap">الإعلانات الجمركية</span>
        </div>
        <div className="flex-1 overflow-hidden relative h-6 flex items-center">
          <motion.div 
            animate={{ x: ["100%", "-100%"] }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="absolute whitespace-nowrap flex gap-16 items-center"
          >
            {notices.map((notice, i) => (
              <a 
                key={i}
                href="https://www.dubaicustoms.gov.ae/ar/CustomsInformation/Pages/CustomsNotices.aspx"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[12px] font-bold text-gray-200 hover:text-dubai-gold transition-all flex items-center gap-2 group"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-dubai-gold/40 group-hover:bg-dubai-gold transition-colors" />
                {notice}
              </a>
            ))}
          </motion.div>
        </div>
        <a 
          href="https://www.dubaicustoms.gov.ae/ar/CustomsInformation/Pages/CustomsNotices.aspx"
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 text-[11px] font-black text-dubai-gold hover:text-white transition-colors flex items-center gap-2 bg-white/5 px-4 py-1.5 rounded-full border border-white/10"
        >
          عرض كافة الإعلانات <ArrowRight size={14} />
        </a>
      </div>
    </div>
  );
};
