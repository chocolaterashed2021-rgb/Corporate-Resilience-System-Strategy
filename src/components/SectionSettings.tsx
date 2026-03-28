import React from 'react';
import { motion } from 'motion/react';
import { Settings, Bell, Globe, Moon, ShieldCheck, Zap, RefreshCcw, ArrowRight, UserCircle, LogOut } from 'lucide-react';

export const SectionSettings = () => {
  const settingsGroups = [
    {
      title: 'الإعدادات العامة (General Settings)',
      items: [
        { icon: Bell, label: 'التنبيهات الذكية', value: 'مفعلة' },
        { icon: Globe, label: 'اللغة المفضلة', value: 'العربية' },
        { icon: Moon, label: 'الوضع الليلي', value: 'تلقائي' },
        { icon: ShieldCheck, label: 'المصادقة الثنائية', value: 'مفعل' },
      ]
    },
    {
      title: 'إعدادات النظام (System Settings)',
      items: [
        { icon: Zap, label: 'سرعة المعالجة', value: 'عالية' },
        { icon: RefreshCcw, label: 'تحديث البيانات', value: 'كل 5 دقائق' },
      ]
    }
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-black text-white flex items-center gap-3">
          <Settings className="text-dubai-gold" /> الإعدادات (Settings)
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {settingsGroups.map((group, index) => (
          <div key={index} className="glass-card p-8 border-white/5 space-y-6">
            <h3 className="text-xs font-black text-dubai-gold uppercase tracking-widest flex items-center gap-2">
              {group.title}
            </h3>
            <div className="space-y-4">
              {group.items.map((item, i) => (
                <button key={i} className="w-full flex items-center justify-between p-5 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all group">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-white/5 rounded-xl border border-white/5 text-gray-400 group-hover:text-dubai-gold transition-colors">
                      <item.icon size={18} />
                    </div>
                    <span className="text-sm font-bold text-gray-200">{item.label}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-black text-dubai-gold bg-dubai-gold/10 px-3 py-1 rounded-lg">{item.value}</span>
                    <ArrowRight size={14} className="text-gray-600 group-hover:text-white group-hover:translate-x-1 transition-all" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}

        <div className="glass-card p-8 border-white/5 space-y-6">
          <h3 className="text-xs font-black text-dubai-gold uppercase tracking-widest flex items-center gap-2">
            <UserCircle size={14} /> الملف الشخصي (Profile)
          </h3>
          <div className="flex items-center gap-6 p-6 bg-white/5 rounded-3xl border border-white/5">
            <div className="w-20 h-20 rounded-2xl bg-dubai-gold flex items-center justify-center text-dubai-navy font-black text-2xl">
              DG
            </div>
            <div className="text-right">
              <h4 className="text-xl font-black text-white mb-1">سعادة المدير العام</h4>
              <p className="text-[10px] text-dubai-gold font-black uppercase tracking-widest">Executive Command</p>
            </div>
          </div>
          <button className="w-full flex items-center justify-center gap-3 p-5 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-500 hover:bg-red-500 hover:text-white transition-all font-black text-xs uppercase tracking-widest">
            <LogOut size={18} /> تسجيل الخروج (Logout)
          </button>
        </div>
      </div>
    </motion.div>
  );
};
