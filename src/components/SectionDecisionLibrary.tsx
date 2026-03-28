import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Library, Search, FileText, Download, StickyNote, Save, X } from 'lucide-react';

export const SectionDecisionLibrary = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDoc, setSelectedDoc] = useState<any>(null);
  const [notes, setNotes] = useState<Record<string, string>>(() => {
    const saved = localStorage.getItem('decision_notes');
    return saved ? JSON.parse(saved) : {};
  });
  const [currentNote, setCurrentNote] = useState('');

  const handleSaveNote = () => {
    if (selectedDoc) {
      const updatedNotes = { ...notes, [selectedDoc.title]: currentNote };
      setNotes(updatedNotes);
      localStorage.setItem('decision_notes', JSON.stringify(updatedNotes));
      setSelectedDoc(null);
    }
  };

  useEffect(() => {
    if (selectedDoc) {
      setCurrentNote(notes[selectedDoc.title] || '');
    }
  }, [selectedDoc]);

  const allDecisions = [
    { title: 'بروتوكول الاستجابة لأزمات المضائق البحرية', date: '2024-03-10', category: 'أزمات', author: 'إدارة المخاطر' },
    { title: 'تقرير أداء الربع الرابع - 2023', date: '2024-01-15', category: 'تقارير', author: 'التميز المؤسسي' },
    { title: 'قرار تنظيم مسارات الشحن الجوي السريع', date: '2023-11-20', category: 'تشغيل', author: 'الشحن الجوي' },
    { title: 'خطة استمرارية الأعمال - النسخة 5.2', date: '2023-09-05', category: 'استراتيجية', author: 'مكتب المدير العام' },
  ];

  const filteredDecisions = allDecisions.filter(doc => 
    doc.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    doc.category.toLowerCase().includes(searchQuery.toLowerCase()) || 
    doc.author.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-black text-white flex items-center gap-3">
          <Library className="text-dubai-gold" /> مكتبة القرارات والتقارير
        </h2>
        <div className="flex gap-2">
          <button 
            onClick={() => {
              setNotes({});
              localStorage.removeItem('decision_notes');
            }}
            className="bg-red-500/10 text-red-500 px-4 py-2 rounded-xl text-[10px] font-black border border-red-500/20 hover:bg-red-500/20 transition-all"
          >
            مسح الكل
          </button>
          <button className="bg-white/5 text-white px-4 py-2 rounded-xl text-[10px] font-black border border-white/10">تقارير الأداء</button>
          <button className="bg-dubai-gold text-dubai-navy px-4 py-2 rounded-xl text-[10px] font-black">أرشفة قرار جديد</button>
        </div>
      </div>

      <div className="glass-card p-6">
        <div className="relative mb-6">
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
          <input 
            type="text" 
            placeholder="ابحث في القرارات، البروتوكولات، أو التقارير الاستراتيجية..." 
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pr-12 pl-4 text-white text-sm focus:outline-none focus:border-dubai-gold/50 transition-all text-right"
            dir="rtl"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="space-y-4">
          {filteredDecisions.length > 0 ? (
            filteredDecisions.map((doc, i) => (
              <div 
                key={i} 
                onClick={() => setSelectedDoc(doc)}
                className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-dubai-gold/10 text-dubai-gold">
                    <FileText size={20} />
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2 justify-end">
                      {notes[doc.title] && <StickyNote size={12} className="text-dubai-gold animate-pulse" />}
                      <h4 className="text-sm font-black text-white group-hover:text-dubai-gold transition-colors">{doc.title}</h4>
                    </div>
                    <div className="flex gap-3 mt-1 justify-end">
                      <span className="text-[9px] text-gray-500 uppercase font-bold">{doc.date}</span>
                      <span className="text-[9px] text-dubai-gold/60 uppercase font-bold">|</span>
                      <span className="text-[9px] text-gray-500 uppercase font-bold">{doc.author}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="px-3 py-1 rounded-lg bg-white/5 text-gray-400 text-[9px] font-black uppercase border border-white/10">{doc.category}</span>
                  <Download size={16} className="text-gray-600 group-hover:text-white transition-colors" />
                </div>
              </div>
            ))
          ) : (
            <div className="py-12 text-center">
              <p className="text-gray-500 text-sm font-black uppercase tracking-widest">لا توجد نتائج تطابق بحثك</p>
            </div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {selectedDoc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="glass-card w-full max-w-lg p-8 border-dubai-gold/30"
            >
              <div className="flex justify-between items-start mb-6">
                <button onClick={() => setSelectedDoc(null)} className="p-2 hover:bg-white/10 rounded-xl transition-all">
                  <X size={20} className="text-gray-500" />
                </button>
                <div className="text-right">
                  <h3 className="text-xl font-black text-white">{selectedDoc.title}</h3>
                  <p className="text-xs text-dubai-gold uppercase tracking-widest mt-1 font-bold">إضافة ملاحظات استراتيجية</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="relative">
                  <StickyNote className="absolute right-4 top-4 text-dubai-gold/50" size={20} />
                  <textarea
                    value={currentNote}
                    onChange={(e) => setCurrentNote(e.target.value)}
                    placeholder="اكتب ملاحظاتك هنا..."
                    className="w-full h-40 bg-white/5 border border-white/10 rounded-2xl p-6 pr-12 text-white text-sm focus:outline-none focus:border-dubai-gold/50 transition-all text-right resize-none"
                    dir="rtl"
                  />
                </div>
                
                <button
                  onClick={handleSaveNote}
                  className="w-full py-4 bg-dubai-gold text-dubai-navy rounded-2xl font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-white transition-all shadow-lg"
                >
                  <Save size={20} /> حفظ الملاحظات
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
