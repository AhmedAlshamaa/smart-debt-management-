import { useState, useEffect, useCallback } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { DebtManagement } from './components/DebtManagement';
import { ClientManagement } from './components/ClientManagement';
import { Reports } from './components/Reports';
import { Settings } from './components/Settings';
import { LockScreen } from './components/LockScreen';
import { Debt, Client, Reminder, Page, AppSettings } from './types';
import { mockDebts, mockClients, mockReminders } from './data/mockData';
import { useLocalStorage } from './hooks/useLocalStorage';

export function App() {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [darkMode, setDarkMode] = useLocalStorage<boolean>('dayni-dark-mode', false);
  const [isLocked, setIsLocked] = useState(false);
  const [debts, setDebts] = useLocalStorage<Debt[]>('dayni-debts', mockDebts);
  const [clients, setClients] = useLocalStorage<Client[]>('dayni-clients', mockClients);
  const [settings, setSettings] = useLocalStorage<AppSettings>('dayni-settings', {
    currency: 'SAR',
    darkMode: false,
    language: 'ar',
    notificationsEnabled: true,
    reminderDaysBefore: 7,
  });
  const [reminders] = useState<Reminder[]>(mockReminders);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleToggleDarkMode = useCallback(() => {
    setDarkMode((prev: boolean) => !prev);
  }, [setDarkMode]);

  const handleLock = useCallback(() => {
    setIsLocked(true);
  }, []);

  const handleUnlock = useCallback(() => {
    setIsLocked(false);
  }, []);

  const handleAddDebt = useCallback((debt: Debt) => {
    setDebts((prev: Debt[]) => [...prev, debt]);
  }, [setDebts]);

  const handleUpdateDebt = useCallback((debt: Debt) => {
    setDebts((prev: Debt[]) => prev.map((d: Debt) => (d.id === debt.id ? debt : d)));
  }, [setDebts]);

  const handleDeleteDebt = useCallback((id: string) => {
    setDebts((prev: Debt[]) => prev.filter((d: Debt) => d.id !== id));
  }, [setDebts]);

  const handleAddClient = useCallback((client: Client) => {
    setClients((prev: Client[]) => [...prev, client]);
  }, [setClients]);

  const handleUpdateClient = useCallback((client: Client) => {
    setClients((prev: Client[]) => prev.map((c: Client) => (c.id === client.id ? client : c)));
  }, [setClients]);

  const handleDeleteClient = useCallback((id: string) => {
    setClients((prev: Client[]) => prev.filter((c: Client) => c.id !== id));
  }, [setClients]);

  const handleResetData = useCallback(() => {
    if (confirm('هل أنت متأكد من إعادة تعيين جميع البيانات؟')) {
      setDebts(mockDebts);
      setClients(mockClients);
      setSettings({ currency: 'SAR', darkMode: false, language: 'ar', notificationsEnabled: true, reminderDaysBefore: 7 });
      setDarkMode(false);
    }
  }, [setDebts, setClients, setSettings, setDarkMode]);

  if (isLocked) {
    return <LockScreen onUnlock={handleUnlock} />;
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-slate-900' : 'bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-100'}`}>
      <Sidebar
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        darkMode={darkMode}
        onToggleDarkMode={handleToggleDarkMode}
        onLock={handleLock}
      />

      <main className="ml-72 min-h-screen p-8 transition-all duration-300">
        {/* Top Bar */}
        <div className="mb-8 flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-blue-500/30">
              م
            </div>
            <div>
              <p className={`font-bold text-lg ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                مرحباً بك! 👋
              </p>
              <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                إليك ملخص حالتك المالية اليوم
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleResetData}
              className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                darkMode
                  ? 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white border border-slate-700'
                  : 'bg-white text-slate-500 hover:bg-slate-100 hover:text-slate-700 border border-slate-200 shadow-sm'
              }`}
            >
              🔄 إعادة تعيين
            </button>
            <button
              className={`relative p-3 rounded-xl transition-all duration-200 ${
                darkMode
                  ? 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white'
                  : 'bg-white text-slate-400 hover:bg-slate-100 hover:text-slate-600 shadow-sm'
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/>
                <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>
              </svg>
              <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse" />
            </button>
            <button
              className={`relative p-3 rounded-xl transition-all duration-200 ${
                darkMode
                  ? 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white'
                  : 'bg-white text-slate-400 hover:bg-slate-100 hover:text-slate-600 shadow-sm'
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
              <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-blue-500 rounded-full" />
            </button>
          </div>
        </div>

        {/* Page Content */}
        <div className="transition-all duration-300">
          {currentPage === 'dashboard' && (
            <Dashboard debts={debts} reminders={reminders} darkMode={darkMode} />
          )}
          {currentPage === 'debts' && (
            <DebtManagement
              debts={debts}
              onAddDebt={handleAddDebt}
              onUpdateDebt={handleUpdateDebt}
              onDeleteDebt={handleDeleteDebt}
              darkMode={darkMode}
            />
          )}
          {currentPage === 'clients' && (
            <ClientManagement
              clients={clients}
              onAddClient={handleAddClient}
              onUpdateClient={handleUpdateClient}
              onDeleteClient={handleDeleteClient}
              darkMode={darkMode}
            />
          )}
          {currentPage === 'reports' && (
            <Reports debts={debts} darkMode={darkMode} />
          )}
          {currentPage === 'settings' && (
            <Settings
              settings={settings}
              onUpdateSettings={setSettings}
              darkMode={darkMode}
              onToggleDarkMode={handleToggleDarkMode}
            />
          )}
        </div>
      </main>
    </div>
  );
}
