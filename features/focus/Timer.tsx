"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, RotateCcw, CheckCircle2, Moon, Sun, Coffee } from "lucide-react";
import { formatTime } from "@/lib/utils";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { focusService } from "@/services/focus.service";
import { statsService } from "@/services/stats.service";
import { userService } from "@/services/user.service";
import { calculateDisciplineDelta } from "@/utils/discipline";

const modes = [
  { id: "pomodoro", label: "Focus", time: 25 * 60, icon: Sun, color: "text-primary", glow: "shadow-primary/50" },
  { id: "short_break", label: "Break", time: 5 * 60, icon: Coffee, color: "text-emerald-400", glow: "shadow-emerald-400/50" },
  { id: "long_break", label: "Deep Break", time: 15 * 60, icon: Moon, color: "text-indigo-400", glow: "shadow-indigo-400/50" },
];

export default function Timer() {
  const { 
    user,
    isTimerRunning, setTimerRunning, 
    timeLeft, setTimeLeft,
    activeSessionType, setActiveSessionType,
    lastSessionId, setLastSessionId
  } = useStore();
  
  const [activeMode, setActiveMode] = useState(modes[0]);
  const [progress, setProgress] = useState(100);

  const toggleTimer = async () => {
    if (!user) return;

    if (!isTimerRunning) {
      // Starting session
      const { data, error } = await focusService.startSession(
        user.id, 
        activeMode.id as any, 
        activeMode.time / 60
      );
      if (data) setLastSessionId(data.id);
      setTimerRunning(true);
    } else {
      // Pausing
      setTimerRunning(false);
    }
  };

  const completeSession = useCallback(async () => {
    if (!user || !lastSessionId) return;

    setTimerRunning(false);
    const { error } = await focusService.endSession(lastSessionId, 'completed');
    
    if (!error) {
      // Update stats and score
      const delta = calculateDisciplineDelta(
        activeMode.id === 'pomodoro' ? 'POMODORO_COMPLETE' : 'SHORT_BREAK_COMPLETE',
        user.streak_count
      );
      await userService.updateScore(user.id, delta);
      await statsService.updateDailyStats(user.id, activeMode.time / 60, true);
      
      // Reset
      setTimeLeft(activeMode.time);
      setLastSessionId(null);
      alert("Session Completed! Focus points gained.");
    }
  }, [user, lastSessionId, activeMode, setTimerRunning, setTimeLeft, setLastSessionId]);

  const resetTimer = useCallback(() => {
    if (isTimerRunning && lastSessionId) {
      focusService.endSession(lastSessionId, 'interrupted');
    }
    setTimerRunning(false);
    setTimeLeft(activeMode.time);
    setProgress(100);
    setLastSessionId(null);
  }, [activeMode, isTimerRunning, lastSessionId, setTimerRunning, setTimeLeft, setLastSessionId]);

  useEffect(() => {
    resetTimer();
  }, [activeMode, resetTimer]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTimerRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(timeLeft - 1);
        setProgress((timeLeft - 1) / activeMode.time * 100);
      }, 1000);
    } else if (timeLeft === 0) {
      completeSession();
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timeLeft, activeMode, completeSession]);

  return (
    <div className="flex flex-col items-center justify-center space-y-8 py-12">
      {/* Mode Selector */}
      <div className="flex p-1 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md">
        {modes.map((mode) => (
          <button
            key={mode.id}
            onClick={() => setActiveMode(mode)}
            className={cn(
              "px-6 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 flex items-center gap-2",
              activeMode.id === mode.id 
                ? "bg-white/10 text-white shadow-xl" 
                : "text-muted-foreground hover:text-white"
            )}
          >
            <mode.icon size={16} className={activeMode.id === mode.id ? mode.color : ""} />
            {mode.label}
          </button>
        ))}
      </div>

      {/* Timer Display */}
      <div className="relative w-80 h-80 flex items-center justify-center">
        {/* Animated Background Glow */}
        <AnimatePresence>
          {isTimerRunning && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1.2, opacity: 0.2 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className={cn("absolute inset-0 rounded-full blur-[60px]", activeMode.id === 'pomodoro' ? 'bg-primary' : 'bg-emerald-400')}
            />
          )}
        </AnimatePresence>

        {/* Animated Progress Ring */}
        <svg className="absolute w-full h-full -rotate-90">
          <circle
            cx="160"
            cy="160"
            r="140"
            fill="transparent"
            stroke="currentColor"
            strokeWidth="12"
            className="text-white/5"
          />
          <motion.circle
            cx="160"
            cy="160"
            r="140"
            fill="transparent"
            stroke="currentColor"
            strokeWidth="12"
            strokeDasharray="879.6"
            strokeDashoffset={879.6 * (1 - progress / 100)}
            strokeLinecap="round"
            className={cn(activeMode.color, "drop-shadow-[0_0_15px_rgba(59,130,246,0.3)] transition-all duration-1000 linear")}
          />
        </svg>

        <div className="text-center relative z-10">
          <motion.h1 
            key={timeLeft}
            initial={{ scale: 0.95, opacity: 0.8 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-7xl font-bold tracking-tighter tabular-nums text-gradient"
          >
            {formatTime(timeLeft)}
          </motion.h1>
          <p className="text-muted-foreground uppercase tracking-[0.2em] text-xs font-semibold mt-2">
            Remaining Time
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-6">
        <button 
          onClick={resetTimer}
          className="p-4 rounded-2xl bg-white/5 border border-white/10 text-muted-foreground hover:text-white transition-all active:scale-95"
        >
          <RotateCcw size={24} />
        </button>
        
        <button 
          onClick={toggleTimer}
          className={cn(
            "w-20 h-20 rounded-3xl flex items-center justify-center transition-all active:scale-90 shadow-2xl",
            isTimerRunning ? "bg-white/10 text-white" : "bg-primary text-white"
          )}
        >
          {isTimerRunning ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="ml-1" />}
        </button>

        <button 
          className="p-4 rounded-2xl bg-white/5 border border-white/10 text-muted-foreground hover:text-white transition-all active:scale-95"
          onClick={() => {/* Mark as completed manually or skip */}}
        >
          <CheckCircle2 size={24} />
        </button>
      </div>

      <div className="w-full max-w-sm glass p-6 rounded-3xl mt-8">
        <h4 className="font-bold flex items-center gap-2 mb-4">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          Focus Statistics
        </h4>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white/5 rounded-2xl p-4">
            <p className="text-[10px] uppercase text-muted-foreground font-bold mb-1">Today</p>
            <p className="text-xl font-bold">120m</p>
          </div>
          <div className="bg-white/5 rounded-2xl p-4">
            <p className="text-[10px] uppercase text-muted-foreground font-bold mb-1">Total</p>
            <p className="text-xl font-bold">48h</p>
          </div>
        </div>
      </div>
    </div>
  );
}
