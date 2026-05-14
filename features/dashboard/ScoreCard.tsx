"use client";

import { motion } from "framer-motion";
import { TrendingUp, ShieldCheck, Zap } from "lucide-react";

interface ScoreCardProps {
  score: number;
  streak: number;
  todayFocus: number;
}

export default function ScoreCard({ score, streak, todayFocus }: ScoreCardProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {/* Discipline Score */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-3xl p-6 relative overflow-hidden group"
      >
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
          <ShieldCheck size={120} className="text-primary" />
        </div>
        <div className="relative z-10">
          <p className="text-muted-foreground text-sm font-medium mb-1 uppercase tracking-widest">Intizom Balli</p>
          <div className="flex items-end gap-2">
            <h2 className="text-5xl font-bold text-gradient">{score}</h2>
            <span className="text-primary text-sm font-bold mb-2">/ 100</span>
          </div>
          <div className="mt-4 flex items-center gap-2 text-emerald-400 text-xs font-semibold">
            <TrendingUp size={14} />
            <span>O'sish kuzatilmoqda</span>
          </div>
        </div>
      </motion.div>

      {/* Current Streak */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass rounded-3xl p-6 relative overflow-hidden group"
      >
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
          <Zap size={120} className="text-orange-400" />
        </div>
        <div className="relative z-10">
          <p className="text-muted-foreground text-sm font-medium mb-1 uppercase tracking-widest">Davomiylik (Streak)</p>
          <div className="flex items-end gap-2">
            <h2 className="text-5xl font-bold text-gradient">{streak}</h2>
            <span className="text-orange-400 text-sm font-bold mb-2">Kun</span>
          </div>
          <p className="mt-4 text-muted-foreground text-xs">Zanjirni uzmang. Oldinga!</p>
        </div>
      </motion.div>

      {/* Today's Focus */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass rounded-3xl p-6 relative overflow-hidden group"
      >
        <div className="relative z-10 text-center flex flex-col items-center justify-center h-full">
          <p className="text-muted-foreground text-sm font-medium mb-4 uppercase tracking-widest w-full text-left">Bugungi Fokus</p>
          <div className="relative w-32 h-32 flex items-center justify-center">
            <svg className="w-full h-full -rotate-90">
              <circle
                cx="64"
                cy="64"
                r="58"
                fill="transparent"
                stroke="currentColor"
                strokeWidth="8"
                className="text-white/5"
              />
              <motion.circle
                cx="64"
                cy="64"
                r="58"
                fill="transparent"
                stroke="currentColor"
                strokeWidth="8"
                strokeDasharray="364.4"
                strokeDashoffset={364.4 * (1 - todayFocus / 300)}
                strokeLinecap="round"
                className="text-primary drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]"
                initial={{ strokeDashoffset: 364.4 }}
                animate={{ strokeDashoffset: 364.4 * (1 - todayFocus / 300) }}
                transition={{ duration: 1.5, ease: "easeOut" }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-bold">{todayFocus}m</span>
              <span className="text-[10px] text-muted-foreground uppercase">Maqsad: 300m</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
