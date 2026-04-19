'use client';

import { useEffect, useState } from 'react';

export function PwaRegister() {
  const [canInstall, setCanInstall] = useState(false);
  const [promptEvent, setPromptEvent] = useState<any>(null);

  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => undefined);
    }

    const handler = (event: Event) => {
      event.preventDefault();
      setPromptEvent(event as any);
      setCanInstall(true);
    };

    window.addEventListener('beforeinstallprompt', handler as EventListener);
    return () => window.removeEventListener('beforeinstallprompt', handler as EventListener);
  }, []);

  async function install() {
    if (!promptEvent) return;
    await promptEvent.prompt();
    setCanInstall(false);
  }

  if (!canInstall) return null;

  return (
    <button
      onClick={install}
      className="fixed bottom-24 right-5 z-50 rounded-full border border-blue-200 bg-white px-4 py-3 text-sm font-black text-blue-700 shadow-xl"
    >
      تثبيت التطبيق
    </button>
  );
}
