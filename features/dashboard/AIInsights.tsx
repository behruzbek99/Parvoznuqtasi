"use client";

import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";

const insights = [
  {
    type: "analysis",
    content: "Sizning mahsuldorligingiz 10:00 dan 13:00 gacha eng yuqori bo'ladi. Shu vaqtda muhim ishlarni bajaring.",
  },
  {
    type: "habit",
    content: "Kechki 21:00 dan keyin ijtimoiy tarmoqlardan foydalanish 15% ga oshdi. Miya dam olishi uchun gadjetlardan uzoqlashing.",
  }
];

export default function AIInsights() {
  return (
    <div className="space-y-4 mt-8">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold flex items-center gap-2">
          <Sparkles className="text-primary w-5 h-5" />
          AI Tahlillari
        </h3>
        <button className="text-primary text-sm font-medium flex items-center gap-1 hover:underline">
          Barchasi <ArrowRight size={14} />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {insights.map((insight, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 + idx * 0.1 }}
            className="glass p-5 rounded-2xl flex gap-4 items-start"
          >
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
              <Sparkles className="text-primary w-5 h-5" />
            </div>
            <div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                <span className="text-white font-medium mr-1">
                  {insight.type === "analysis" ? "Fokus qonuniyati:" : "Odat xavfi:"}
                </span>
                {insight.content}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
