import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Users, Lock, Key, Activity, UserCheck, AlertCircle, Trash2, Edit2, X, CheckCircle2 } from 'lucide-react';

export const SectionAdmin = () => {
  const [users, setUsers] = useState([
    { id: 1, name: 'أحمد المنصوري', role: 'مدير إدارة', status: 'Active', lastLogin: 'منذ 5 دقائق' },
    { id: 2, name: 'فاطمة الهاشمي', role: 'مدير مركز', status: 'Active', lastLogin: 'منذ ساعة' },
    { id: 3, name: 'محمد القاسمي', role: 'مدير تقنية المعلومات', status: 'Active', lastLogin: 'منذ يومين' },
    { id: 4, name: 'سارة السويدي', role: 'مدير الموارد البشرية', status: 'Inactive', lastLogin: 'منذ أسبوع' },
  ]);

  const [confirmModal, setConfirmModal] = useState<{
    isOpen: boolean;
    type: 'delete' | 'role' | null;
    userId: number | null;
    userName: string;
  }>({
    isOpen: false,
    type: null,
    userId: null,
    userName: '',
  });

  const handleDeleteClick = (id: number, name: string) => {
    setConfirmModal({
      isOpen: true,
      type: 'delete',
      userId: id,
      userName: name,
    });
  };

  const handleRoleClick = (id: number, name: string) => {
    setConfirmModal({
      isOpen: true,
      type: 'role',
      userId: id,
      userName: name,
    });
  };

  const executeAction = () => {
    if (confirmModal.type === 'delete') {
      setUsers(prev => prev.filter(u => u.id !== confirmModal.userId));
    } else if (confirmModal.type === 'role') {
      setUsers(prev => prev.map(u => 
        u.id === confirmModal.userId 
          ? { ...u, role: u.role === 'مدير إدارة' ? 'مدير عام' : 'مدير إدارة' } 
          : u
      ));
    }
    setConfirmModal({ isOpen: false, type: null, userId: null, userName: '' });
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-black text-white flex items-center gap-3">
          <Shield className="text-dubai-gold" /> المسؤول / المدير (Admin / Manager)
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {[
          { icon: Users, label: 'إجمالي المستخدمين', value: '1,284', color: 'text-dubai-gold' },
          { icon: Lock, label: 'الأذونات النشطة', value: '45', color: 'text-emerald-500' },
          { icon: Activity, label: 'سجل العمليات', value: '12,576', color: 'text-blue-500' },
        ].map((stat, i) => (
          <div key={i} className="glass-card p-6 border-white/5 flex items-center gap-6">
            <div className={`p-4 bg-white/5 rounded-2xl border border-white/5 ${stat.color}`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">{stat.label}</p>
              <p className="text-2xl font-black text-white">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="glass-card p-8 border-white/5">
        <h3 className="text-sm font-black text-white uppercase tracking-widest mb-8 flex items-center gap-2">
          <UserCheck size={16} className="text-dubai-gold" /> إدارة المستخدمين (User Management)
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="border-b border-white/10">
                <th className="pb-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">المستخدم</th>
                <th className="pb-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">الدور الوظيفي</th>
                <th className="pb-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">الحالة</th>
                <th className="pb-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">آخر ظهور</th>
                <th className="pb-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {users.map((user, i) => (
                <tr key={i} className="group hover:bg-white/5 transition-colors">
                  <td className="py-4">
                    <div className="flex items-center gap-3 justify-end">
                      <span className="text-sm font-bold text-white">{user.name}</span>
                      <div className="w-8 h-8 rounded-full bg-dubai-gold/20 flex items-center justify-center text-dubai-gold text-[10px] font-black">
                        {user.name.split(' ')[0][0]}
                      </div>
                    </div>
                  </td>
                  <td className="py-4">
                    <span className="text-xs text-gray-400 font-bold">{user.role}</span>
                  </td>
                  <td className="py-4">
                    <span className={`text-[10px] font-black px-3 py-1 rounded-lg ${
                      user.status === 'Active' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="py-4">
                    <span className="text-[10px] text-gray-500 font-bold">{user.lastLogin}</span>
                  </td>
                  <td className="py-4">
                    <div className="flex items-center gap-2 justify-end">
                      <button 
                        onClick={() => handleRoleClick(user.id, user.name)}
                        className="p-2 rounded-lg bg-white/5 border border-white/5 text-gray-400 hover:text-dubai-gold hover:bg-dubai-gold/10 transition-all"
                        title="تغيير الدور"
                      >
                        <Edit2 size={14} />
                      </button>
                      <button className="p-2 rounded-lg bg-white/5 border border-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-all" title="إعادة تعيين المفتاح">
                        <Key size={14} />
                      </button>
                      <button 
                        onClick={() => handleDeleteClick(user.id, user.name)}
                        className="p-2 rounded-lg bg-white/5 border border-white/5 text-gray-400 hover:text-red-500 hover:bg-red-500/10 transition-all"
                        title="حذف المستخدم"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Confirmation Modal */}
      <AnimatePresence>
        {confirmModal.isOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setConfirmModal({ ...confirmModal, isOpen: false })}
              className="absolute inset-0 bg-dubai-navy/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md bg-dubai-navy border border-white/10 rounded-3xl p-8 shadow-2xl"
            >
              <div className="flex flex-col items-center text-center">
                <div className={`p-4 rounded-full mb-6 ${
                  confirmModal.type === 'delete' ? 'bg-red-500/10 text-red-500' : 'bg-dubai-gold/10 text-dubai-gold'
                }`}>
                  {confirmModal.type === 'delete' ? <AlertCircle size={32} /> : <Shield size={32} />}
                </div>
                
                <h3 className="text-xl font-black text-white mb-2">
                  {confirmModal.type === 'delete' ? 'تأكيد حذف المستخدم' : 'تأكيد تغيير الدور الوظيفي'}
                </h3>
                
                <p className="text-gray-400 font-bold mb-8">
                  {confirmModal.type === 'delete' 
                    ? `هل أنت متأكد من رغبتك في حذف المستخدم "${confirmModal.userName}"؟ لا يمكن التراجع عن هذا الإجراء.`
                    : `هل أنت متأكد من رغبتك في تغيير الدور الوظيفي للمستخدم "${confirmModal.userName}"؟`
                  }
                </p>

                <div className="flex gap-4 w-full">
                  <button
                    onClick={() => setConfirmModal({ ...confirmModal, isOpen: false })}
                    className="flex-1 p-4 rounded-2xl bg-white/5 border border-white/5 text-white font-black uppercase tracking-widest hover:bg-white/10 transition-all"
                  >
                    إلغاء
                  </button>
                  <button
                    onClick={executeAction}
                    className={`flex-1 p-4 rounded-2xl font-black uppercase tracking-widest text-dubai-navy transition-all ${
                      confirmModal.type === 'delete' ? 'bg-red-500 hover:bg-red-600' : 'bg-dubai-gold hover:bg-dubai-gold/80'
                    }`}
                  >
                    تأكيد
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
