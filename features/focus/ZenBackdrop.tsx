"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "@/lib/store";

export default function ZenBackdrop() {
  const { isTimerRunning, activeSessionType } = useStore();

  return (
    <AnimatePresence>
      {isTimerRunning && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
          className="fixed inset-0 -z-20 pointer-events-none"
        >
          {/* Deep Ambient Gradients */}
          <div className="absolute inset-0 bg-background" />
          
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className={`absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full blur-[120px] ${
              activeSessionType === 'pomodoro' ? 'bg-primary/20' : 'bg-emerald-500/10'
            }`}
          />

          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
            className={`absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full blur-[100px] ${
              activeSessionType === 'pomodoro' ? 'bg-indigo-500/10' : 'bg-blue-400/10'
            }`}
          />
          
          {/* Vignette */}
          <div className="absolute inset-0 bg-radial-vignette opacity-60" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
