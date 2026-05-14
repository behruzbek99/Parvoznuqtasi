"use client";

import { useEffect, ReactNode } from "react";
import { useTelegram } from "@/hooks/useTelegram";
import { userService } from "@/services/user.service";
import { useStore } from "@/lib/store";

export function AuthProvider({ children }: { children: ReactNode }) {
  const { user: tgUser, tg } = useTelegram();
  const { setUser, setLoading, isLoading } = useStore();

  useEffect(() => {
    async function syncUser() {
      if (!tgUser) {
        // Fallback for development if not in Telegram
        if (process.env.NODE_ENV === 'development') {
          setLoading(false);
        }
        return;
      }

      try {
        const dbUser = await userService.syncTelegramUser(tgUser);
        if (dbUser) {
          setUser(dbUser);
        }
      } catch (error) {
        console.error("Auth sync error:", error);
      } finally {
        setLoading(false);
      }
    }

    syncUser();
  }, [tgUser, setUser, setLoading]);

  return <>{children}</>;
}
