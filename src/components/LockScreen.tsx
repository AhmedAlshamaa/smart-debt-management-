import React from 'react';
import { Shield, Lock, Fingerprint } from 'lucide-react';

interface LockScreenProps {
  onUnlock: () => void;
}

export const LockScreen: React.FC<LockScreenProps> = ({ onUnlock }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative text-center space-y-8 p-8">
        <div className="w-24 h-24 mx-auto bg-gradient-to-br from-emerald-400 to-cyan-400 rounded-3xl flex items-center justify-center shadow-2xl shadow-emerald-500/30 animate-pulse">
          <Shield size={48} className="text-white" />
        </div>

        <div>
          <h1 className="text-4xl font-bold text-white mb-3">دَيني</h1>
          <p className="text-blue-200/70 text-lg">التطبيق مقفل لحماية بياناتك</p>
        </div>

        <div className="space-y-4 max-w-sm mx-auto">
          <button
            onClick={onUnlock}
            className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white rounded-2xl font-bold text-lg shadow-xl shadow-emerald-500/30 hover:shadow-2xl hover:shadow-emerald-500/40 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
          >
            <Fingerprint size={28} />
            فتح التطبيق
          </button>

          <button
            onClick={onUnlock}
            className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-2xl font-medium text-lg border border-white/20 hover:bg-white/20 transition-all duration-300"
          >
            <Lock size={24} />
            إدخال رمز PIN
          </button>
        </div>

        <p className="text-blue-300/40 text-sm">
          للمتابعة، يرجى المصادقة بالبصمة أو رمز PIN
        </p>
      </div>
    </div>
  );
};
