import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend,
  Area,
  AreaChart,
} from 'recharts';
import { Debt } from '../types';
import { monthlyData, categoryData } from '../data/mockData';
import {
  Download,
  FileText,
  TrendingUp,
  PieChart as PieIcon,
  BarChart3,
} from 'lucide-react';

interface ReportsProps {
  debts: Debt[];
  darkMode: boolean;
}

export const Reports: React.FC<ReportsProps> = ({ debts, darkMode }) => {
  const totalDebts = debts.reduce((sum, d) => sum + d.amount, 0);
  const totalPaid = debts.reduce((sum, d) => sum + d.paidAmount, 0);
  const totalRemaining = totalDebts - totalPaid;
  const collectionRate = totalDebts > 0 ? ((totalPaid / totalDebts) * 100).toFixed(1) : '0';

  const statusData = [
    { name: 'مسدد', value: debts.filter((d) => d.status === 'paid').length, color: '#10B981' },
    { name: 'جزئي', value: debts.filter((d) => d.status === 'partial').length, color: '#F59E0B' },
    { name: 'قيد الانتظار', value: debts.filter((d) => d.status === 'pending').length, color: '#3B82F6' },
    { name: 'متأخر', value: debts.filter((d) => d.status === 'overdue').length, color: '#EF4444' },
  ];

  const handleExportPDF = () => {
    const reportContent = `
تقرير مالي - دَيني
==================
التاريخ: ${new Date().toLocaleDateString('ar-SA')}

إجمالي الديون: ${totalDebts.toLocaleString()} ر.س
المبالغ المحصلة: ${totalPaid.toLocaleString()} ر.س
المتبقي: ${totalRemaining.toLocaleString()} ر.س
نسبة التحصيل: ${collectionRate}%

تفاصيل الديون:
${debts
  .map(
    (d) =>
      `- ${d.debtorName}: ${d.amount.toLocaleString()} ر.س (المسدد: ${d.paidAmount.toLocaleString()} ر.س)`
  )
  .join('\n')}
    `.trim();

    const blob = new Blob([reportContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `تقرير_مالي_${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
            التقارير والإحصائيات
          </h2>
          <p className={`mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            تحليل شامل للحالة المالية
          </p>
        </div>
        <button
          onClick={handleExportPDF}
          className={`flex items-center gap-2 px-5 py-3 rounded-xl font-medium transition-all duration-200 hover:scale-[1.02] ${
            darkMode
              ? 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
          }`}
        >
          <Download size={18} />
          تصدير التقرير
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          {
            title: 'نسبة التحصيل',
            value: `${collectionRate}%`,
            icon: <TrendingUp size={24} />,
            bgColor: 'bg-emerald-500/10',
            textColor: 'text-emerald-500',
          },
          {
            title: 'عدد الديون',
            value: debts.length.toString(),
            icon: <BarChart3 size={24} />,
            bgColor: 'bg-blue-500/10',
            textColor: 'text-blue-500',
          },
          {
            title: 'إجمالي المبالغ',
            value: `${(totalDebts / 1000).toFixed(0)}K`,
            icon: <PieIcon size={24} />,
            bgColor: 'bg-purple-500/10',
            textColor: 'text-purple-500',
          },
          {
            title: 'المتبقي',
            value: `${(totalRemaining / 1000).toFixed(0)}K`,
            icon: <FileText size={24} />,
            bgColor: 'bg-amber-500/10',
            textColor: 'text-amber-500',
          },
        ].map((stat, index) => (
          <div
            key={index}
            className={`rounded-2xl p-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl ${
              darkMode
                ? 'bg-slate-800/80 border border-slate-700/50 hover:border-slate-600/50'
                : 'bg-white border border-slate-200/80 hover:border-slate-300'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <span className={`text-sm font-medium ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                {stat.title}
              </span>
              <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                <span className={stat.textColor}>{stat.icon}</span>
              </div>
            </div>
            <p className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div
          className={`rounded-2xl p-6 transition-all ${
            darkMode
              ? 'bg-slate-800/80 border border-slate-700/50'
              : 'bg-white border border-slate-200/80'
          }`}
        >
          <h3 className={`text-lg font-bold mb-6 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
            التحصيل الشهري
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={monthlyData}>
              <defs>
                <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorCollected" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#334155' : '#E2E8F0'} />
              <XAxis dataKey="month" stroke={darkMode ? '#94A3B8' : '#64748B'} fontSize={12} />
              <YAxis stroke={darkMode ? '#94A3B8' : '#64748B'} fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: darkMode ? '#1E293B' : '#FFFFFF',
                  border: darkMode ? '1px solid #334155' : '1px solid #E2E8F0',
                  borderRadius: '12px',
                  color: darkMode ? '#F1F5F9' : '#1E293B',
                }}
              />
              <Legend />
              <Area
                type="monotone"
                dataKey="income"
                name="الدخل"
                stroke="#3B82F6"
                fillOpacity={1}
                fill="url(#colorIncome)"
                strokeWidth={2}
              />
              <Area
                type="monotone"
                dataKey="collected"
                name="المحصل"
                stroke="#10B981"
                fillOpacity={1}
                fill="url(#colorCollected)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div
          className={`rounded-2xl p-6 transition-all ${
            darkMode
              ? 'bg-slate-800/80 border border-slate-700/50'
              : 'bg-white border border-slate-200/80'
          }`}
        >
          <h3 className={`text-lg font-bold mb-6 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
            توزيع الديون حسب التصنيف
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: darkMode ? '#1E293B' : '#FFFFFF',
                  border: darkMode ? '1px solid #334155' : '1px solid #E2E8F0',
                  borderRadius: '12px',
                  color: darkMode ? '#F1F5F9' : '#1E293B',
                }}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div
          className={`rounded-2xl p-6 transition-all ${
            darkMode
              ? 'bg-slate-800/80 border border-slate-700/50'
              : 'bg-white border border-slate-200/80'
          }`}
        >
          <h3 className={`text-lg font-bold mb-6 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
            حالة الديون
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={statusData}>
              <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#334155' : '#E2E8F0'} />
              <XAxis dataKey="name" stroke={darkMode ? '#94A3B8' : '#64748B'} fontSize={12} />
              <YAxis stroke={darkMode ? '#94A3B8' : '#64748B'} fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: darkMode ? '#1E293B' : '#FFFFFF',
                  border: darkMode ? '1px solid #334155' : '1px solid #E2E8F0',
                  borderRadius: '12px',
                  color: darkMode ? '#F1F5F9' : '#1E293B',
                }}
              />
              <Bar dataKey="value" name="عدد الديون" radius={[8, 8, 0, 0]}>
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div
          className={`rounded-2xl p-6 transition-all ${
            darkMode
              ? 'bg-slate-800/80 border border-slate-700/50'
              : 'bg-white border border-slate-200/80'
          }`}
        >
          <h3 className={`text-lg font-bold mb-6 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
            الدخل مقابل المصروفات
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#334155' : '#E2E8F0'} />
              <XAxis dataKey="month" stroke={darkMode ? '#94A3B8' : '#64748B'} fontSize={12} />
              <YAxis stroke={darkMode ? '#94A3B8' : '#64748B'} fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: darkMode ? '#1E293B' : '#FFFFFF',
                  border: darkMode ? '1px solid #334155' : '1px solid #E2E8F0',
                  borderRadius: '12px',
                  color: darkMode ? '#F1F5F9' : '#1E293B',
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="income"
                name="الدخل"
                stroke="#3B82F6"
                strokeWidth={3}
                dot={{ fill: '#3B82F6', r: 5 }}
              />
              <Line
                type="monotone"
                dataKey="expenses"
                name="المصروفات"
                stroke="#EF4444"
                strokeWidth={3}
                dot={{ fill: '#EF4444', r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
