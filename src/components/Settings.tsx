import React, { useState } from 'react';
import {
  Shield,
  Cloud,
  Bell,
  Palette,
  Globe,
  Download,
  Upload,
  CheckCircle2,
  Moon,
  Sun,
  Lock,
  Fingerprint,
} from 'lucide-react';
import { AppSettings } from '../types';

interface SettingsProps {
  settings: AppSettings;
  onUpdateSettings: (settings: AppSettings) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

export const Settings: React.FC<SettingsProps> = ({
  settings,
  onUpdateSettings,
  darkMode,
  onToggleDarkMode,
}) => {
  const [backupStatus, setBackupStatus] = useState<'idle' | 'uploading' | 'done'>('idle');

  const handleBackup = () => {
    setBackupStatus('uploading');
    setTimeout(() => {
      setBackupStatus('done');
      setTimeout(() => setBackupStatus('idle'), 3000);
    }, 2000);
  };

  const handleRestore = () => {
    setBackupStatus('uploading');
    setTimeout(() => {
      setBackupStatus('done');
      setTimeout(() => setBackupStatus('idle'), 3000);
    }, 2000);
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
          الإعدادات
        </h2>
        <p className={`mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
          إدارة إعدادات التطبيق والتفضيلات
        </p>
      </div>

      <div
        className={`rounded-2xl p-6 transition-all ${
          darkMode
            ? 'bg-slate-800/80 border border-slate-700/50'
            : 'bg-white border border-slate-200/80'
        }`}
      >
        <h3 className={`text-lg font-bold mb-6 flex items-center gap-3 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
          <Palette size={24} className="text-purple-500" />
          المظهر
        </h3>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-700/50">
            <div className="flex items-center gap-4">
              {darkMode ? (
                <Moon size={24} className="text-blue-400" />
              ) : (
                <Sun size={24} className="text-amber-400" />
              )}
              <div>
                <p className={`font-semibold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                  الوضع الليلي
                </p>
                <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  {darkMode ? 'مفعل - مناسب للاستخدام في الظلام' : 'معطل - الوضع النهاري'}
                </p>
              </div>
            </div>
            <button
              onClick={onToggleDarkMode}
              className={`relative w-14 h-8 rounded-full transition-all duration-300 ${
                darkMode ? 'bg-blue-500' : 'bg-slate-300'
              }`}
            >
              <div
                className={`absolute top-1 w-6 h-6 rounded-full bg-white shadow-md transition-all duration-300 ${
                  darkMode ? 'left-1' : 'left-7'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-700/50">
            <div className="flex items-center gap-4">
              <Globe size={24} className="text-green-500" />
              <div>
                <p className={`font-semibold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                  العملة الافتراضية
                </p>
                <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  العملة المستخدمة في التقارير
                </p>
              </div>
            </div>
            <select
              value={settings.currency}
              onChange={(e) => onUpdateSettings({ ...settings, currency: e.target.value })}
              className={`px-4 py-2 rounded-xl border text-sm font-medium ${
                darkMode
                  ? 'bg-slate-700 border-slate-600 text-white'
                  : 'bg-white border-slate-200 text-slate-800'
              } focus:outline-none focus:ring-2 focus:ring-green-500/20`}
            >
              <option value="SAR">ريال سعودي (SAR)</option>
              <option value="AED">درهم إماراتي (AED)</option>
              <option value="USD">دولار أمريكي (USD)</option>
              <option value="EUR">يورو (EUR)</option>
              <option value="KWD">دينار كويتي (KWD)</option>
            </select>
          </div>
        </div>
      </div>

      <div
        className={`rounded-2xl p-6 transition-all ${
          darkMode
            ? 'bg-slate-800/80 border border-slate-700/50'
            : 'bg-white border border-slate-200/80'
        }`}
      >
        <h3 className={`text-lg font-bold mb-6 flex items-center gap-3 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
          <Bell size={24} className="text-amber-500" />
          التنبيهات والتذكيرات
        </h3>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-700/50">
            <div className="flex items-center gap-4">
              <Bell size={24} className="text-amber-500" />
              <div>
                <p className={`font-semibold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                  تفعيل التنبيهات
                </p>
                <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  تلقي إشعارات قبل موعد الاستحقاق
                </p>
              </div>
            </div>
            <button
              onClick={() =>
                onUpdateSettings({ ...settings, notificationsEnabled: !settings.notificationsEnabled })
              }
              className={`relative w-14 h-8 rounded-full transition-all duration-300 ${
                settings.notificationsEnabled ? 'bg-amber-500' : 'bg-slate-300'
              }`}
            >
              <div
                className={`absolute top-1 w-6 h-6 rounded-full bg-white shadow-md transition-all duration-300 ${
                  settings.notificationsEnabled ? 'left-1' : 'left-7'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-700/50">
            <div className="flex items-center gap-4">
              <Lock size={24} className="text-blue-500" />
              <div>
                <p className={`font-semibold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                  التذكير قبل الاستحقاق
                </p>
                <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  عدد الأيام قبل موعد السداد
                </p>
              </div>
            </div>
            <select
              value={settings.reminderDaysBefore}
              onChange={(e) =>
                onUpdateSettings({ ...settings, reminderDaysBefore: parseInt(e.target.value) })
              }
              className={`px-4 py-2 rounded-xl border text-sm font-medium ${
                darkMode
                  ? 'bg-slate-700 border-slate-600 text-white'
                  : 'bg-white border-slate-200 text-slate-800'
              } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
            >
              <option value={1}>يوم واحد</option>
              <option value={3}>3 أيام</option>
              <option value={7}>7 أيام</option>
              <option value={14}>14 يوم</option>
              <option value={30}>30 يوم</option>
            </select>
          </div>
        </div>
      </div>

      <div
        className={`rounded-2xl p-6 transition-all ${
          darkMode
            ? 'bg-slate-800/80 border border-slate-700/50'
            : 'bg-white border border-slate-200/80'
        }`}
      >
        <h3 className={`text-lg font-bold mb-6 flex items-center gap-3 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
          <Shield size={24} className="text-emerald-500" />
          الأمان والحماية
        </h3>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-700/50">
            <div className="flex items-center gap-4">
              <Fingerprint size={24} className="text-emerald-500" />
              <div>
                <p className={`font-semibold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                  قفل التطبيق
                </p>
                <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  يتطلب مصادقة للدخول
                </p>
              </div>
            </div>
            <button
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                darkMode
                  ? 'bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30'
                  : 'bg-emerald-100 text-emerald-600 hover:bg-emerald-200'
              }`}
            >
              <Lock size={16} />
              تفعيل
            </button>
          </div>

          <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-700/50">
            <div className="flex items-center gap-4">
              <Shield size={24} className="text-blue-500" />
              <div>
                <p className={`font-semibold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                  التشفير
                </p>
                <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  جميع البيانات مشفرة ومحمية
                </p>
              </div>
            </div>
            <span className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium bg-emerald-100 text-emerald-600">
              <CheckCircle2 size={16} />
              مفعل
            </span>
          </div>
        </div>
      </div>

      <div
        className={`rounded-2xl p-6 transition-all ${
          darkMode
            ? 'bg-slate-800/80 border border-slate-700/50'
            : 'bg-white border border-slate-200/80'
        }`}
      >
        <h3 className={`text-lg font-bold mb-6 flex items-center gap-3 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
          <Cloud size={24} className="text-sky-500" />
          النسخ الاحتياطي
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            onClick={handleBackup}
            disabled={backupStatus === 'uploading'}
            className={`flex items-center justify-center gap-3 p-6 rounded-2xl font-medium transition-all duration-200 ${
              backupStatus === 'uploading'
                ? 'bg-blue-100 text-blue-400 cursor-wait'
                : backupStatus === 'done'
                ? 'bg-emerald-100 text-emerald-600'
                : darkMode
                ? 'bg-slate-700 text-slate-300 hover:bg-slate-600 hover:text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {backupStatus === 'uploading' ? (
              <>
                <div className="w-5 h-5 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" />
                <span>جاري النسخ الاحتياطي...</span>
              </>
            ) : backupStatus === 'done' ? (
              <>
                <CheckCircle2 size={24} />
                <span>تم النسخ بنجاح!</span>
              </>
            ) : (
              <>
                <Upload size={24} />
                <span>نسخ احتياطي سحابي</span>
              </>
            )}
          </button>

          <button
            onClick={handleRestore}
            disabled={backupStatus === 'uploading'}
            className={`flex items-center justify-center gap-3 p-6 rounded-2xl font-medium transition-all duration-200 ${
              backupStatus === 'uploading'
                ? 'bg-blue-100 text-blue-400 cursor-wait'
                : backupStatus === 'done'
                ? 'bg-emerald-100 text-emerald-600'
                : darkMode
                ? 'bg-slate-700 text-slate-300 hover:bg-slate-600 hover:text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {backupStatus === 'uploading' ? (
              <>
                <div className="w-5 h-5 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" />
                <span>جاري الاستعادة...</span>
              </>
            ) : backupStatus === 'done' ? (
              <>
                <CheckCircle2 size={24} />
                <span>تم الاستعادة بنجاح!</span>
              </>
            ) : (
              <>
                <Download size={24} />
                <span>استعادة من نسخة احتياطية</span>
              </>
            )}
          </button>
        </div>

        <div className={`mt-4 p-4 rounded-xl text-sm ${darkMode ? 'bg-slate-700/50 text-slate-400' : 'bg-slate-50 text-slate-500'}`}>
          <p className="font-medium mb-1">آخر نسخ احتياطي:</p>
          <p>2025-01-15 الساعة 10:30 صباحاً</p>
        </div>
      </div>
    </div>
  );
};
