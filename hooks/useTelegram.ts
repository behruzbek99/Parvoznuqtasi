"use client";

import { useEffect, useState } from 'react';

declare global {
  interface Window {
    Telegram: any;
  }
}

export function useTelegram() {
  const [tg, setTg] = useState<any>(null);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.Telegram?.WebApp) {
      const tgApp = window.Telegram.WebApp;
      tgApp.ready();
      tgApp.expand();
      setTg(tgApp);
      setUser(tgApp.initDataUnsafe?.user);
    }
  }, []);

  const close = () => {
    tg?.close();
  };

  return {
    tg,
    user,
    userId: user?.id,
    username: user?.username,
    close,
  };
}
