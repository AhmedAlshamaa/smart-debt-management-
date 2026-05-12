import React, { useState } from 'react';
import {
  Plus,
  Search,
  Edit3,
  Trash2,
  X,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Filter,
} from 'lucide-react';
import { Debt } from '../types';

interface DebtManagementProps {
  debts: Debt[];
  onAddDebt: (debt: Debt) => void;
  onUpdateDebt: (debt: Debt) => void;
  onDeleteDebt: (id: string) => void;
  darkMode: boolean;
}

export const DebtManagement: React.FC<DebtManagementProps> = ({
  debts,
  onAddDebt,
  onUpdateDebt,
  onDeleteDebt,
  darkMode,
}) => {
  const [showForm, setShowForm] = useState(false);
  const [editingDebt, setEditingDebt] = useState<Debt | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const [formData, setFormData] = useState({
    debtorName: '',
    debtorPhone: '',
    amount: '',
    currency: 'SAR',
    dueDate: '',
    description: '',
    installments: '1',
    category: 'قرض شخصي',
  });

  const resetForm = () => {
    setFormData({
      debtorName: '',
      debtorPhone: '',
      amount: '',
      currency: 'SAR',
      dueDate: '',
      description: '',
      installments: '1',
      category: 'قرض شخصي',
    });
    setEditingDebt(null);
    setShowForm(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newDebt: Debt = {
      id: editingDebt ? editingDebt.id : Date.now().toString(),
      debtorName: formData.debtorName,
      debtorPhone: formData.debtorPhone,
      amount: parseFloat(formData.amount),
      currency: formData.currency,
      dueDate: formData.dueDate,
      description: formData.description,
      status: 'pending',
      paidAmount: editingDebt ? editingDebt.paidAmount : 0,
      installments: parseInt(formData.installments),
      paidInstallments: editingDebt ? editingDebt.paidInstallments : 0,
      createdAt: editingDebt ? editingDebt.createdAt : new Date().toISOString().split('T')[0],
      category: formData.category,
    };

    if (editingDebt) {
      onUpdateDebt(newDebt);
    } else {
      onAddDebt(newDebt);
    }
    resetForm();
  };

  const handleEdit = (debt: Debt) => {
    setEditingDebt(debt);
    setFormData({
      debtorName: debt.debtorName,
      debtorPhone: debt.debtorPhone,
      amount: debt.amount.toString(),
      currency: debt.currency,
      dueDate: debt.dueDate,
      description: debt.description,
      installments: debt.installments.toString(),
      category: debt.category,
    });
    setShowForm(true);
  };

  const filteredDebts = debts.filter((debt) => {
    const matchesSearch =
      debt.debtorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      debt.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || debt.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid':
        return <CheckCircle2 size={18} className="text-emerald-500" />;
      case 'overdue':
        return <AlertTriangle size={18} className="text-red-500" />;
      case 'partial':
        return <Clock size={18} className="text-amber-500" />;
      default:
        return <Clock size={18} className="text-blue-500" />;
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'paid':
        return 'مسدد';
      case 'overdue':
        return 'متأخر';
      case 'partial':
        return 'جزئي';
      default:
        return 'قيد الانتظار';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
            إدارة الديون
          </h2>
          <p className={`mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            إضافة وتعديل ومتابعة جميع الديون
          </p>
        </div>
        <button
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl font-medium shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all duration-200 hover:scale-[1.02]"
        >
          <Plus size={20} />
          إضافة دين جديد
        </button>
      </div>

      <div
        className={`flex flex-wrap gap-4 p-4 rounded-2xl ${
          darkMode
            ? 'bg-slate-800/80 border border-slate-700/50'
            : 'bg-white border border-slate-200/80'
        }`}
      >
        <div className="flex-1 min-w-[200px] relative">
          <Search
            size={20}
            className={`absolute right-3 top-1/2 -translate-y-1/2 ${darkMode ? 'text-slate-400' : 'text-slate-400'}`}
          />
          <input
            type="text"
            placeholder="بحث بالاسم أو الوصف..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={`w-full pr-10 pl-4 py-3 rounded-xl border text-sm ${
              darkMode
                ? 'bg-slate-700/50 border-slate-600 text-white placeholder-slate-400 focus:border-blue-500'
                : 'bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400 focus:border-blue-500'
            } focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all`}
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter size={18} className={darkMode ? 'text-slate-400' : 'text-slate-400'} />
          {['all', 'pending', 'partial', 'paid', 'overdue'].map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                filterStatus === status
                  ? 'bg-blue-500 text-white shadow-md'
                  : darkMode
                  ? 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {status === 'all' ? 'الكل' : getStatusLabel(status)}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredDebts.map((debt) => (
          <div
            key={debt.id}
            className={`rounded-2xl p-6 transition-all duration-300 hover:scale-[1.01] hover:shadow-xl ${
              darkMode
                ? 'bg-slate-800/80 border border-slate-700/50 hover:border-slate-600/50'
                : 'bg-white border border-slate-200/80 hover:border-slate-300'
            }`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold ${
                    debt.status === 'paid'
                      ? 'bg-emerald-100 text-emerald-600'
                      : debt.status === 'overdue'
                      ? 'bg-red-100 text-red-600'
                      : debt.status === 'partial'
                      ? 'bg-amber-100 text-amber-600'
                      : 'bg-blue-100 text-blue-600'
                  }`}
                >
                  {debt.debtorName.charAt(0)}
                </div>
                <div>
                  <p className={`font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                    {debt.debtorName}
                  </p>
                  <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    {debt.category}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                {getStatusIcon(debt.status)}
                <span
                  className={`text-xs font-medium ${
                    debt.status === 'paid'
                      ? 'text-emerald-500'
                      : debt.status === 'overdue'
                      ? 'text-red-500'
                      : debt.status === 'partial'
                      ? 'text-amber-500'
                      : 'text-blue-500'
                  }`}
                >
                  {getStatusLabel(debt.status)}
                </span>
              </div>
            </div>

            <div className={`mb-4 p-4 rounded-xl ${darkMode ? 'bg-slate-700/50' : 'bg-slate-50'}`}>
              <div className="flex items-center justify-between mb-2">
                <span className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  المبلغ الإجمالي
                </span>
                <span className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                  {debt.amount.toLocaleString()} ر.س
                </span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  المبلغ المسدد
                </span>
                <span className={`text-sm font-semibold text-emerald-500`}>
                  {debt.paidAmount.toLocaleString()} ر.س
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  المتبقي
                </span>
                <span className={`text-sm font-semibold text-red-500`}>
                  {(debt.amount - debt.paidAmount).toLocaleString()} ر.س
                </span>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex items-center justify-between mb-1">
                <span className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  التقدم
                </span>
                <span className={`text-xs font-bold ${darkMode ? 'text-white' : 'text-slate-700'}`}>
                  {((debt.paidAmount / debt.amount) * 100).toFixed(0)}%
                </span>
              </div>
              <div className={`w-full h-2 rounded-full ${darkMode ? 'bg-slate-700' : 'bg-slate-200'}`}>
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    debt.paidAmount === debt.amount
                      ? 'bg-emerald-500'
                      : debt.paidAmount > 0
                      ? 'bg-blue-500'
                      : 'bg-slate-400'
                  }`}
                  style={{ width: `${(debt.paidAmount / debt.amount) * 100}%` }}
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-xs mb-4">
              <span className={`${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                الأقساط: {debt.paidInstallments}/{debt.installments}
              </span>
              <span className={`${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                الاستحقاق: {new Date(debt.dueDate).toLocaleDateString('ar-SA')}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => handleEdit(debt)}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  darkMode
                    ? 'bg-blue-500/20 text-blue-400 hover:bg-blue-500/30'
                    : 'bg-blue-50 text-blue-600 hover:bg-blue-100'
                }`}
              >
                <Edit3 size={16} />
                تعديل
              </button>
              <button
                onClick={() => onDeleteDebt(debt.id)}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  darkMode
                    ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30'
                    : 'bg-red-50 text-red-600 hover:bg-red-100'
                }`}
              >
                <Trash2 size={16} />
                حذف
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredDebts.length === 0 && (
        <div className={`text-center py-16 rounded-2xl ${darkMode ? 'bg-slate-800/80' : 'bg-white'}`}>
          <p className={`text-lg ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            لا توجد ديون مطابقة للبحث
          </p>
        </div>
      )}

      {showForm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div
            className={`w-full max-w-lg rounded-3xl p-8 shadow-2xl ${
              darkMode ? 'bg-slate-800 border border-slate-700' : 'bg-white'
            }`}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                {editingDebt ? 'تعديل الدين' : 'إضافة دين جديد'}
              </h3>
              <button
                onClick={resetForm}
                className={`p-2 rounded-xl transition-colors ${
                  darkMode ? 'hover:bg-slate-700 text-slate-400' : 'hover:bg-slate-100 text-slate-500'
                }`}
              >
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    اسم المدين *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.debtorName}
                    onChange={(e) => setFormData({ ...formData, debtorName: e.target.value })}
                    className={`w-full px-4 py-3 rounded-xl border text-sm ${
                      darkMode
                        ? 'bg-slate-700/50 border-slate-600 text-white focus:border-blue-500'
                        : 'bg-slate-50 border-slate-200 text-slate-800 focus:border-blue-500'
                    } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
                    placeholder="الاسم الكامل"
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    رقم الهاتف
                  </label>
                  <input
                    type="tel"
                    value={formData.debtorPhone}
                    onChange={(e) => setFormData({ ...formData, debtorPhone: e.target.value })}
                    className={`w-full px-4 py-3 rounded-xl border text-sm ${
                      darkMode
                        ? 'bg-slate-700/50 border-slate-600 text-white focus:border-blue-500'
                        : 'bg-slate-50 border-slate-200 text-slate-800 focus:border-blue-500'
                    } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
                    placeholder="+966..."
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    المبلغ *
                  </label>
                  <input
                    type="number"
                    required
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                    className={`w-full px-4 py-3 rounded-xl border text-sm ${
                      darkMode
                        ? 'bg-slate-700/50 border-slate-600 text-white focus:border-blue-500'
                        : 'bg-slate-50 border-slate-200 text-slate-800 focus:border-blue-500'
                    } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    العملة
                  </label>
                  <select
                    value={formData.currency}
                    onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                    className={`w-full px-4 py-3 rounded-xl border text-sm ${
                      darkMode
                        ? 'bg-slate-700/50 border-slate-600 text-white focus:border-blue-500'
                        : 'bg-slate-50 border-slate-200 text-slate-800 focus:border-blue-500'
                    } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
                  >
                    <option value="SAR">ريال سعودي (SAR)</option>
                    <option value="AED">درهم إماراتي (AED)</option>
                    <option value="USD">دولار أمريكي (USD)</option>
                    <option value="EUR">يورو (EUR)</option>
                    <option value="KWD">دينار كويتي (KWD)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    تاريخ الاستحقاق *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.dueDate}
                    onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                    className={`w-full px-4 py-3 rounded-xl border text-sm ${
                      darkMode
                        ? 'bg-slate-700/50 border-slate-600 text-white focus:border-blue-500'
                        : 'bg-slate-50 border-slate-200 text-slate-800 focus:border-blue-500'
                    } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    عدد الأقساط
                  </label>
                  <input
                    type="number"
                    value={formData.installments}
                    onChange={(e) => setFormData({ ...formData, installments: e.target.value })}
                    className={`w-full px-4 py-3 rounded-xl border text-sm ${
                      darkMode
                        ? 'bg-slate-700/50 border-slate-600 text-white focus:border-blue-500'
                        : 'bg-slate-50 border-slate-200 text-slate-800 focus:border-blue-500'
                    } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
                    min="1"
                  />
                </div>
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                  التصنيف
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className={`w-full px-4 py-3 rounded-xl border text-sm ${
                    darkMode
                      ? 'bg-slate-700/50 border-slate-600 text-white focus:border-blue-500'
                      : 'bg-slate-50 border-slate-200 text-slate-800 focus:border-blue-500'
                  } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
                >
                  <option value="قرض شخصي">قرض شخصي</option>
                  <option value="تمويل مشاريع">تمويل مشاريع</option>
                  <option value="قرض تجاري">قرض تجاري</option>
                  <option value="تمويل عقاري">تمويل عقاري</option>
                  <option value="سلفة">سلفة</option>
                </select>
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                  الوصف
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className={`w-full px-4 py-3 rounded-xl border text-sm resize-none h-24 ${
                    darkMode
                      ? 'bg-slate-700/50 border-slate-600 text-white focus:border-blue-500'
                      : 'bg-slate-50 border-slate-200 text-slate-800 focus:border-blue-500'
                  } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
                  placeholder="وصف الدين..."
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl font-medium shadow-lg shadow-blue-500/30 hover:shadow-xl transition-all duration-200"
                >
                  {editingDebt ? 'حفظ التعديلات' : 'إضافة الدين'}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className={`px-6 py-3 rounded-xl font-medium transition-all ${
                    darkMode
                      ? 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  إلغاء
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
