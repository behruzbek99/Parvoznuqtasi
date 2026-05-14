"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion } from "framer-motion";
import { BookOpen, Target, AlertCircle, MessageSquare, Send } from "lucide-react";
import { useStore } from "@/lib/store";
import { journalService } from "@/services/journal.service";
import { userService } from "@/services/user.service";
import { calculateDisciplineDelta } from "@/utils/discipline";

const journalSchema = z.object({
  goals: z.string().min(3, "Please enter your goals"),
  distractions: z.string().min(3, "Please note any distractions"),
  reflection: z.string().min(5, "Share your reflection for today"),
});

type JournalValues = z.infer<typeof journalSchema>;

export default function JournalForm() {
  const { user } = useStore();
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<JournalValues>({
    resolver: zodResolver(journalSchema),
  });

  const onSubmit = async (data: JournalValues) => {
    if (!user) return;

    const { error } = await journalService.saveEntry(
      user.id,
      data.goals,
      data.distractions,
      data.reflection
    );

    if (!error) {
      const delta = calculateDisciplineDelta('JOURNAL_COMPLETE', user.streak_count);
      await userService.updateScore(user.id, delta);
      alert("Journal saved! discipline score increased.");
      reset();
    } else {
      alert("Error saving journal. Please try again.");
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-3xl mx-auto py-12 px-6 pb-32"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20 shadow-lg shadow-primary/5">
            <BookOpen size={28} />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-gradient">Daily Journal</h1>
            <p className="text-muted-foreground font-medium">Reflect on your growth. Build legacy.</p>
          </div>
        </div>
        <div className="flex items-center gap-3 glass px-4 py-2 rounded-2xl">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400">Score Impact: +10 XP</span>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Goals */}
        <div className="space-y-2">
          <label className="text-sm font-bold flex items-center gap-2 text-muted-foreground uppercase tracking-widest">
            <Target size={14} className="text-primary" />
            Main Goals for Today
          </label>
          <textarea
            {...register("goals")}
            placeholder="What are you trying to achieve?"
            className="w-full h-32 glass rounded-2xl p-4 focus:ring-2 focus:ring-primary outline-none resize-none transition-all placeholder:text-white/20"
          />
          {errors.goals && <p className="text-xs text-destructive mt-1">{errors.goals.message}</p>}
        </div>

        {/* Distractions */}
        <div className="space-y-2">
          <label className="text-sm font-bold flex items-center gap-2 text-muted-foreground uppercase tracking-widest">
            <AlertCircle size={14} className="text-orange-400" />
            Identify Distractions
          </label>
          <textarea
            {...register("distractions")}
            placeholder="What distracted you most today?"
            className="w-full h-24 glass rounded-2xl p-4 focus:ring-2 focus:ring-orange-400/50 outline-none resize-none transition-all placeholder:text-white/20"
          />
          {errors.distractions && <p className="text-xs text-destructive mt-1">{errors.distractions.message}</p>}
        </div>

        {/* Reflection */}
        <div className="space-y-2">
          <label className="text-sm font-bold flex items-center gap-2 text-muted-foreground uppercase tracking-widest">
            <MessageSquare size={14} className="text-emerald-400" />
            Deep Reflection
          </label>
          <textarea
            {...register("reflection")}
            placeholder="How do you feel about your discipline today?"
            className="w-full h-40 glass rounded-2xl p-4 focus:ring-2 focus:ring-emerald-400/50 outline-none resize-none transition-all placeholder:text-white/20"
          />
          {errors.reflection && <p className="text-xs text-destructive mt-1">{errors.reflection.message}</p>}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-4 bg-primary text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-primary/90 transition-all active:scale-[0.98] shadow-lg shadow-primary/20 disabled:opacity-50"
        >
          {isSubmitting ? "Submitting..." : (
            <>
              Save Daily Entry
              <Send size={18} />
            </>
          )}
        </button>
      </form>
    </motion.div>
  );
}
