import React from 'react';
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  AlertTriangle,
  CheckCircle2,
  Clock,
  ArrowUpRight,
} from 'lucide-react';
import { Debt, Reminder } from '../types';

interface DashboardProps {
  debts: Debt[];
  reminders: Reminder[];
  darkMode: boolean;
}

export const Dashboard: React.FC<DashboardProps> = ({ debts, reminders, darkMode }) => {
  const totalDebts = debts.reduce((sum, d) => sum + d.amount, 0);
  const totalPaid = debts.reduce((sum, d) => sum + d.paidAmount, 0);
  const totalRemaining = totalDebts - totalPaid;
  const overdueCount = debts.filter((d) => d.status === 'overdue').length;
  const paidCount = debts.filter((d) => d.status === 'paid').length;

  const stats = [
    {
      title: 'إجمالي الديون',
      value: `${totalDebts.toLocaleString()} ر.س`,
      icon: <DollarSign size={24} />,
      trend: '+12%',
      trendUp: true,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-500/10',
      textColor: 'text-blue-500',
    },
    {
      title: 'المبالغ المحصلة',
      value: `${totalPaid.toLocaleString()} ر.س`,
      icon: <TrendingUp size={24} />,
      trend: '+8%',
      trendUp: true,
      color: 'from-emerald-500 to-emerald-600',
      bgColor: 'bg-emerald-500/10',
      textColor: 'text-emerald-500',
    },
    {
      title: 'المتبقي',
      value: `${totalRemaining.toLocaleString()} ر.س`,
      icon: <TrendingDown size={24} />,
      trend: '-5%',
      trendUp: false,
      color: 'from-amber-500 to-amber-600',
      bgColor: 'bg-amber-500/10',
      textColor: 'text-amber-500',
    },
    {
      title: 'العملاء النشطون',
      value: debts.length.toString(),
      icon: <Users size={24} />,
      trend: '+3',
      trendUp: true,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-500/10',
      textColor: 'text-purple-500',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
            لوحة التحكم
          </h2>
          <p className={`mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            مرحبًا بك! إليك ملخص حالتك المالية
          </p>
        </div>
        <div className={`px-4 py-2 rounded-xl text-sm font-medium ${darkMode ? 'bg-emerald-500/20 text-emerald-400' : 'bg-emerald-100 text-emerald-700'}`}>
          {new Date().toLocaleDateString('ar-SA', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className={`relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl ${
              darkMode
                ? 'bg-slate-800/80 border border-slate-700/50 hover:border-slate-600/50'
                : 'bg-white border border-slate-200/80 hover:border-slate-300'
            }`}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className={`text-sm font-medium ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  {stat.title}
                </p>
                <p className={`mt-2 text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                  {stat.value}
                </p>
              </div>
              <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                <span className={stat.textColor}>{stat.icon}</span>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2">
              <span
                className={`text-xs font-semibold px-2 py-1 rounded-lg ${
                  stat.trendUp
                    ? darkMode
                      ? 'bg-emerald-500/20 text-emerald-400'
                      : 'bg-emerald-100 text-emerald-600'
                    : darkMode
                    ? 'bg-red-500/20 text-red-400'
                    : 'bg-red-100 text-red-600'
                }`}
              >
                {stat.trend}
              </span>
              <span className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                مقارنة بالشهر الماضي
              </span>
            </div>
            <div className={`absolute -bottom-4 -right-4 w-24 h-24 rounded-full bg-gradient-to-br ${stat.color} opacity-5`} />
          </div>
        ))}
      </div>

      {/* Middle Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Debts */}
        <div
          className={`lg:col-span-2 rounded-2xl p-6 transition-all ${
            darkMode
              ? 'bg-slate-800/80 border border-slate-700/50'
              : 'bg-white border border-slate-200/80'
          }`}
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
              أحدث الديون
            </h3>
            <span className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              آخر التحديثات
            </span>
          </div>
          <div className="space-y-4">
            {debts.slice(0, 4).map((debt) => (
              <div
                key={debt.id}
                className={`flex items-center justify-between p-4 rounded-xl transition-all duration-200 ${
                  darkMode
                    ? 'bg-slate-700/50 hover:bg-slate-700/80'
                    : 'bg-slate-50 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${
                      debt.status === 'paid'
                        ? 'bg-emerald-100 text-emerald-600'
                        : debt.status === 'overdue'
                        ? 'bg-red-100 text-red-600'
                        : 'bg-blue-100 text-blue-600'
                    }`}
                  >
                    {debt.debtorName.charAt(0)}
                  </div>
                  <div>
                    <p className={`font-semibold text-sm ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                      {debt.debtorName}
                    </p>
                    <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                      {debt.description}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-bold text-sm ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                    {debt.amount.toLocaleString()} ر.س
                  </p>
                  <div className="flex items-center gap-1 mt-1">
                    {debt.status === 'paid' ? (
                      <CheckCircle2 size={14} className="text-emerald-500" />
                    ) : debt.status === 'overdue' ? (
                      <AlertTriangle size={14} className="text-red-500" />
                    ) : (
                      <Clock size={14} className="text-amber-500" />
                    )}
                    <span
                      className={`text-xs font-medium ${
                        debt.status === 'paid'
                          ? 'text-emerald-500'
                          : debt.status === 'overdue'
                          ? 'text-red-500'
                          : 'text-amber-500'
                      }`}
                    >
                      {debt.status === 'paid'
                        ? 'مسدد'
                        : debt.status === 'overdue'
                        ? 'متأخر'
                        : debt.status === 'partial'
                        ? 'جزئي'
                        : 'قيد الانتظار'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Reminders */}
        <div
          className={`rounded-2xl p-6 transition-all ${
            darkMode
              ? 'bg-slate-800/80 border border-slate-700/50'
              : 'bg-white border border-slate-200/80'
          }`}
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
              <span className="flex items-center gap-2">
                <AlertTriangle size={20} className="text-amber-500" />
                التذكيرات
              </span>
            </h3>
            <span className={`text-xs px-2 py-1 rounded-lg font-medium ${darkMode ? 'bg-amber-500/20 text-amber-400' : 'bg-amber-100 text-amber-600'}`}>
              {reminders.length} تذكير
            </span>
          </div>
          <div className="space-y-4">
            {reminders.map((reminder) => (
              <div
                key={reminder.id}
                className={`p-4 rounded-xl border-r-4 ${
                  reminder.daysUntilDue < 0
                    ? darkMode
                      ? 'bg-red-500/10 border-red-500'
                      : 'bg-red-50 border-red-400'
                    : darkMode
                    ? 'bg-amber-500/10 border-amber-500'
                    : 'bg-amber-50 border-amber-400'
                }`}
              >
                <p className={`font-semibold text-sm ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                  {reminder.debtorName}
                </p>
                <p className={`text-xs mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  {reminder.message}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <ArrowUpRight size={14} className={reminder.daysUntilDue < 0 ? 'text-red-500' : 'text-amber-500'} />
                  <span
                    className={`text-xs font-medium ${
                      reminder.daysUntilDue < 0 ? 'text-red-500' : 'text-amber-500'
                    }`}
                  >
                    {reminder.daysUntilDue < 0
                      ? `متأخر ${Math.abs(reminder.daysUntilDue)} يوم`
                      : `بعد ${reminder.daysUntilDue} يوم`}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Stats */}
          <div className={`mt-6 p-4 rounded-xl ${darkMode ? 'bg-slate-700/50' : 'bg-slate-50'}`}>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <p className={`text-2xl font-bold ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>
                  {paidCount}
                </p>
                <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  ديون مسددة
                </p>
              </div>
              <div className="text-center">
                <p className={`text-2xl font-bold ${darkMode ? 'text-red-400' : 'text-red-600'}`}>
                  {overdueCount}
                </p>
                <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  ديون متأخرة
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Collection Progress */}
      <div
        className={`rounded-2xl p-6 transition-all ${
          darkMode
            ? 'bg-slate-800/80 border border-slate-700/50'
            : 'bg-white border border-slate-200/80'
        }`}
      >
        <h3 className={`text-lg font-bold mb-6 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
          نسبة التحصيل
        </h3>
        <div className="space-y-4">
          {debts.map((debt) => {
            const progress = (debt.paidAmount / debt.amount) * 100;
            return (
              <div key={debt.id}>
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                    {debt.debtorName}
                  </span>
                  <span className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                    {progress.toFixed(0)}%
                  </span>
                </div>
                <div className={`w-full h-3 rounded-full overflow-hidden ${darkMode ? 'bg-slate-700' : 'bg-slate-200'}`}>
                  <div
                    className={`h-full rounded-full transition-all duration-1000 ${
                      progress === 100
                        ? 'bg-gradient-to-r from-emerald-400 to-emerald-500'
                        : progress > 50
                        ? 'bg-gradient-to-r from-blue-400 to-blue-500'
                        : 'bg-gradient-to-r from-amber-400 to-amber-500'
                    }`}
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="flex items-center justify-between mt-1">
                  <span className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                    مسدد: {debt.paidAmount.toLocaleString()} ر.س
                  </span>
                  <span className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                    الإجمالي: {debt.amount.toLocaleString()} ر.س
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
