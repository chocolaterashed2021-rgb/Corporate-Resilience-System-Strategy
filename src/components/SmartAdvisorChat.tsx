import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Send, X, Bot, User, Loader2, Sparkles, AlertCircle, ShieldCheck, Zap, Globe, Activity, FileText, Volume2, VolumeX, ShieldAlert } from 'lucide-react';
import { GoogleGenAI, Modality } from "@google/genai";
import ReactMarkdown from 'react-markdown';
import { ResilienceMetrics } from '../types';

export const SmartAdvisorChat = ({ 
  isOpen,
  onClose,
  isResponsePlanActive,
  metrics,
  activeScenario,
  isWarRoomMode,
  toggleWarRoomMode
}: { 
  isOpen: boolean,
  onClose: () => void,
  isResponsePlanActive: boolean,
  metrics: ResilienceMetrics,
  activeScenario: string | null,
  isWarRoomMode: boolean,
  toggleWarRoomMode: () => void
}) => {
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant', content: string, timestamp: Date }[]>([
    { 
      role: 'assistant', 
      content: `مرحباً. أنا مستشارك الذكي لاستراتيجية المرونة المؤسسية - جمارك دبي. كيف يمكنني مساعدتكم اليوم في إدارة استراتيجية المرونة المؤسسية لجمارك دبي؟`, 
      timestamp: new Date() 
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isTtsEnabled, setIsTtsEnabled] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState<string | null>(null); // message index or null
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const sourceNodeRef = useRef<AudioBufferSourceNode | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const stripMarkdown = (text: string) => {
    return text
      .replace(/(\*\*|__)(.*?)\1/g, '$2') // Bold
      .replace(/(\*|_)(.*?)\1/g, '$2')    // Italic
      .replace(/\[([^\]]+)\]\([^\)]+\)/g, '$1') // Links
      .replace(/#{1,6}\s?/g, '')          // Headers
      .replace(/`{1,3}.*?`{1,3}/gs, '')   // Code blocks
      .replace(/>\s?/g, '')               // Blockquotes
      .replace(/-\s?/g, '')               // List items
      .replace(/\n/g, ' ')                // New lines
      .trim();
  };

  const stopSpeaking = () => {
    if (sourceNodeRef.current) {
      try {
        sourceNodeRef.current.stop();
      } catch (e) {
        // Ignore if already stopped
      }
      sourceNodeRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
    setIsSpeaking(null);
  };

  const speakText = async (text: string, messageId: string = 'last') => {
    if (!isTtsEnabled && messageId === 'last') return;
    
    stopSpeaking();
    const cleanText = stripMarkdown(text);
    if (!cleanText) return;

    setIsSpeaking(messageId);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash-preview-tts",
        contents: [{ parts: [{ text: `Say clearly in Arabic: ${cleanText}` }] }],
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Kore' },
            },
          },
        },
      });

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (base64Audio) {
        const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
        audioContextRef.current = audioContext;
        
        const binaryString = atob(base64Audio);
        const len = binaryString.length;
        const bytes = new Int16Array(len / 2);
        for (let i = 0; i < len; i += 2) {
          bytes[i / 2] = (binaryString.charCodeAt(i + 1) << 8) | binaryString.charCodeAt(i);
        }
        
        const audioBuffer = audioContext.createBuffer(1, bytes.length, 24000);
        const channelData = audioBuffer.getChannelData(0);
        for (let i = 0; i < bytes.length; i++) {
          channelData[i] = bytes[i] / 32768.0;
        }
        
        const source = audioContext.createBufferSource();
        source.buffer = audioBuffer;
        source.connect(audioContext.destination);
        sourceNodeRef.current = source;
        
        source.onended = () => {
          setIsSpeaking(null);
          sourceNodeRef.current = null;
        };
        
        source.start();
      } else {
        setIsSpeaking(null);
      }
    } catch (error) {
      console.error("TTS Error:", error);
      setIsSpeaking(null);
    }
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage, timestamp: new Date() }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const model = "gemini-3-flash-preview";
      
      const systemInstruction = `
        أنت مستشار استراتيجية المرونة المؤسسية - جمارك دبي (Institutional Resilience Strategy Smart Advisor & Forecaster)، المستشار الذكي المتطور لجمارك دبي.
        مهمتك هي تقديم تحليلات استراتيجية، توصيات فورية، وتنبؤات دقيقة لدعم اتخاذ القرار في حالات الأزمات والعمليات اليومية.
        
        سياق النظام الحالي:
        - وضع غرفة العمليات (War Room): ${isWarRoomMode ? 'نشط' : 'غير نشط'}
        - خطة الاستجابة: ${isResponsePlanActive ? 'نشطة' : 'غير نشطة'}
        - السيناريو النشط حالياً: ${activeScenario || 'لا يوجد سيناريو نشط (وضع المراقبة الاعتيادي)'}
        - مؤشرات المرونة:
          * المرونة التشغيلية: ${metrics.operational}%
          * المرونة المالية: ${metrics.financial}%
          * المرونة التقنية: ${metrics.technical}%
          * المرونة البشرية: ${metrics.human}%
        
        إرشادات الاستجابة:
        1. كن مهنياً، حازماً، ولبقاً.
        2. قدم معلومات مبنية على البيانات والتحليلات الجمركية.
        3. في حالات الأزمات، ركز على "استمرارية الأعمال"، "أمن المنافذ"، و"تسهيل التجارة".
        4. استخدم لغة عربية فصحى حديثة تتناسب مع بيئة العمل الحكومية في دبي.
        5. إذا سُئلت عن بيانات محددة، قدم تقديرات واقعية بناءً على السياق الجمركي.
        6. اجعل إجاباتك منظمة باستخدام نقاط أو عناوين فرعية عند الحاجة.
      `;

      let assistantContent = "";
      let success = false;
      let retries = 0;
      
      while (!success && retries < 3) {
        try {
          const response = await ai.models.generateContent({
            model,
            contents: [
              ...messages.map(m => ({ role: m.role === 'user' ? 'user' as const : 'model' as const, parts: [{ text: m.content }] })),
              { role: 'user', parts: [{ text: userMessage }] }
            ],
            config: {
              systemInstruction,
              temperature: 0.7,
            }
          });
          assistantContent = response.text || "عذراً، واجهت مشكلة في معالجة طلبكم. يرجى المحاولة مرة أخرى.";
          success = true;
        } catch (err) {
          retries++;
          if (retries >= 3) throw err;
          await new Promise(resolve => setTimeout(resolve, 1000 * retries));
        }
      }

      setMessages(prev => [...prev, { role: 'assistant', content: assistantContent, timestamp: new Date() }]);
      
      if (isTtsEnabled) {
        speakText(assistantContent);
      }
    } catch (error) {
      console.error("AI Chat Error:", error);
      setMessages(prev => [...prev, { role: 'assistant', content: "عذراً، واجهت مشكلة تقنية في الاتصال بمحرك الذكاء الاصطناعي. يرجى التحقق من الاتصال بالشبكة.", timestamp: new Date() }]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.95 }}
      className="fixed bottom-24 left-6 w-[450px] h-[650px] bg-dubai-navy/95 backdrop-blur-2xl border border-dubai-gold/30 rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.6)] flex flex-col z-[200] overflow-hidden"
    >
      {/* Header */}
      <div className="p-6 border-b border-white/10 bg-dubai-gold/5 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-dubai-gold/20 flex items-center justify-center border border-dubai-gold/40 relative">
            <Bot size={24} className="text-dubai-gold" />
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-dubai-navy animate-pulse" />
          </div>
          <div>
            <h3 className="text-lg font-black text-white tracking-tight">مستشار المرونة</h3>
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-dubai-gold font-black uppercase tracking-widest">المستشار الذكي</span>
              {isWarRoomMode && (
                <span className="px-1.5 py-0.5 bg-red-500/20 text-red-500 text-[8px] font-black rounded border border-red-500/30 animate-pulse">
                  WAR ROOM ACTIVE
                </span>
              )}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => {
              if (isTtsEnabled) {
                stopSpeaking();
              }
              setIsTtsEnabled(!isTtsEnabled);
            }}
            className={`p-2 rounded-xl transition-colors ${isTtsEnabled ? 'bg-dubai-gold/20 text-dubai-gold' : 'hover:bg-white/5 text-gray-400'}`}
            title={isTtsEnabled ? "تعطيل القراءة الصوتية" : "تفعيل القراءة الصوتية"}
          >
            {isTtsEnabled ? (
              isSpeaking === 'last' ? (
                <div className="flex items-center gap-0.5">
                  <motion.div animate={{ height: [4, 12, 4] }} transition={{ repeat: Infinity, duration: 0.5 }} className="w-0.5 bg-dubai-gold rounded-full" />
                  <motion.div animate={{ height: [8, 4, 8] }} transition={{ repeat: Infinity, duration: 0.5, delay: 0.1 }} className="w-0.5 bg-dubai-gold rounded-full" />
                  <motion.div animate={{ height: [4, 12, 4] }} transition={{ repeat: Infinity, duration: 0.5, delay: 0.2 }} className="w-0.5 bg-dubai-gold rounded-full" />
                </div>
              ) : <Volume2 size={18} />
            ) : <VolumeX size={18} />}
          </button>
          <button 
            onClick={toggleWarRoomMode}
            className={`p-2 rounded-xl transition-colors ${isWarRoomMode ? 'bg-red-500/20 text-red-500' : 'hover:bg-white/5 text-gray-400'}`}
            title={isWarRoomMode ? "تعطيل وضع غرفة العمليات" : "تفعيل وضع غرفة العمليات"}
          >
            <ShieldAlert size={18} />
          </button>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-white/5 rounded-xl transition-colors text-gray-400"
          >
            <X size={20} />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
        <AnimatePresence initial={false}>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={`flex ${msg.role === 'user' ? 'justify-start' : 'justify-end'}`}
            >
              <div className={`max-w-[85%] flex gap-3 ${msg.role === 'user' ? 'flex-row' : 'flex-row-reverse'}`}>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                  msg.role === 'user' ? 'bg-white/10 text-white' : 'bg-dubai-gold/20 text-dubai-gold'
                }`}>
                  {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                </div>
                <div className={`p-4 rounded-2xl text-sm leading-relaxed relative group ${
                  msg.role === 'user' 
                    ? 'bg-white/5 text-gray-200 rounded-tl-none border border-white/10' 
                    : 'bg-dubai-gold/10 text-white rounded-tr-none border border-dubai-gold/20'
                }`}>
                  {msg.role === 'assistant' && (
                    <button 
                      onClick={() => isSpeaking === String(i) ? stopSpeaking() : speakText(msg.content, String(i))}
                      className="absolute -left-10 top-2 p-1.5 bg-dubai-gold/10 text-dubai-gold rounded-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-dubai-gold/20"
                    >
                      {isSpeaking === String(i) ? (
                        <div className="flex items-center gap-0.5">
                          <motion.div animate={{ height: [4, 10, 4] }} transition={{ repeat: Infinity, duration: 0.5 }} className="w-0.5 bg-dubai-gold rounded-full" />
                          <motion.div animate={{ height: [8, 4, 8] }} transition={{ repeat: Infinity, duration: 0.5, delay: 0.1 }} className="w-0.5 bg-dubai-gold rounded-full" />
                          <motion.div animate={{ height: [4, 10, 4] }} transition={{ repeat: Infinity, duration: 0.5, delay: 0.2 }} className="w-0.5 bg-dubai-gold rounded-full" />
                        </div>
                      ) : <Volume2 size={14} />}
                    </button>
                  )}
                  <div className="markdown-body">
                    <ReactMarkdown>{msg.content}</ReactMarkdown>
                  </div>
                  <span className="text-[9px] opacity-40 mt-2 block">
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {isLoading && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-end"
          >
            <div className="bg-dubai-gold/10 p-4 rounded-2xl rounded-tr-none border border-dubai-gold/20 flex items-center gap-3">
              <Loader2 className="animate-spin text-dubai-gold" size={16} />
              <span className="text-xs text-dubai-gold font-black animate-pulse">جاري التحليل...</span>
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-6 border-t border-white/10 bg-white/5">
        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="اسأل مستشار المرونة عن أي تحليل أو توصية..."
            className="w-full bg-dubai-navy/50 border border-white/10 rounded-2xl py-4 pr-12 pl-4 text-white placeholder:text-gray-500 focus:outline-none focus:border-dubai-gold/50 transition-all text-sm"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-dubai-gold text-dubai-navy rounded-xl hover:scale-105 transition-transform disabled:opacity-50 disabled:hover:scale-100"
          >
            <Send size={18} />
          </button>
        </div>
        <div className="flex justify-between items-center mt-4">
          <div className="flex gap-2">
            <span className="px-2 py-1 bg-white/5 rounded text-[9px] text-gray-400 border border-white/10">تحليل الأثر</span>
            <span className="px-2 py-1 bg-white/5 rounded text-[9px] text-gray-400 border border-white/10">توصيات المرونة</span>
            <span className="px-2 py-1 bg-white/5 rounded text-[9px] text-gray-400 border border-white/10">تنبؤات التجارة</span>
          </div>
          <div className="flex items-center gap-1.5 opacity-40">
            <Sparkles size={10} className="text-dubai-gold" />
            <span className="text-[9px] font-black uppercase tracking-tighter">Powered by Resilience Core</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
