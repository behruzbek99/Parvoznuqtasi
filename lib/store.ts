import { create } from 'zustand';
import { User, FocusSession, DailyStats, FocusSessionType } from '@/types/database';

interface AppState {
  // Auth
  user: User | null;
  isLoading: boolean;
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  
  // Focus Timer Logic
  isTimerRunning: boolean;
  timeLeft: number;
  totalDuration: number;
  activeSessionType: FocusSessionType;
  lastSessionId: string | null;
  setTimerRunning: (running: boolean) => void;
  setTimeLeft: (time: number) => void;
  setTotalDuration: (duration: number) => void;
  setActiveSessionType: (type: FocusSessionType) => void;
  setLastSessionId: (id: string | null) => void;

  // Real-time Stats
  dailyStats: DailyStats | null;
  recentSessions: FocusSession[];
  setDailyStats: (stats: DailyStats | null) => void;
  setRecentSessions: (sessions: FocusSession[]) => void;
  
  // UX State
  zenMode: boolean;
  setZenMode: (zen: boolean) => void;
}

export const useStore = create<AppState>((set) => ({
  user: null,
  isLoading: true,
  setUser: (user) => set({ user, isLoading: false }),
  setLoading: (loading) => set({ isLoading: loading }),
  
  isTimerRunning: false,
  timeLeft: 25 * 60,
  totalDuration: 25 * 60,
  activeSessionType: 'pomodoro',
  lastSessionId: null,
  setTimerRunning: (running) => set({ isTimerRunning: running }),
  setTimeLeft: (time) => set({ timeLeft: time }),
  setTotalDuration: (duration) => set({ totalDuration: duration }),
  setActiveSessionType: (type) => set({ activeSessionType: type }),
  setLastSessionId: (id) => set({ lastSessionId: id }),

  dailyStats: null,
  recentSessions: [],
  setDailyStats: (stats) => set({ dailyStats: stats }),
  setRecentSessions: (sessions) => set({ recentSessions: sessions }),

  zenMode: false,
  setZenMode: (zen) => set({ zenMode: zen }),
}));
