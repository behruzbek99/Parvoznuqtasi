"use client";

import Timer from "@/features/focus/Timer";
import ZenBackdrop from "@/features/focus/ZenBackdrop";
import { motion } from "framer-motion";
import { Coffee, History, Settings } from "lucide-react";

export default function FocusPage() {
  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto min-h-screen flex flex-col relative z-10">
      <ZenBackdrop />
      <header className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gradient">Focus Lab</h1>
          <p className="text-muted-foreground text-sm">Design your environment, reclaim your time.</p>
        </div>
        <div className="flex gap-2">
          <button className="w-10 h-10 glass rounded-xl flex items-center justify-center text-muted-foreground hover:text-white transition-all">
            <History size={20} />
          </button>
          <button className="w-10 h-10 glass rounded-xl flex items-center justify-center text-muted-foreground hover:text-white transition-all">
            <Settings size={20} />
          </button>
        </div>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center">
        <Timer />
      </div>

      <footer className="mt-auto py-8">
        <div className="glass p-6 rounded-3xl flex items-center justify-between bg-primary/5">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center text-primary">
              <Coffee size={24} />
            </div>
            <div>
              <p className="text-sm font-bold text-white">Next suggested break</p>
              <p className="text-xs text-muted-foreground">After completing this session</p>
            </div>
          </div>
          <p className="text-sm font-mono font-bold text-primary">+5 XP</p>
        </div>
      </footer>
    </div>
  );
}
