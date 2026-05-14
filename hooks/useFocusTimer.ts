"use client";

import { useEffect, useCallback, useRef } from 'react';
import { useStore } from '@/lib/store';
import { focusService } from '@/services/focus.service';
import { statsService } from '@/services/stats.service';
import { userService } from '@/services/user.service';
import { calculateDisciplineDelta } from '@/utils/discipline';
import { toast } from 'sonner';

export function useFocusTimer() {
  const { 
    user, 
    isTimerRunning, setTimerRunning, 
    timeLeft, setTimeLeft,
    lastSessionId, setLastSessionId,
    activeSessionType
  } = useStore();

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number | null>(null);

  const endSession = useCallback(async (status: 'completed' | 'interrupted') => {
    if (!user || !lastSessionId) return;

    setTimerRunning(false);
    if (timerRef.current) clearInterval(timerRef.current);

    const { error } = await focusService.endSession(lastSessionId, status);
    
    if (!error && status === 'completed') {
      const delta = calculateDisciplineDelta(
        activeSessionType === 'pomodoro' ? 'POMODORO_COMPLETE' : 'SHORT_BREAK_COMPLETE',
        user.streak_count
      );
      await userService.updateScore(user.id, delta);
      await statsService.updateDailyStats(user.id, timeLeft / 60, true);
      
      toast.success("Focus sessiyasi muvaffaqiyatli yakunlandi!", {
        description: `+${delta} Intizom ballari qo'shildi.`,
      });
    } else if (status === 'interrupted') {
      toast.error("Sessiya to'xtatildi", {
        description: "Intizom ballari kamayishi mumkin.",
      });
    }

    setLastSessionId(null);
  }, [user, lastSessionId, activeSessionType, setTimerRunning, setLastSessionId, timeLeft]);

  const startTimer = useCallback(async (durationSeconds: number) => {
    if (!user) return;

    try {
      const { data, error } = await focusService.startSession(
        user.id, 
        activeSessionType, 
        durationSeconds / 60
      );
      
      if (error) throw error;
      
      setLastSessionId(data.id);
      setTimeLeft(durationSeconds);
      setTimerRunning(true);
      startTimeRef.current = Date.now();
      
      toast.info("Fokus boshlandi", {
        description: "Chalg'imaslikka harakat qiling.",
      });
    } catch (err) {
      toast.error("Xatolik yuz berdi", {
        description: "Sessiyani boshlab bo'lmadi.",
      });
    }
  }, [user, activeSessionType, setLastSessionId, setTimeLeft, setTimerRunning]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    const durationSeconds = activeSessionType === 'pomodoro' ? 25 * 60 : 5 * 60; // Simplified for logic check

    if (isTimerRunning && timeLeft > 0) {
      const startTime = Date.now() - (durationSeconds - timeLeft) * 1000;
      
      interval = setInterval(() => {
        const now = Date.now();
        const elapsed = Math.floor((now - startTime) / 1000);
        const newTimeLeft = Math.max(0, durationSeconds - elapsed);
        
        if (newTimeLeft <= 0) {
          endSession('completed');
          setTimeLeft(0);
          clearInterval(interval);
        } else {
          setTimeLeft(newTimeLeft);
        }
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerRunning, timeLeft === 0, activeSessionType, endSession, setTimeLeft]);

  return {
    startTimer,
    endSession,
    isTimerRunning,
    timeLeft,
  };
}
