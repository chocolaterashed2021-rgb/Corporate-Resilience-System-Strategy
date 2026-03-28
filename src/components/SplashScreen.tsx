import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Activity, Zap, Globe } from 'lucide-react';
import { InsafLogo } from './common/InsafLogo';

export const SplashScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(1), 1000),
      setTimeout(() => setStep(2), 2500),
      setTimeout(() => setStep(3), 4000),
      setTimeout(() => onComplete(), 5500),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[100] bg-dubai-navy flex items-center justify-center overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-dubai-gold/10 rounded-full blur-[150px]" />
      </div>

      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div
            key="logo"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            className="flex flex-col items-center gap-6"
          >
            <InsafLogo className="w-32 h-32" />
            <div className="text-center">
              <h1 className="text-2xl font-black text-white tracking-tighter mb-2">استراتيجية المرونة المؤسسية - جمارك دبي</h1>
              <p className="text-xs text-dubai-gold font-black uppercase tracking-[0.3em]">Strategic Customs AI</p>
            </div>
          </motion.div>
        )}

        {step === 1 && (
          <motion.div
            key="resilience"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex flex-col items-center gap-8"
          >
            <div className="p-6 bg-dubai-gold/10 rounded-full border border-dubai-gold/20">
              <ShieldCheck className="w-16 h-16 text-dubai-gold" />
            </div>
            <div className="text-center">
              <h2 className="text-3xl font-black text-white mb-4 leading-tight">استراتيجية المرونة المؤسسية - جمارك دبي</h2>
              <p className="text-xl text-gray-400 font-bold">Institutional Resilience Framework</p>
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center gap-12 w-full max-w-md px-8"
          >
            <div className="grid grid-cols-3 gap-8 w-full">
              {[
                { icon: Activity, label: 'تحليل البيانات' },
                { icon: Zap, label: 'استجابة ذكية' },
                { icon: Globe, label: 'تكامل عالمي' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.2 }}
                  className="flex flex-col items-center gap-3"
                >
                  <item.icon className="text-dubai-gold w-6 h-6" />
                  <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{item.label}</span>
                </motion.div>
              ))}
            </div>
            <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                className="h-full bg-dubai-gold"
              />
            </div>
            <p className="text-[10px] font-black text-dubai-gold uppercase tracking-[0.4em] animate-pulse">
              Initializing Strategic Core...
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
