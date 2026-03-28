import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  Building2, 
  Video, 
  ShieldAlert,
  Ship,
  Activity,
  AlertTriangle,
  RefreshCcw,
  Cpu,
  Link2,
  Brain,
  Sparkles,
  Bell,
  Search,
  ChevronLeft,
  ChevronRight,
  Telescope,
  Library,
  Lightbulb,
  Map,
  ListTodo,
  Heart,
  History,
  Briefcase,
  BarChart3,
  Settings,
  Shield,
  X,
  Check,
  Trash2,
  Clock,
  AlertCircle,
  Info,
  CheckCircle2
} from 'lucide-react';
import { Toaster, toast } from 'sonner';

// Import components
import { SectionHome } from './components/SectionHome';
import { SectionTrade } from './components/SectionTrade';
import { SectionIntelligence } from './components/SectionIntelligence';
import { SectionRiskDNA } from './components/SectionRiskDNA';
import { SectionIntegration } from './components/SectionIntegration';
import { SectionReputation } from './components/SectionReputation';
import { SectionEmployeeSatisfaction } from './components/SectionEmployeeSatisfaction';
import { SectionFuturePredictions } from './components/SectionFuturePredictions';
import { SectionDecisionLibrary } from './components/SectionDecisionLibrary';
import { SectionDecisionMemory } from './components/SectionDecisionMemory';
import { SectionRecommendations } from './components/SectionRecommendations';
import { SectionCenters } from './components/SectionCenters';
import { SectionCrisisMap } from './components/SectionCrisisMap';
import { SectionAutonomousDecisions } from './components/SectionAutonomousDecisions';
import { SectionEarlyWarning } from './components/SectionEarlyWarning';
import { SectionScenarioSimulator } from './components/SectionScenarioSimulator';
import { SectionMeetings } from './components/SectionMeetings';
import { WarRoomDashboard } from './components/WarRoomDashboard';
import { SectionProfile } from './components/SectionProfile';
import { CustomsNoticesTicker } from './components/CustomsNoticesTicker';
import { CrisisTicker } from './components/CrisisTicker';
import { InsafLogo } from './components/common/InsafLogo';
import { SectionServices } from './components/SectionServices';
import { SectionStatistics } from './components/SectionStatistics';
import { SectionSettings } from './components/SectionSettings';
import { SectionAdmin } from './components/SectionAdmin';
import { SplashScreen } from './components/SplashScreen';
import { SectionLanding } from './components/SectionLanding';

import { UserInfo, UserRole, ResilienceMetrics, MetricDelta, AppNotification } from './types';

// --- Mock Data ---
const mockNotifications: AppNotification[] = [
  {
    id: '1',
    title: 'تنبيه أمني',
    message: 'تم رصد نشاط غير اعتيادي في منفذ حتا الحدودي.',
    type: 'error',
    timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    read: false,
  },
  {
    id: '2',
    title: 'تحديث النظام',
    message: 'تم تحديث خوارزميات التنبؤ بالذكاء الاصطناعي.',
    type: 'info',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    read: false,
  },
  {
    id: '3',
    title: 'إنجاز تشغيلي',
    message: 'تم تحقيق مستهدفات التخليص الجمركي لليوم بنسبة 100%.',
    type: 'success',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    read: true,
  },
];
const mockUser: UserInfo = {
  name: 'سعادة المدير العام',
  role: UserRole.DIRECTOR_GENERAL,
  department: 'الإدارة العامة',
};

const mockMetrics: ResilienceMetrics = {
  overall: 92,
  operational: 88,
  logistics: 85,
  human: 94,
  technical: 90,
  financial: 96,
  reputation: 98,
  customsResilience: 91,
};

const mockDeltas: MetricDelta = {
  overall: 2,
  operational: -1,
  logistics: -3,
  human: 1,
  technical: 0,
  financial: 4,
  reputation: 1,
  customsResilience: 2,
};

// --- App Component ---

