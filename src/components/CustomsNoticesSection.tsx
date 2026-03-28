import React from 'react';
import { FileText, ArrowRight, Clock } from 'lucide-react';

export const CustomsNoticesSection = () => {
  const notices = [
    { id: '1', title: 'إعلان 04/2026: تفعيل الممر الأخضر بين دبي وعمان للشحنات المحولة برياً', impact: 'عالي', category: 'تسهيل', date: '2026-03-14' },
    { id: '2', title: 'إعلان 03/2026: تسهيل جمركي مؤقت للبضائع عبر خورفكان والفجيرة', impact: 'عالي', category: 'تسهيل', date: '2026-03-08' },
    { id: '3', title: 'تحديث إجراءات التفتيش للبضائع الحساسة في المنافذ البرية', impact: 'متوسط', category: 'حماية', date: '2026-03-15' },
  ];

  return (
    <div className="glass-card p-6 bg-dubai-navy/40 border-white/5">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
          <FileText size={14} className="text-dubai-gold" /> الإعلانات الجمركية وتأثيرها
        </h3>
        <a 
          href="https://www.dubaicustoms.gov.ae/ar/CustomsInformation/Pages/CustomsNotices.aspx" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-[10px] font-black text-dubai-gold hover:text-white transition-colors flex items-center gap-1"
        >
          الموقع الرسمي <ArrowRight size={10} />
        </a>
      </div>
      <div className="space-y-3">
        {notices.map((notice) => (
          <div key={notice.id} className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all group">
            <div className="flex justify-between items-start mb-2">
              <h4 className="text-[11px] font-black text-white leading-relaxed">{notice.title}</h4>
              <span className={`text-[8px] font-black px-2 py-0.5 rounded-full ${
                notice.impact === 'عالي' ? 'bg-red-500/20 text-red-400' : 
                notice.impact === 'متوسط' ? 'bg-orange-500/20 text-orange-400' : 'bg-green-500/20 text-green-400'
              }`}>
                تأثير {notice.impact}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Clock size={12} className="text-gray-600" />
                <span className="text-[10px] text-gray-600 font-mono">{notice.date}</span>
              </div>
              <span className="text-[10px] font-black text-dubai-gold uppercase tracking-widest">{notice.category}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
