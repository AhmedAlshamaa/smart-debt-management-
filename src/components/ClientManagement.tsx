import React, { useState } from 'react';
import {
  Search,
  Plus,
  Edit3,
  Trash2,
  X,
  Phone,
  Mail,
  User,
} from 'lucide-react';
import { Client } from '../types';

interface ClientManagementProps {
  clients: Client[];
  onAddClient: (client: Client) => void;
  onUpdateClient: (client: Client) => void;
  onDeleteClient: (id: string) => void;
  darkMode: boolean;
}

export const ClientManagement: React.FC<ClientManagementProps> = ({
  clients,
  onAddClient,
  onUpdateClient,
  onDeleteClient,
  darkMode,
}) => {
  const [showForm, setShowForm] = useState(false);
  const [editingClient, setEditingClient] = useState<Client | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
  });

  const resetForm = () => {
    setFormData({ name: '', phone: '', email: '' });
    setEditingClient(null);
    setShowForm(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newClient: Client = {
      id: editingClient ? editingClient.id : Date.now().toString(),
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      totalDebt: editingClient ? editingClient.totalDebt : 0,
      totalPaid: editingClient ? editingClient.totalPaid : 0,
      debtCount: editingClient ? editingClient.debtCount : 1,
    };

    if (editingClient) {
      onUpdateClient(newClient);
    } else {
      onAddClient(newClient);
    }
    resetForm();
  };

  const handleEdit = (client: Client) => {
    setEditingClient(client);
    setFormData({ name: client.name, phone: client.phone, email: client.email });
    setShowForm(true);
  };

  const filteredClients = clients.filter((client) =>
    client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.phone.includes(searchTerm) ||
    client.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
            إدارة العملاء
          </h2>
          <p className={`mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            إدارة بيانات العملاء والمدينين
          </p>
        </div>
        <button
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-xl font-medium shadow-lg shadow-purple-500/30 hover:shadow-xl hover:shadow-purple-500/40 transition-all duration-200 hover:scale-[1.02]"
        >
          <Plus size={20} />
          إضافة عميل جديد
        </button>
      </div>

      {/* Search */}
      <div
        className={`flex items-center gap-4 p-4 rounded-2xl ${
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
            placeholder="بحث بالاسم أو الهاتف أو البريد..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={`w-full pr-10 pl-4 py-3 rounded-xl border text-sm ${
              darkMode
                ? 'bg-slate-700/50 border-slate-600 text-white placeholder-slate-400 focus:border-purple-500'
                : 'bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400 focus:border-purple-500'
            } focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all`}
          />
        </div>
      </div>

      {/* Client Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredClients.map((client) => (
          <div
            key={client.id}
            className={`rounded-2xl p-6 transition-all duration-300 hover:scale-[1.01] hover:shadow-xl ${
              darkMode
                ? 'bg-slate-800/80 border border-slate-700/50 hover:border-slate-600/50'
                : 'bg-white border border-slate-200/80 hover:border-slate-300'
            }`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white text-xl font-bold shadow-lg shadow-purple-500/30">
                  {client.name.charAt(0)}
                </div>
                <div>
                  <p className={`font-bold text-lg ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                    {client.name}
                  </p>
                  <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    {client.debtCount} ديون
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleEdit(client)}
                  className={`p-2 rounded-xl transition-colors ${
                    darkMode
                      ? 'hover:bg-slate-700 text-slate-400 hover:text-white'
                      : 'hover:bg-slate-100 text-slate-400 hover:text-slate-600'
                  }`}
                >
                  <Edit3 size={18} />
                </button>
                <button
                  onClick={() => onDeleteClient(client.id)}
                  className={`p-2 rounded-xl transition-colors ${
                    darkMode
                      ? 'hover:bg-red-500/20 text-slate-400 hover:text-red-400'
                      : 'hover:bg-red-50 text-slate-400 hover:text-red-500'
                  }`}
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>

            <div className="space-y-3 mb-4">
              <div className={`flex items-center gap-3 p-3 rounded-xl ${darkMode ? 'bg-slate-700/50' : 'bg-slate-50'}`}>
                <Phone size={16} className={darkMode ? 'text-slate-400' : 'text-slate-400'} />
                <span className={`text-sm ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                  {client.phone}
                </span>
              </div>
              {client.email && (
                <div className={`flex items-center gap-3 p-3 rounded-xl ${darkMode ? 'bg-slate-700/50' : 'bg-slate-50'}`}>
                  <Mail size={16} className={darkMode ? 'text-slate-400' : 'text-slate-400'} />
                  <span className={`text-sm ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                    {client.email}
                  </span>
                </div>
              )}
            </div>

            <div className={`grid grid-cols-2 gap-3 p-4 rounded-xl ${darkMode ? 'bg-slate-700/50' : 'bg-slate-50'}`}>
              <div className="text-center">
                <p className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                  {client.totalDebt.toLocaleString()}
                </p>
                <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  إجمالي الديون
                </p>
              </div>
              <div className="text-center">
                <p className={`text-lg font-bold text-emerald-500`}>
                  {client.totalPaid.toLocaleString()}
                </p>
                <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  المبلغ المسدد
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredClients.length === 0 && (
        <div className={`text-center py-16 rounded-2xl ${darkMode ? 'bg-slate-800/80' : 'bg-white'}`}>
          <User size={48} className={`mx-auto mb-4 ${darkMode ? 'text-slate-600' : 'text-slate-300'}`} />
          <p className={`text-lg ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            لا يوجد عملاء مطابقون للبحث
          </p>
        </div>
      )}

      {/* Add/Edit Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div
            className={`w-full max-w-md rounded-3xl p-8 shadow-2xl ${
              darkMode ? 'bg-slate-800 border border-slate-700' : 'bg-white'
            }`}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                {editingClient ? 'تعديل العميل' : 'إضافة عميل جديد'}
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
              <div>
                <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                  الاسم الكامل *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={`w-full px-4 py-3 rounded-xl border text-sm ${
                    darkMode
                      ? 'bg-slate-700/50 border-slate-600 text-white focus:border-purple-500'
                      : 'bg-slate-50 border-slate-200 text-slate-800 focus:border-purple-500'
                  } focus:outline-none focus:ring-2 focus:ring-purple-500/20`}
                  placeholder="الاسم الكامل"
                />
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                  رقم الهاتف
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className={`w-full px-4 py-3 rounded-xl border text-sm ${
                    darkMode
                      ? 'bg-slate-700/50 border-slate-600 text-white focus:border-purple-500'
                      : 'bg-slate-50 border-slate-200 text-slate-800 focus:border-purple-500'
                  } focus:outline-none focus:ring-2 focus:ring-purple-500/20`}
                  placeholder="+966..."
                />
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                  البريد الإلكتروني
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={`w-full px-4 py-3 rounded-xl border text-sm ${
                    darkMode
                      ? 'bg-slate-700/50 border-slate-600 text-white focus:border-purple-500'
                      : 'bg-slate-50 border-slate-200 text-slate-800 focus:border-purple-500'
                  } focus:outline-none focus:ring-2 focus:ring-purple-500/20`}
                  placeholder="email@example.com"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 py-3 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-xl font-medium shadow-lg shadow-purple-500/30 hover:shadow-xl transition-all duration-200"
                >
                  {editingClient ? 'حفظ التعديلات' : 'إضافة العميل'}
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
