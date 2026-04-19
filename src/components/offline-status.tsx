'use client';

import { useEffect, useState } from 'react';
import { Wifi, WifiOff } from 'lucide-react';

export function OfflineStatus() {
  const [online, setOnline] = useState(true);

  useEffect(() => {
    const setFromNavigator = () => setOnline(window.navigator.onLine);
    setFromNavigator();
    window.addEventListener('online', setFromNavigator);
    window.addEventListener('offline', setFromNavigator);
    return () => {
      window.removeEventListener('online', setFromNavigator);
      window.removeEventListener('offline', setFromNavigator);
    };
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-[60] transition-transform duration-300 ${online ? 'translate-y-full' : 'translate-y-0'}`}
      aria-live="polite"
    >
      <div className="mx-auto mb-4 flex max-w-md items-center justify-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white shadow-2xl">
        {online ? <Wifi className="h-4 w-4" /> : <WifiOff className="h-4 w-4" />}
        {online ? 'تم استرجاع الاتصال' : 'أنت غير متصل الآن — سيتم عرض المحتوى المحفوظ'}
      </div>
    </div>
  );
}