const App = () => {
  const [activeSection, setActiveSection] = useState('landing');
  const [isWarRoomMode, setIsWarRoomMode] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [activeScenario, setActiveScenario] = useState<string | null>(null);
  const [showSplash, setShowSplash] = useState(true);
  const [notifications, setNotifications] = useState<AppNotification[]>(mockNotifications);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  const dismissNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
    setIsNotificationOpen(false);
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const addNotification = (notification: Omit<AppNotification, 'id' | 'timestamp' | 'read'>) => {
    const newNotification: AppNotification = {
      ...notification,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString(),
      read: false,
    };
    setNotifications(prev => [newNotification, ...prev]);
    toast(newNotification.title, {
      description: newNotification.message,
    });
  };

  const toggleWarRoomMode = () => {
    setIsWarRoomMode(!isWarRoomMode);
    if (!isWarRoomMode) {
      toast.error('تم تفعيل وضع غرفة العمليات - حالة طوارئ قصوى', {
        icon: <ShieldAlert className="text-white" />,
        className: 'bg-red-600 text-white border-none font-black',
      });
    } else {
      toast.success('تم العودة للوضع التشغيلي الاعتيادي', {
        className: 'bg-dubai-navy text-dubai-gold border-dubai-gold/20 font-bold',
      });
    }
  };

  const renderSection = () => {
    switch (activeSection) {
      case 'landing': return <SectionLanding setActiveSection={setActiveSection} />;
      case 'dashboard': 
        return <SectionHome 
          user={mockUser} 
          metrics={mockMetrics} 
          deltas={mockDeltas} 
          setIsChatOpen={setIsChatOpen}
          activeScenario={activeScenario || ''}
          setActiveScenario={(id) => setActiveScenario(id)}
          onScenarioChange={(id) => setActiveScenario(id)}
          setActiveSection={setActiveSection}
          isWarRoomMode={isWarRoomMode}
        />;
      case 'services': return <SectionServices />;
      case 'statistics': return <SectionStatistics />;
      case 'settings': return <SectionSettings />;
      case 'admin': return <SectionAdmin />;
      case 'trade': 
        return <SectionTrade />;
      case 'intelligence': 
        return <SectionIntelligence 
          activeScenario={activeScenario}
          setActiveScenario={setActiveScenario}
          onScenarioChange={(id) => setActiveScenario(id)}
          user={mockUser}
          addNotification={addNotification}
          dismissNotification={dismissNotification}
          notifications={notifications}
        />;
      case 'risk': 
        return <SectionRiskDNA />;
      case 'integration': 
        return <SectionIntegration />;
      case 'reputation': 
        return <SectionReputation />;
      case 'satisfaction': 
        return <SectionEmployeeSatisfaction />;
      case 'future': 
        return <SectionFuturePredictions />;
      case 'library': 
        return <SectionDecisionLibrary />;
      case 'memory': 
        return <SectionDecisionMemory />;
      case 'recommendations': 
        return <SectionRecommendations />;
      case 'centers': 
        return <SectionCenters />;
      case 'crisis': 
        return <SectionCrisisMap isActive={false} onToggle={() => {}} />;
      case 'autonomous': 
        return <SectionAutonomousDecisions addNotification={addNotification} />;
      case 'early-warning': 
        return <SectionEarlyWarning />;
      case 'scenario': 
        return <SectionScenarioSimulator />;
      case 'meetings': 
        return <SectionMeetings isWarRoomMode={isWarRoomMode} toggleWarRoomMode={toggleWarRoomMode} user={mockUser} />;
      case 'war-room': 
        return <WarRoomDashboard 
          metrics={mockMetrics}
          deltas={mockDeltas}
          activeScenario={activeScenario}
          setActiveScenario={setActiveScenario}
          onScenarioChange={(id) => setActiveScenario(id)}
          user={mockUser}
        />;
      default: 
        return <SectionHome 
          user={mockUser} 
          metrics={mockMetrics} 
          deltas={mockDeltas} 
          setIsChatOpen={setIsChatOpen}
          activeScenario={activeScenario || ''}
          setActiveScenario={(id) => setActiveScenario(id)}
          onScenarioChange={(id) => setActiveScenario(id)}
          setActiveSection={setActiveSection}
          isWarRoomMode={isWarRoomMode}
        />;
    }
  };

  return (
    <div className={`min-h-screen font-sans transition-colors duration-700 ${
      isWarRoomMode ? 'bg-[#0a0202] text-red-50' : 'bg-dubai-navy text-white'
    }`}>
      <AnimatePresence>
        {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
      </AnimatePresence>

      <Toaster position="top-center" richColors />
      
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className={`absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full blur-[120px] opacity-20 transition-colors duration-1000 ${
          isWarRoomMode ? 'bg-red-600' : 'bg-dubai-gold'
        }`} />
        <div className={`absolute bottom-0 right-1/4 w-[600px] h-[600px] rounded-full blur-[150px] opacity-10 transition-colors duration-1000 ${
          isWarRoomMode ? 'bg-red-900' : 'bg-blue-600'
        }`} />
        {isWarRoomMode && (
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 mix-blend-overlay" />
        )}
      </div>

      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 h-full z-50 transition-all duration-500 ease-in-out border-r border-white/5 backdrop-blur-xl ${
        isSidebarOpen ? 'w-64' : 'w-20'
      } ${isWarRoomMode ? 'bg-red-950/20 border-red-500/20' : 'bg-dubai-navy/40'}`}>
        <div className="p-6 flex items-center gap-4 mb-8">
          <InsafLogo className={isSidebarOpen ? "w-12 h-12" : "w-8 h-8"} />
          {isSidebarOpen && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h1 className="text-sm font-black text-white tracking-tighter leading-tight text-right">استراتيجية المرونة المؤسسية - جمارك دبي</h1>
              <p className="text-[8px] text-dubai-gold font-black uppercase tracking-widest mt-1 text-right">Strategic Customs AI</p>
            </motion.div>
          )}
        </div>

        <nav className="px-3 space-y-1 overflow-y-auto max-h-[calc(100vh-200px)] custom-scrollbar">
          {[
            { id: 'landing', icon: Home, label: 'الرئيسية' },
            { id: 'dashboard', icon: Activity, label: 'لوحة التحكم' },
            { id: 'services', icon: Briefcase, label: 'الخدمات' },
            { id: 'statistics', icon: BarChart3, label: 'الإحصائيات' },
            { id: 'settings', icon: Settings, label: 'الإعدادات' },
            { id: 'admin', icon: Shield, label: 'المسؤول / المدير' },
            { id: 'war-room', icon: ShieldAlert, label: 'غرفة العمليات', color: 'text-red-500' },
            { id: 'meetings', icon: Video, label: 'الاجتماعات' },
            { id: 'trade', icon: Ship, label: 'حركة التجارة' },
            { id: 'intelligence', icon: Brain, label: 'الذكاء الجمركي' },
            { id: 'risk', icon: Activity, label: 'Risk DNA' },
            { id: 'early-warning', icon: AlertTriangle, label: 'الإنذار المبكر' },
            { id: 'autonomous', icon: Cpu, label: 'قرارات ذاتية' },
            { id: 'scenario', icon: RefreshCcw, label: 'المحاكاة' },
            { id: 'integration', icon: Link2, label: 'التكامل' },
            { id: 'reputation', icon: Sparkles, label: 'السمعة المؤسسية' },
            { id: 'satisfaction', icon: Heart, label: 'السعادة الوظيفية' },
            { id: 'future', icon: Telescope, label: 'استشراف المستقبل' },
            { id: 'library', icon: Library, label: 'مكتبة القرارات' },
            { id: 'memory', icon: History, label: 'ذاكرة المؤسسة' },
            { id: 'recommendations', icon: Lightbulb, label: 'التوصيات' },
            { id: 'centers', icon: Building2, label: 'المراكز الجمركية' },
            { id: 'crisis', icon: Map, label: 'خارطة الأزمات' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`w-full flex items-center gap-4 p-3 rounded-2xl transition-all group relative ${
                activeSection === item.id 
                  ? (isWarRoomMode ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' : 'bg-dubai-gold text-dubai-navy shadow-lg shadow-dubai-gold/20') 
                  : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <item.icon size={20} className={item.color || ''} />
              {isSidebarOpen && <span className="text-xs font-bold">{item.label}</span>}
              {!isSidebarOpen && (
                <div className="absolute left-full ml-4 px-3 py-2 bg-dubai-navy border border-white/10 rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50 text-[10px] font-bold">
                  {item.label}
                </div>
              )}
            </button>
          ))}
        </nav>

        <div className="absolute bottom-8 left-0 w-full px-6">
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="w-full p-3 rounded-2xl bg-white/5 border border-white/5 text-gray-400 hover:text-white transition-colors flex justify-center"
          >
            {isSidebarOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className={`transition-all duration-500 pt-24 px-8 pb-12 ${isSidebarOpen ? 'ml-64' : 'ml-20'}`}>
        {/* Header */}
        <header className={`fixed top-0 right-0 z-40 h-20 flex items-center justify-between px-8 backdrop-blur-md border-b border-white/5 transition-all duration-500 ${
          isSidebarOpen ? 'left-64' : 'left-20'
        } ${isWarRoomMode ? 'bg-red-950/40' : 'bg-dubai-navy/40'}`}>
          <div className="flex items-center gap-6">
            <div className="flex flex-col">
              <h2 className="text-sm font-black text-white uppercase tracking-widest">
                {isWarRoomMode ? 'مركز إدارة الأزمات والعمليات' : <span className="text-xs">استراتيجية المرونة المؤسسية - جمارك دبي</span>}
              </h2>
              <div className="flex items-center gap-2 mt-1">
                <div className={`w-1.5 h-1.5 rounded-full animate-pulse ${isWarRoomMode ? 'bg-red-500' : 'bg-green-500'}`} />
                <span className="text-[9px] font-bold text-gray-400 uppercase tracking-tighter">
                  System Status: {isWarRoomMode ? 'CRITICAL / WAR ROOM ACTIVE' : 'OPTIMAL / OPERATIONAL'}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-white/5 rounded-2xl border border-white/5">
              <Search size={14} className="text-gray-500" />
              <input 
                type="text" 
                placeholder="البحث في البيانات الاستراتيجية..." 
                className="bg-transparent border-none outline-none text-[10px] text-white w-48 font-bold"
              />
            </div>
            
            <div className="relative">
              <button 
                onClick={() => setIsNotificationOpen(!isNotificationOpen)}
                className={`p-3 rounded-2xl border transition-all relative ${
                  isNotificationOpen ? 'bg-dubai-gold/20 border-dubai-gold/50 text-dubai-gold' : 'bg-white/5 border-white/5 text-gray-400 hover:text-white'
                }`}
              >
                <Bell size={18} />
                {unreadCount > 0 && (
                  <span className="absolute top-2 right-2 w-4 h-4 bg-red-500 rounded-full border-2 border-dubai-navy text-[8px] font-black flex items-center justify-center text-white">
                    {unreadCount}
                  </span>
                )}
              </button>

              <AnimatePresence>
                {isNotificationOpen && (
                  <>
                    <div 
                      className="fixed inset-0 z-40" 
                      onClick={() => setIsNotificationOpen(false)} 
                    />
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute top-full right-0 mt-4 w-96 glass-card border-white/10 shadow-2xl z-50 overflow-hidden"
                    >
                      <div className="p-4 border-b border-white/5 flex items-center justify-between bg-white/5">
                        <div>
                          <h3 className="text-xs font-black text-white uppercase tracking-widest">التنبيهات والإشعارات</h3>
                          <p className="text-[8px] text-gray-500 uppercase font-bold mt-0.5">System Notifications & Alerts</p>
                        </div>
                        <div className="flex items-center gap-2">
                          {notifications.length > 0 && (
                            <button 
                              onClick={markAllAsRead}
                              className="p-1.5 hover:bg-white/10 rounded-lg text-dubai-gold transition-colors"
                              title="تحديد الكل كمقروء"
                            >
                              <Check size={14} />
                            </button>
                          )}
                          <button 
                            onClick={clearAllNotifications}
                            className="p-1.5 hover:bg-white/10 rounded-lg text-red-400 transition-colors"
                            title="مسح الكل"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>

                      <div className="max-h-[400px] overflow-y-auto custom-scrollbar">
                        {notifications.length > 0 ? (
                          <div className="divide-y divide-white/5">
                            {notifications.map((notification) => (
                              <div 
                                key={notification.id}
                                className={`p-4 hover:bg-white/5 transition-colors relative group ${!notification.read ? 'bg-dubai-gold/5' : ''}`}
                                onClick={() => markAsRead(notification.id)}
                              >
                                <div className="flex gap-4">
                                  <div className={`mt-1 p-2 rounded-xl shrink-0 ${
                                    notification.type === 'error' ? 'bg-red-500/20 text-red-400' :
                                    notification.type === 'warning' ? 'bg-orange-500/20 text-orange-400' :
                                    notification.type === 'success' ? 'bg-green-500/20 text-green-400' :
                                    'bg-blue-500/20 text-blue-400'
                                  }`}>
                                    {notification.type === 'error' ? <AlertCircle size={16} /> :
                                     notification.type === 'warning' ? <AlertTriangle size={16} /> :
                                     notification.type === 'success' ? <CheckCircle2 size={16} /> :
                                     <Info size={16} />}
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between gap-2 mb-1">
                                      <h4 className={`text-[11px] font-black truncate ${!notification.read ? 'text-white' : 'text-gray-400'}`}>
                                        {notification.title}
                                      </h4>
                                      <span className="text-[8px] text-gray-600 font-mono whitespace-nowrap flex items-center gap-1">
                                        <Clock size={8} />
                                        {new Date(notification.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                      </span>
                                    </div>
                                    <p className="text-[10px] text-gray-500 leading-relaxed line-clamp-2">
                                      {notification.message}
                                    </p>
                                  </div>
                                  <button 
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      dismissNotification(notification.id);
                                    }}
                                    className="opacity-0 group-hover:opacity-100 p-1 hover:bg-white/10 rounded transition-all text-gray-500 hover:text-white shrink-0"
                                  >
                                    <X size={12} />
                                  </button>
                                </div>
                                {!notification.read && (
                                  <div className="absolute top-4 left-4 w-1.5 h-1.5 bg-dubai-gold rounded-full" />
                                )}
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="p-12 text-center">
                            <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
                              <Bell size={20} className="text-gray-600" />
                            </div>
                            <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">لا توجد تنبيهات حالياً</p>
                          </div>
                        )}
                      </div>

                      {notifications.length > 0 && (
                        <div className="p-3 bg-white/5 border-t border-white/5 text-center">
                          <button 
                            onClick={() => setIsNotificationOpen(false)}
                            className="text-[9px] font-black text-dubai-gold hover:text-white uppercase tracking-widest transition-colors"
                          >
                            إغلاق القائمة
                          </button>
                        </div>
                      )}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            <button 
              onClick={() => setIsProfileOpen(true)}
              className="flex items-center gap-3 p-1.5 pr-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all"
            >
              <div className="text-right">
                <p className="text-[10px] font-black text-white">سعادة المدير العام</p>
                <p className="text-[8px] text-dubai-gold font-bold uppercase">Executive Command</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-dubai-gold flex items-center justify-center text-dubai-navy font-black">
                DG
              </div>
            </button>
          </div>
        </header>

        {/* Dynamic Section Rendering */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            {renderSection()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Profile Sidebar */}
      <SectionProfile user={mockUser} handleLogout={() => {}} isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} />

      {/* Global Tickers */}
      <div className="fixed bottom-0 left-0 right-0 z-50">
        {isWarRoomMode ? <CrisisTicker /> : <CustomsNoticesTicker />}
      </div>
    </div>
  );
};

export default App;
