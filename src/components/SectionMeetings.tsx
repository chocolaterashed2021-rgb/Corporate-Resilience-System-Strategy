import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Video, Mic, MicOff, ShieldAlert, AlertTriangle, Zap, UserCircle, 
  Smartphone, LogOut, MessageSquare, Volume2, VolumeX, Send, 
  Bot, CheckCircle2, Shield, Users, History, ChevronUp, ChevronDown,
  TrendingUp, Package, ListTodo
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { UserInfo, UserRole } from '../types';

export const MeetingHistoryCard = ({ meeting }: { meeting: any }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="glass-card p-5 border border-white/10 hover:border-dubai-gold/30 transition-colors">
      <div className="flex justify-between items-center mb-3">
        <div>
          <h4 className="text-sm font-bold text-white">{meeting.title}</h4>
          <span className="text-[10px] text-gray-400">{meeting.date}</span>
        </div>
        <button 
          onClick={() => setIsExpanded(!isExpanded)}
          className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-dubai-gold transition-colors"
        >
          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>
      
      <AnimatePresence>
        {isExpanded && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="pt-4 border-t border-white/10 space-y-4">
              <div>
                <h5 className="text-[11px] font-black text-dubai-gold mb-2 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3 h-3" /> القرارات الرئيسية
                </h5>
                <ul className="space-y-1.5">
                  {meeting.decisions.map((dec: string, i: number) => (
                    <li key={i} className="text-[10px] text-gray-300 flex items-start gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-dubai-gold mt-1.5 shrink-0" />
                      {dec}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h5 className="text-[11px] font-black text-blue-400 mb-2 flex items-center gap-1.5">
                  <ListTodo className="w-3 h-3" /> الإجراءات المطلوبة
                </h5>
                <ul className="space-y-1.5">
                  {meeting.actions.map((act: string, i: number) => (
                    <li key={i} className="text-[10px] text-gray-300 flex items-start gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-blue-400 mt-1.5 shrink-0" />
                      {act}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const SectionMeetings = ({ 
  isWarRoomMode, 
  toggleWarRoomMode,
  user
}: { 
  isWarRoomMode: boolean, 
  toggleWarRoomMode: () => void,
  user: UserInfo | null
}) => {
  const [activeTab, setActiveTab] = useState('notes');
  const [isReading, setIsReading] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [isVoiceAssistantActive, setIsVoiceAssistantActive] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, sender: 'سعادة المدير العام', text: 'نحتاج إلى تقييم سريع لتأثير الأزمة على ميناء جبل علي.', time: '10:02', type: 'text' },
    { id: 2, sender: 'الاستراتيجي (AI)', text: 'تم تحليل البيانات. التأثير الحالي 15% تأخير في الشحنات. أوصي بتفعيل المسار البديل B.', time: '10:03', type: 'ai' },
    { id: 3, sender: 'أحمد المنصوري (قطاع التفتيش)', text: 'هل الكوادر الحالية كافية لتغطية المسار البديل B خلال الوردية المسائية؟', time: '10:05', type: 'text' },
    { id: 4, sender: 'الاستراتيجي (AI)', text: 'بناءً على جدول المناوبات، يوجد نقص بنسبة 12%. يُنصح باستدعاء فريق الدعم الاحتياطي (فريق ألف) لتغطية العجز.', time: '10:06', type: 'ai' },
    { id: 5, sender: 'مريم البلوشي (إدارة المخاطر)', text: 'ما هي نسبة المخاطر الأمنية في حال تسريع إجراءات التفتيش للمواد الغذائية؟', time: '10:08', type: 'text' },
    { id: 6, sender: 'الاستراتيجي (AI)', text: 'تسريع الإجراءات قد يرفع نسبة المخاطر بـ 4% فقط إذا تم الاعتماد على أجهزة الفحص بالأشعة السينية المتقدمة (X-Ray) وتفعيل خوارزميات الفحص الذكي.', time: '10:09', type: 'ai' },
    { id: 7, sender: 'خالد الشامسي (تقنية المعلومات)', text: 'هل يمكننا ربط بيانات الطقس مباشرة بنظام التخليص لتحديث أوقات الوصول تلقائياً؟', time: '10:11', type: 'text' },
    { id: 8, sender: 'الاستراتيجي (AI)', text: 'نعم، يمكن تفعيل واجهة برمجة التطبيقات (API) الخاصة بالمركز الوطني للأرصاد وربطها بنظام مرسال 2 خلال 45 دقيقة.', time: '10:12', type: 'ai' },
  ]);

  const handleReadResponse = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ar-AE';
      setIsReading(true);
      utterance.onend = () => setIsReading(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  const [isAiTyping, setIsAiTyping] = useState(false);
  const [isRecording, setIsRecording] = useState(false);

  const handleSendMessage = async (e?: React.FormEvent, textOverride?: string) => {
    if (e) e.preventDefault();
    const textToSend = textOverride || chatInput.trim();
    if (!textToSend) return;
    
    const newUserMsg = { 
      id: Date.now(), 
      sender: user?.name || 'أنت (حضور)', 
      text: textToSend, 
      time: new Date().toLocaleTimeString('ar-AE', { hour: '2-digit', minute: '2-digit' }), 
      type: 'text' 
    };
    setMessages(prev => [...prev, newUserMsg]);
    setChatInput('');
    setIsAiTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `أنت المستشار الذكي لجمارك دبي. أجب باختصار واحترافية على سؤال الحضور التالي: ${textToSend}`,
      });
      
      if (response.text) {
        const aiMsg = { id: Date.now() + 1, sender: 'الاستراتيجي (AI)', text: response.text || '', time: new Date().toLocaleTimeString('ar-AE', { hour: '2-digit', minute: '2-digit' }), type: 'ai' };
        setMessages(prev => [...prev, aiMsg]);
        
        if (isVoiceAssistantActive) {
          handleReadResponse(response.text);
        }
      }
    } catch (error) {
      console.error("AI Error:", error);
      setMessages(prev => [...prev, { id: Date.now() + 1, sender: 'الاستراتيجي (AI)', text: 'عذراً، حدث خطأ في النظام. يرجى المحاولة مرة أخرى.', time: new Date().toLocaleTimeString('ar-AE', { hour: '2-digit', minute: '2-digit' }), type: 'ai' }]);
    } finally {
      setIsAiTyping(false);
    }
  };

  const handleVoiceInput = () => {
    if (isRecording) return;
    setIsRecording(true);
    // Simulate voice recording and transcription
    setTimeout(() => {
      setIsRecording(false);
      handleSendMessage(undefined, "ما هي الإجراءات المتبعة لتسريع التخليص الجمركي للشحنات الطبية أثناء الأزمات؟");
    }, 3000);
  };

  const [isAutoAttendeesActive, setIsAutoAttendeesActive] = useState(false);

  useEffect(() => {
    if (!isAutoAttendeesActive) return;
    
    const attendees = ['أحمد المنصوري (قطاع التفتيش)', 'مريم البلوشي (إدارة المخاطر)', 'خالد الشامسي (تقنية المعلومات)', 'سعيد الفلاسي (العمليات الجمركية)', 'فاطمة المهيري (إسعاد العملاء)'];
    const questions = [
      'كيف نضمن استمرارية العمل في حال انقطاع النظام المركزي؟',
      'هل هناك خطة بديلة لتوجيه الشاحنات في حال تكدس البوابات؟',
      'ما هو الوقت المتوقع لعودة العمليات إلى طبيعتها؟',
      'هل نحتاج لزيادة عدد المفتشين في الوردية القادمة؟',
      'ما هي آلية التواصل مع العملاء لإبلاغهم بالتأخيرات المحتملة؟'
    ];

    const interval = setInterval(async () => {
      if (isAiTyping) return; // Don't interrupt if AI is already typing
      
      const randomAttendee = attendees[Math.floor(Math.random() * attendees.length)];
      const randomQuestion = questions[Math.floor(Math.random() * questions.length)];
      
      const newMsg = { id: Date.now(), sender: randomAttendee, text: randomQuestion, time: new Date().toLocaleTimeString('ar-AE', { hour: '2-digit', minute: '2-digit' }), type: 'text' };
      setMessages(prev => [...prev, newMsg]);
      setIsAiTyping(true);

      try {
        const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
        const response = await ai.models.generateContent({
          model: 'gemini-3-flash-preview',
          contents: `أنت المستشار الذكي لجمارك دبي. أجب باختصار واحترافية على سؤال الحضور التالي من ${randomAttendee}: ${randomQuestion}`,
        });
        
        if (response.text) {
          setMessages(prev => [...prev, { id: Date.now() + 1, sender: 'الاستراتيجي (AI)', text: response.text || '', time: new Date().toLocaleTimeString('ar-AE', { hour: '2-digit', minute: '2-digit' }), type: 'ai' }]);
        }
      } catch (error) {
        console.error("AI Error:", error);
      } finally {
        setIsAiTyping(false);
      }
    }, 15000); // Every 15 seconds

    return () => clearInterval(interval);
  }, [isAutoAttendeesActive, isAiTyping]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="grid grid-cols-1 lg:grid-cols-12 gap-6"
    >
      {/* Video Conference Area */}
      <div className="lg:col-span-8 glass-card p-6 flex flex-col min-h-[600px]">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
          <div>
            <h2 className="text-xl font-black flex items-center gap-3 text-white font-display uppercase tracking-tight">
              <Video className="text-red-500 w-6 h-6" /> اجتماع القيادة الاستراتيجي
            </h2>
            <p className="micro-label mt-1">Live Encrypted Stream - SCCMS Secure</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setIsVoiceAssistantActive(!isVoiceAssistantActive)}
              className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 border shadow-lg ${
                isVoiceAssistantActive 
                  ? 'bg-dubai-gold text-dubai-navy border-dubai-gold' 
                  : 'bg-dubai-navy/80 text-dubai-gold border-dubai-gold/30 hover:bg-dubai-gold/20'
              }`}
            >
              <Mic size={14} className={isVoiceAssistantActive ? 'animate-pulse' : ''} />
              {isVoiceAssistantActive ? 'إيقاف المستشار الصوتي' : 'تفعيل المستشار الصوتي التنفيذي'}
            </button>
            <button
              onClick={toggleWarRoomMode}
              className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 border shadow-lg ${
                isWarRoomMode 
                  ? 'bg-red-600 text-white border-red-500 animate-pulse' 
                  : 'bg-dubai-navy/80 text-dubai-gold border-dubai-gold/30 hover:bg-dubai-gold/20'
              }`}
            >
              <ShieldAlert size={14} className={isWarRoomMode ? 'animate-spin' : ''} />
              {isWarRoomMode ? 'إيقاف وضع غرفة العمليات' : 'تفعيل وضع غرفة العمليات (War Room)'}
            </button>
            <div className="bg-red-600 text-white px-3 py-1 rounded-full text-[9px] font-black animate-pulse uppercase tracking-widest flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-white rounded-full" /> مباشر
            </div>
            <div className="bg-white/10 text-white px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border border-white/10">
              9 مشاركين + الاستراتيجي (AI)
            </div>
          </div>
        </div>
        
        <div className={`rounded-[32px] flex-1 flex items-center justify-center relative overflow-hidden border shadow-inner group mb-6 transition-all duration-700 ${
          isWarRoomMode ? 'bg-red-950/40 border-red-500/50 shadow-[inset_0_0_100px_rgba(220,38,38,0.2)]' : 'bg-dubai-navy border-white/10'
        }`}>
          {isWarRoomMode ? (
            <div className="absolute inset-0 z-0 overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.15)_0%,transparent_70%)]" />
              <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
              <motion.div 
                animate={{ opacity: [0.1, 0.3, 0.1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 border-[20px] border-red-600/10 pointer-events-none"
              />
            </div>
          ) : (
            <>
              <img 
                src="https://picsum.photos/seed/meeting/1200/800?blur=2" 
                className="absolute inset-0 w-full h-full object-cover opacity-30 transition-opacity group-hover:opacity-40"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 ai-grid opacity-10" />
            </>
          )}
          
          <div className="text-center z-10 w-full px-8">
            {isWarRoomMode ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
                {/* Critical Indicators */}
                <div className="space-y-4">
                  <h4 className="text-[10px] font-black text-red-500 uppercase tracking-[0.2em] mb-4 text-right">المؤشرات الحرجة (Critical KPIs)</h4>
                  {[
                    { label: 'نسبة تأخير الشحنات', value: '24%', color: 'text-red-500', icon: <TrendingUp size={14} /> },
                    { label: 'مستوى المخاطر الأمنية', value: 'عالي جداً', color: 'text-red-600', icon: <ShieldAlert size={14} /> },
                    { label: 'الشحنات العالقة', value: '1,452', color: 'text-red-400', icon: <Package size={14} /> },
                  ].map((kpi, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ x: 50, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: idx * 0.1 }}
                      className="bg-red-950/60 border border-red-500/30 p-4 rounded-2xl backdrop-blur-xl flex items-center justify-between"
                    >
                      <div className="text-right">
                        <p className="text-[9px] font-black text-red-500/70 uppercase mb-1">{kpi.label}</p>
                        <p className={`text-xl font-black ${kpi.color}`}>{kpi.value}</p>
                      </div>
                      <div className={`p-2 rounded-lg bg-red-500/10 ${kpi.color}`}>
                        {kpi.icon}
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Center Focus */}
                <div className="relative">
                  <motion.div 
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="w-48 h-48 bg-gradient-to-br from-red-600 to-red-900 rounded-full mx-auto flex items-center justify-center border-8 border-red-500/20 shadow-[0_0_50px_rgba(220,38,38,0.4)] relative"
                  >
                    <AlertTriangle className="w-24 h-24 text-white animate-pulse" />
                    <div className="absolute -top-4 -right-4 bg-red-600 text-white px-4 py-1.5 rounded-full text-[10px] font-black shadow-xl border-2 border-red-400">
                      حالة طوارئ
                    </div>
                  </motion.div>
                  <h3 className="text-3xl font-black text-white font-display mt-8 tracking-tighter">غرفة العمليات المركزية</h3>
                  <p className="text-red-500 font-bold micro-label mt-2 animate-pulse">⚡ تفعيل بروتوكول الأزمات المستوى 3</p>
                </div>

                {/* Required Decisions */}
                <div className="space-y-4">
                  <h4 className="text-[10px] font-black text-red-500 uppercase tracking-[0.2em] mb-4 text-right">القرارات المطلوبة فوراً (Urgent Decisions)</h4>
                  {[
                    { id: 1, text: 'تفعيل المسار البديل B لميناء جبل علي', status: 'pending' },
                    { id: 2, text: 'استدعاء فريق الدعم الاحتياطي (فريق ألف)', status: 'pending' },
                    { id: 3, text: 'تحويل الشحنات الطبية للمسار الأخضر السريع', status: 'pending' },
                  ].map((decision, idx) => (
                    <motion.button 
                      key={idx}
                      initial={{ x: -50, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: idx * 0.1 }}
                      className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl backdrop-blur-xl text-right group hover:bg-red-600 transition-all hover:border-red-400"
                    >
                      <div className="flex items-center justify-between">
                        <Zap size={14} className="text-red-500 group-hover:text-white" />
                        <p className="text-[11px] font-black text-white group-hover:text-white">{decision.text}</p>
                      </div>
                      <div className="mt-2 flex justify-end">
                        <span className="text-[8px] font-black uppercase tracking-widest text-red-500 group-hover:text-red-200">اضغط للموافقة الفورية</span>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>
            ) : (
              <>
                <div className="w-32 h-32 bg-gradient-to-br from-dubai-purple to-dubai-gold rounded-full mx-auto mb-6 flex items-center justify-center border-4 border-white/10 shadow-2xl relative">
                  <UserCircle className="w-20 h-20 text-white" />
                  <div className="absolute bottom-1 right-1 w-8 h-8 bg-green-500 border-4 border-dubai-navy rounded-full" />
                </div>
                <h3 className="text-2xl font-black text-white font-display">{user?.role === UserRole.DIRECTOR_GENERAL ? 'سعادة المدير العام' : user?.name}</h3>
                <p className="text-dubai-gold font-bold micro-label mt-2">⚡ يتحدث الآن</p>
              </>
            )}
          </div>
          
          <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-4 z-20">
            <button className={`p-4 rounded-2xl transition-all hover:scale-110 shadow-lg ${isWarRoomMode ? 'bg-red-600 text-white' : 'bg-red-600 text-white'}`}><MicOff className="w-5 h-5" /></button>
            <button className="bg-white/10 hover:bg-white/20 text-white p-4 rounded-2xl transition-all hover:scale-110 border border-white/10 backdrop-blur-md"><Video className="w-5 h-5" /></button>
            <button className="bg-white/10 hover:bg-white/20 text-white p-4 rounded-2xl transition-all hover:scale-110 border border-white/10 backdrop-blur-md"><Smartphone className="w-5 h-5" /></button>
            <button className="bg-dubai-gold text-dubai-navy p-4 rounded-2xl transition-all hover:scale-110 shadow-lg"><LogOut className="w-5 h-5 rotate-180" /></button>
          </div>
        </div>

        {/* Chat / Discussion Area */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col h-64">
          <div className="flex justify-between items-center mb-4">
            <h3 className="micro-label text-white flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-dubai-gold" /> المناقشة عبر الهاتف والميكروفون والدردشة
            </h3>
            <button
              onClick={() => setIsAutoAttendeesActive(!isAutoAttendeesActive)}
              className={`px-3 py-1 rounded-full text-[9px] font-bold transition-all flex items-center gap-2 ${
                isAutoAttendeesActive 
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                  : 'bg-white/5 text-gray-400 border border-white/10 hover:bg-white/10'
              }`}
            >
              <div className={`w-1.5 h-1.5 rounded-full ${isAutoAttendeesActive ? 'bg-emerald-400 animate-pulse' : 'bg-gray-500'}`} />
              {isAutoAttendeesActive ? 'إيقاف محاكاة الحضور' : 'تفعيل محاكاة الحضور'}
            </button>
          </div>
          <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
            {messages.map(msg => (
              <div key={msg.id} className={`flex flex-col ${msg.type === 'ai' ? 'items-start' : 'items-end'}`}>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] text-gray-400">{msg.sender}</span>
                  <span className="text-[8px] text-gray-500">{msg.time}</span>
                </div>
                <div className={`p-3 rounded-xl max-w-[80%] ${msg.type === 'ai' ? 'bg-dubai-purple/20 border border-dubai-purple/30 text-white' : 'bg-dubai-gold/20 border border-dubai-gold/30 text-white'}`}>
                  <p className="text-sm">{msg.text}</p>
                  {msg.type === 'ai' && (
                    <button 
                      onClick={() => handleReadResponse(msg.text)}
                      className="mt-2 text-[10px] flex items-center gap-1 text-dubai-gold hover:text-white transition-colors"
                    >
                      {isReading ? <VolumeX className="w-3 h-3 animate-pulse" /> : <Volume2 className="w-3 h-3" />}
                      قراءة الرد
                    </button>
                  )}
                </div>
              </div>
            ))}
            {isAiTyping && (
              <div className="flex flex-col items-start">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] text-gray-400">الاستراتيجي (AI)</span>
                </div>
                <div className="p-3 rounded-xl bg-dubai-purple/20 border border-dubai-purple/30 text-white flex gap-1">
                  <div className="w-2 h-2 bg-dubai-gold rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-dubai-gold rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                  <div className="w-2 h-2 bg-dubai-gold rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                </div>
              </div>
            )}
          </div>
          <form onSubmit={handleSendMessage} className="mt-4 flex gap-2">
            <button 
              type="button" 
              onClick={handleVoiceInput}
              className={`p-3 rounded-xl border transition-colors ${isRecording ? 'bg-red-500/20 border-red-500/50 text-red-400 animate-pulse' : 'bg-white/5 border-white/10 text-gray-400 hover:text-white hover:bg-white/10'}`}
            >
              <Mic className="w-5 h-5" />
            </button>
            <input 
              type="text" 
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="اطرح سؤالاً على المستشار الذكي..." 
              className="flex-1 bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-dubai-gold/50"
              disabled={isAiTyping || isRecording}
            />
            <button type="submit" disabled={isAiTyping || isRecording || !chatInput.trim()} className="p-3 rounded-xl bg-dubai-gold text-dubai-navy hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>

      {/* Sidebar: AI Analysis & Recommendations */}
      <div className="lg:col-span-4 space-y-4 flex flex-col">
        <div className="glass-card p-6 border-dubai-purple/20 bg-dubai-purple/5 flex-1 flex flex-col">
          <h3 className="micro-label text-dubai-purple mb-6 flex items-center gap-2">
            <Bot className="w-4 h-4" /> المستشار الذكي (AI)
          </h3>
          
          <div className="flex gap-2 mb-4 overflow-x-auto pb-2 custom-scrollbar">
            {[
              { id: 'notes', label: 'ملاحظات' },
              { id: 'challenges', label: 'التحديات' },
              { id: 'recommendations', label: 'التوصيات' },
              { id: 'actions', label: 'إجراءات' },
              { id: 'questions', label: 'أسئلة الحضور' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-black whitespace-nowrap transition-all ${
                  activeTab === tab.id 
                    ? 'bg-dubai-purple text-white shadow-[0_0_10px_rgba(139,92,246,0.3)]' 
                    : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
            <AnimatePresence mode="wait">
              {activeTab === 'notes' && (
                <motion.div key="notes" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} className="space-y-3">
                  <div className="p-3 bg-black/40 rounded-xl border border-white/5">
                    <h4 className="text-[11px] font-bold text-dubai-gold mb-1">ملاحظات المستشار الذكي من الاجتماع</h4>
                    <p className="text-[10px] text-gray-300 leading-relaxed">
                      تم رصد توافق بنسبة 85% على مقترح تحويل المسار. التركيز الحالي على تقليل زمن الانتظار في ميناء جبل علي.
                    </p>
                  </div>
                  <div className="p-3 bg-black/40 rounded-xl border border-white/5">
                    <h4 className="text-[11px] font-bold text-dubai-gold mb-1">تحليل المشاعر</h4>
                    <p className="text-[10px] text-gray-300 leading-relaxed">
                      إيجابية عالية تجاه الحلول التقنية المقترحة، مع بعض التحفظات حول التكلفة التشغيلية.
                    </p>
                  </div>
                </motion.div>
              )}

              {activeTab === 'challenges' && (
                <motion.div key="challenges" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} className="space-y-3">
                  {[
                    'ازدحام متوقع في البوابات الشمالية بنسبة 40%.',
                    'نقص في الكوادر التفتيشية خلال الوردية المسائية.',
                    'تأخير في تخليص الشحنات المبردة بسبب عطل فني جزئي.',
                    'تأثيرات مناخية: انخفاض الرؤية بسبب الضباب الكثيف في ميناء جبل علي.',
                    'تحديات حالة الطقس: رياح شديدة تؤثر على حركة الرافعات وتفريغ الحاويات.'
                  ].map((challenge, i) => (
                    <div key={i} className="flex gap-3 p-3 bg-red-500/10 border border-red-500/20 rounded-xl">
                      <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
                      <p className="text-[10px] text-gray-200">{challenge}</p>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === 'recommendations' && (
                <motion.div key="recommendations" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} className="space-y-3">
                  <h4 className="text-[11px] font-bold text-dubai-gold mb-2">توصيات الاجتماع</h4>
                  {[
                    'تفعيل المسار الأخضر للشحنات المبردة فوراً.',
                    'إعادة توجيه 15% من الشاحنات إلى البوابات الجنوبية.',
                    'استدعاء فريق الدعم الفني لإصلاح أعطال أجهزة الفحص.',
                    'إيقاف عمليات الرافعات العلوية مؤقتاً لحين تحسن حالة الطقس.',
                    'تفعيل بروتوكول الطوارئ المناخية وتوجيه السفن لمناطق الانتظار الآمنة.'
                  ].map((rec, i) => (
                    <div key={i} className="flex gap-3 p-3 bg-dubai-gold/10 border border-dubai-gold/20 rounded-xl">
                      <Zap className="w-4 h-4 text-dubai-gold shrink-0" />
                      <p className="text-[10px] text-gray-200">{rec}</p>
                    </div>
                  ))}
                  <button className="w-full py-2 bg-dubai-gold text-dubai-navy rounded-xl text-[10px] font-black hover:bg-white transition-colors mt-2">
                    اعتماد التوصيات
                  </button>
                </motion.div>
              )}

              {activeTab === 'actions' && (
                <motion.div key="actions" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} className="space-y-3">
                  <div className="space-y-2">
                    <h4 className="text-[11px] font-bold text-blue-400">الاجراءات التصحيحية والوقائية</h4>
                    <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-xl flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[9px] text-blue-300 font-bold block mb-1">تصحيحي (فوري)</span>
                        <p className="text-[10px] text-gray-200">تخصيص 3 مسارات إضافية للتفتيش السريع.</p>
                      </div>
                    </div>
                    <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-xl flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[9px] text-blue-300 font-bold block mb-1">وقائي (حالة الطقس)</span>
                        <p className="text-[10px] text-gray-200">تأمين الحاويات المعرضة للرياح وتخفيض سرعة الشاحنات داخل الحرم الجمركي.</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2 mt-4">
                    <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-start gap-2">
                      <Shield className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[9px] text-emerald-300 font-bold block mb-1">وقائي (مستقبلي)</span>
                        <p className="text-[10px] text-gray-200">تحديث خوارزميات التنبؤ بالازدحام لتشمل بيانات الطقس المحدثة.</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
              {activeTab === 'questions' && (
                <motion.div key="questions" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} className="space-y-4">
                  <h4 className="text-[11px] font-bold text-dubai-gold mb-2">أسئلة الحضور وإجابات المستشار الذكي</h4>
                  {messages.reduce((acc, msg, i, arr) => {
                    if (msg.type === 'text' && msg.sender !== 'سعادة المدير العام') {
                      const answer = arr[i + 1]?.type === 'ai' ? arr[i + 1].text : null;
                      if (answer) {
                        acc.push({ asker: msg.sender, question: msg.text, answer });
                      }
                    }
                    return acc;
                  }, [] as { asker: string, question: string, answer: string }[]).reverse().map((q, i) => (
                    <div key={i} className="p-3 bg-white/5 border border-white/10 rounded-xl space-y-2">
                      <div className="flex items-start gap-2">
                        <UserCircle className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                        <div>
                          <span className="text-[9px] text-gray-400 block">{q.asker}</span>
                          <p className="text-[10px] text-white font-bold">{q.question}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2 pt-2 border-t border-white/5">
                        <Bot className="w-4 h-4 text-dubai-purple shrink-0 mt-0.5" />
                        <div>
                          <span className="text-[9px] text-dubai-purple block">الاستراتيجي (AI)</span>
                          <p className="text-[10px] text-gray-300">{q.answer}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="glass-card p-6">
          <h3 className="micro-label text-gray-400 mb-4 flex items-center gap-2">
            <Users className="w-4 h-4" /> الحضور (9)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              { id: 1, name: 'سعادة المدير العام', role: 'رئيس الاجتماع', initial: 'م', active: true },
              { id: 2, name: 'أحمد المنصوري', role: 'المدير التنفيذي لقطاع التفتيش', initial: 'أ', active: false },
              { id: 3, name: 'فاطمة المهيري', role: 'المدير التنفيذي لقطاع الاستراتيجية', initial: 'ف', active: false },
              { id: 4, name: 'سعيد المري', role: 'مدير إدارة العمليات الجمركية', initial: 'س', active: false },
              { id: 5, name: 'خالد الشامسي', role: 'المدير التنفيذي لقطاع تقنية المعلومات', initial: 'خ', active: false },
              { id: 6, name: 'مريم البلوشي', role: 'مدير إدارة المخاطر', initial: 'م', active: false },
              { id: 7, name: 'عبدالله النعيمي', role: 'مدير إدارة الشؤون المالية', initial: 'ع', active: false },
              { id: 8, name: 'نورة الفلاسي', role: 'مدير إدارة الموارد البشرية', initial: 'ن', active: false },
              { id: 9, name: 'طارق بن فهد', role: 'مدير إدارة الاتصال المؤسسي', initial: 'ط', active: false },
            ].map(attendee => (
              <div key={attendee.id} className="flex items-center gap-3 p-2 rounded-xl bg-white/5 border border-white/10 hover:border-dubai-gold/30 transition-colors cursor-pointer group">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center relative border border-white/10 group-hover:border-dubai-gold/50 transition-colors shrink-0">
                  <span className="text-white text-xs font-bold">{attendee.initial}</span>
                  <div className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 border-2 border-dubai-navy rounded-full ${attendee.active ? 'bg-green-500' : 'bg-gray-500'}`} />
                </div>
                <div className="overflow-hidden">
                  <h4 className="text-[10px] font-bold text-white group-hover:text-dubai-gold transition-colors truncate">{attendee.name}</h4>
                  <p className="text-[8px] text-gray-400 truncate">{attendee.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Past Meetings History */}
      <div className="lg:col-span-12 mt-6 space-y-4">
        <h3 className="text-lg font-black text-white font-display uppercase tracking-tight flex items-center gap-2">
          <History className="text-dubai-gold w-5 h-5" /> سجل الاجتماعات السابقة
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              id: 1,
              title: "اجتماع تقييم أزمة سلاسل الإمداد",
              date: "18 مارس 2026",
              decisions: ["تحويل 20% من الشحنات إلى الموانئ البديلة.", "تفعيل خطة الطوارئ (ب)."],
              actions: ["التواصل مع وكلاء الشحن (إدارة العمليات).", "تحديث نظام التتبع (تقنية المعلومات)."]
            },
            {
              id: 2,
              title: "اجتماع مراجعة الأداء الأسبوعي",
              date: "15 مارس 2026",
              decisions: ["اعتماد الميزانية الإضافية للربع الثاني.", "ترقية نظام التفتيش الجمركي."],
              actions: ["طرح المناقصة (إدارة المشتريات).", "تدريب الموظفين على النظام الجديد (الموارد البشرية)."]
            },
            {
              id: 3,
              title: "اجتماع طارئ: تأثيرات الحالة الجوية",
              date: "12 مارس 2026",
              decisions: ["إيقاف عمليات التفريغ مؤقتاً.", "توجيه السفن لمناطق الانتظار."],
              actions: ["إصدار تعميم للمتعاملين (إدارة الاتصال).", "تأمين الرافعات والمعدات (إدارة الهندسة)."]
            },
            {
              id: 4,
              title: "اجتماع التخطيط الاستراتيجي للربع الثالث",
              date: "05 مارس 2026",
              decisions: ["إطلاق مبادرة الممر الجمركي الذكي.", "توسيع الشراكات مع موانئ شرق آسيا."],
              actions: ["إعداد دراسة الجدوى (فريق الاستراتيجية).", "تحديد الميزانية المبدئية (الإدارة المالية)."]
            }
          ].map(meeting => (
            <MeetingHistoryCard key={meeting.id} meeting={meeting} />
          ))}
        </div>
      </div>
    </motion.div>
  );
};
