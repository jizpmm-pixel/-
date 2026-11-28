import React from 'react';
import {WifiOff} from 'lucide-react';
import {useOnlineStatus} from '../hooks/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-20 left-4 right-4 sm:left-auto sm:right-6 z-50 flex items-center gap-2 rounded-xl border border-amber-500/40 bg-amber-500 px-3.5 py-2.5 text-xs font-semibold text-slate-950 shadow-lg sm:max-w-xs"
    >
      <WifiOff className="h-4 w-4 shrink-0" />
      <span>Oflayn rejim — ma'lumotlar qurilmada saqlanmoqda</span>
    </div>
  );
};
