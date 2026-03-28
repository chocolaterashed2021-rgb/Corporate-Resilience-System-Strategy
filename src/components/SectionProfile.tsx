import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UserCircle, Settings, Bell, Globe, Moon, ShieldCheck, Zap, RefreshCcw, ArrowRight, LogOut, X } from 'lucide-react';
import { UserInfo, UserRole } from '../types';

interface SectionProfileProps {
  user: UserInfo | null;
  handleLogout: () => void;
  isOpen: boolean;
  onClose: () => void;
}

export const SectionProfile = ({ user, handleLogout, isOpen, onClose }: SectionProfileProps) => (
  <AnimatePresence>
    {isOpen && (
      <>
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
        />
        <motion.div 
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="fixed top-0 right-0 h-full w-full max-w-md bg-dubai-navy border-l border-white/10 z-[101] overflow-y-auto p-8 shadow-2xl"
        >
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-xl font-black text-white uppercase tracking-widest">الملف الشخصي</h2>
            <button 
              onClick={onClose}
              className="p-2 rounded-xl bg-white/5 text-gray-400 hover:text-white transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          <div className="space-y-6">
            <div className="glass-card p-6 flex flex-col items-center gap-4 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-dubai-gold/5 blur-2xl rounded-full" />
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-dubai-gold to-dubai-purple p-1 relative z-10">
                <div className="w-full h-full rounded-full bg-dubai-navy flex items-center justify-center border-4 border-dubai-navy overflow-hidden">
                  <UserCircle className="w-16 h-16 text-white" />
                </div>
              </div>
              <div className="text-center relative z-10">
                <h2 className="text-xl font-black text-white font-display mb-1">{user?.name}</h2>
                <div className="flex flex-col items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-dubai-gold/10 text-dubai-gold text-[8px] font-black border border-dubai-gold/20 uppercase tracking-widest">
                    {user?.role === UserRole.DIRECTOR_GENERAL ? 'المدير العام' : user?.role === UserRole.DEPARTMENT_MANAGER ? 'مدير إدارة' : 'مدير مركز'}
                  </span>
                  {user?.department && (
                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                      {user.department}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-xs font-black text-dubai-gold uppercase tracking-widest flex items-center gap-2">
                <Settings size={14} /> الإعدادات العامة
              </h3>
              <div className="space-y-3">
                {[
                  { icon: Bell, label: 'التنبيهات', value: 'مفعلة' },
                  { icon: Globe, label: 'اللغة', value: 'العربية' },
                  { icon: Moon, label: 'المظهر', value: 'داكن' },
                  { icon: ShieldCheck, label: 'الأمان', value: 'مستوى عالٍ' },
                ].map((item, i) => (
                  <button key={i} className="w-full flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all group">
                    <div className="flex items-center gap-3">
                      <item.icon size={16} className="text-dubai-gold" />
                      <span className="text-xs font-bold text-gray-300">{item.label}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-gray-500 font-bold">{item.value}</span>
                      <ArrowRight size={12} className="text-gray-600 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-8">
              <button 
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-3 p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-500 hover:bg-red-500 hover:text-white transition-all font-black text-xs uppercase tracking-widest"
              >
                <LogOut size={16} /> تسجيل الخروج
              </button>
            </div>
          </div>
        </motion.div>
      </>
    )}
  </AnimatePresence>
);
