import React from 'react';
import {
  LayoutDashboard,
  FileText,
  Users,
  BarChart3,
  Settings,
  LogOut,
  Moon,
  Sun,
  Shield,
} from 'lucide-react';
import { Page } from '../types';

interface SidebarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onLock: () => void;
}

const navItems: { id: Page; label: string; icon: React.ReactNode }[] = [
  { id: 'dashboard', label: 'لوحة التحكم', icon: <LayoutDashboard size={22} /> },
  { id: 'debts', label: 'إدارة الديون', icon: <FileText size={22} /> },
  { id: 'clients', label: 'العملاء', icon: <Users size={22} /> },
  { id: 'reports', label: 'التقارير', icon: <BarChart3 size={22} /> },
  { id: 'settings', label: 'الإعدادات', icon: <Settings size={22} /> },
];

export const Sidebar: React.FC<SidebarProps> = ({
  currentPage,
  onNavigate,
  darkMode,
  onToggleDarkMode,
  onLock,
}) => {
  return (
    <div
      className={`fixed left-0 top-0 h-full w-72 z-50 transition-all duration-300 transform ${
        darkMode
          ? 'bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white'
          : 'bg-gradient-to-b from-blue-900 via-blue-800 to-blue-900 text-white'
      } shadow-2xl`}
    >
      {/* Logo Section */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-cyan-400 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/30">
            <Shield size={24} className="text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-300 to-cyan-300 bg-clip-text text-transparent">
              دَيني
            </h1>
            <p className="text-xs text-blue-200/70">إدارة الديون الذكية</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="mt-6 px-4 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-200 group ${
              currentPage === item.id
                ? 'bg-white/20 text-white shadow-lg shadow-black/10 backdrop-blur-sm'
                : 'text-blue-100/70 hover:bg-white/10 hover:text-white'
            }`}
          >
            <span
              className={`transition-colors ${
                currentPage === item.id ? 'text-emerald-300' : 'text-blue-200/50 group-hover:text-blue-200/80'
              }`}
            >
              {item.icon}
            </span>
            <span className="font-medium text-sm">{item.label}</span>
            {currentPage === item.id && (
              <div className="mr-auto w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            )}
          </button>
        ))}
      </nav>

      {/* Bottom Actions */}
      <div className="absolute bottom-0 left-0 right-0 p-4 space-y-3 border-t border-white/10">
        <button
          onClick={onToggleDarkMode}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-blue-100/70 hover:bg-white/10 hover:text-white transition-all duration-200"
        >
          {darkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-blue-300" />}
          <span className="font-medium text-sm">{darkMode ? 'الوضع النهاري' : 'الوضع الليلي'}</span>
        </button>
        <button
          onClick={onLock}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-blue-100/70 hover:bg-red-500/20 hover:text-red-300 transition-all duration-200"
        >
          <LogOut size={20} />
          <span className="font-medium text-sm">قفل التطبيق</span>
        </button>
      </div>
    </div>
  );
};
