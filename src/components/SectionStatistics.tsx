import React from 'react';
import { motion } from 'motion/react';
import { BarChart3, TrendingUp, Users, Ship, Plane, Truck, Activity } from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, PieChart, Pie, Cell, AreaChart, Area 
} from 'recharts';

const data = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
  { name: 'Mar', value: 600 },
  { name: 'Apr', value: 800 },
  { name: 'May', value: 500 },
  { name: 'Jun', value: 900 },
];

const pieData = [
  { name: 'Sea', value: 45 },
  { name: 'Air', value: 35 },
  { name: 'Land', value: 20 },
];

const COLORS = ['#D4AF37', '#1A2B48', '#4A90E2'];

export const SectionStatistics = () => {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-black text-white flex items-center gap-3">
          <BarChart3 className="text-dubai-gold" /> الإحصائيات الاستراتيجية (Strategic Statistics)
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { icon: Ship, label: 'حركة السفن', value: '1,284', delta: '+12%', color: 'text-blue-500' },
          { icon: Plane, label: 'حركة الطائرات', value: '842', delta: '+8%', color: 'text-sky-500' },
          { icon: Truck, label: 'حركة الشاحنات', value: '3,450', delta: '-2%', color: 'text-amber-500' },
          { icon: Activity, label: 'إجمالي الشحنات', value: '5,576', delta: '+5%', color: 'text-emerald-500' },
        ].map((stat, i) => (
          <div key={i} className="glass-card p-6 border-white/5">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 bg-white/5 rounded-2xl border border-white/5 ${stat.color}`}>
                <stat.icon size={20} />
              </div>
              <span className={`text-[10px] font-black ${stat.delta.startsWith('+') ? 'text-emerald-500' : 'text-red-500'}`}>
                {stat.delta}
              </span>
            </div>
            <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">{stat.label}</p>
            <p className="text-2xl font-black text-white">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-8 border-white/5">
          <h3 className="text-sm font-black text-white uppercase tracking-widest mb-8 flex items-center gap-2">
            <TrendingUp size={16} className="text-dubai-gold" /> نمو التجارة (Trade Growth)
          </h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                <XAxis dataKey="name" stroke="#ffffff40" fontSize={10} fontWeight={900} />
                <YAxis stroke="#ffffff40" fontSize={10} fontWeight={900} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1A2B48', border: '1px solid #ffffff10', borderRadius: '12px', fontSize: '10px', fontWeight: '900' }}
                  itemStyle={{ color: '#D4AF37' }}
                />
                <Area type="monotone" dataKey="value" stroke="#D4AF37" fillOpacity={1} fill="url(#colorValue)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-8 border-white/5">
          <h3 className="text-sm font-black text-white uppercase tracking-widest mb-8 flex items-center gap-2">
            <Users size={16} className="text-dubai-gold" /> توزيع الحركة (Movement Distribution)
          </h3>
          <div className="h-80 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1A2B48', border: '1px solid #ffffff10', borderRadius: '12px', fontSize: '10px', fontWeight: '900' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-col gap-4 ml-8">
              {pieData.map((entry, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{entry.name}</span>
                  <span className="text-xs font-black text-white">{entry.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
