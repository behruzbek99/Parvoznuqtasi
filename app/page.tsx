"use client";

import ScoreCard from "@/features/dashboard/ScoreCard";
import AIInsights from "@/features/dashboard/AIInsights";
import { motion } from "framer-motion";
import { Timer, ArrowRight, Trophy, Target, History as HistoryIcon, MessageSquare } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useStore } from "@/lib/store";
import { useEffect } from "react";
import { statsService } from "@/services/stats.service";
import { focusService } from "@/services/focus.service";
import { feedbackService } from "@/services/feedback.service";
import { toast } from "sonner";

export default function Home() {
  const { user, dailyStats, recentSessions, setDailyStats, setRecentSessions } = useStore();

  useEffect(() => {
    async function loadDashboardData() {
      if (!user) return;

      const today = new Date().toISOString().split('T')[0];
      const { data: stats } = await statsService.getDailyStats(user.id, today);
      if (stats) setDailyStats(stats);

      const { data: sessions } = await focusService.getRecentSessions(user.id, 5);
      if (sessions) setRecentSessions(sessions);
    }

    loadDashboardData();
  }, [user, setDailyStats, setRecentSessions]);

  const handleFeedback = async () => {
    const feedback = prompt("Parvoz haqida fikringizni bildiring:");
    if (!feedback || !user) return;
    
    const { error } = await feedbackService.submitFeedback(user.id, 'general', feedback, 5);
    if (!error) {
      toast.success("Rahmat! Fikringiz qabul qilindi.");
    }
  };

  return (
    <div className="p-4 md:p-8 lg:p-12 max-w-7xl mx-auto space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="flex items-center gap-4">
          <Image src="/logo.png" alt="PARVOZ Logo" width={48} height={48} className="rounded-xl shadow-lg shadow-primary/20" />
          <div>
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-4xl md:text-6xl font-black tracking-tighter text-gradient leading-none"
            >
              PARVOZ
            </motion.h1>
            <p className="text-muted-foreground text-sm md:text-base font-medium mt-1">
              Xush kelibsiz. Bugun diqqatni jamlash vaqti.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="glass px-4 py-2 rounded-2xl flex items-center gap-2">
            <Trophy className="text-yellow-400 w-4 h-4" />
            <span className="text-xs font-bold font-mono">RANK: ELITE</span>
          </div>
        </div>
      </div>

      {/* Main Stats */}
      <ScoreCard 
        score={user?.discipline_score || 0} 
        streak={user?.streak_count || 0} 
        todayFocus={dailyStats?.total_focus_time || 0} 
      />

      {/* Quick Action */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Link 
          href="/focus"
          className="group relative block w-full overflow-hidden rounded-[2.5rem] p-1 shadow-2xl transition-transform active:scale-[0.98]"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-indigo-500 to-primary animate-pulse-slow group-hover:duration-500" />
          <div className="relative flex items-center justify-between rounded-[2.4rem] bg-background/90 px-8 py-10 backdrop-blur-xl">
            <div className="flex items-center gap-6">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-white shadow-[0_0_30px_-5px_rgba(59,130,246,0.5)]">
                <Timer size={32} />
              </div>
              <div className="text-left">
                <h2 className="text-2xl font-bold text-white">Deep Work-ni Boshlash</h2>
                <p className="text-muted-foreground text-sm">Keyingi 25 daqiqa davomida chalg'ituvchi omillarni yo'q qiling.</p>
              </div>
            </div>
            <div className="hidden sm:flex h-12 w-12 items-center justify-center rounded-full bg-white/5 text-white transition-transform group-hover:translate-x-2">
              <ArrowRight size={24} />
            </div>
          </div>
        </Link>
      </motion.div>

      {/* Daily Challenges or Today's Goals Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12 pb-12">
        <div className="glass p-8 rounded-[2rem]">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <HistoryIcon className="text-primary" />
            Oxirgi Sessiyalar
          </h3>
          <div className="space-y-4">
            {recentSessions.length > 0 ? recentSessions.map((session) => (
              <div key={session.id} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5">
                <div className="flex items-center gap-4">
                  <div className={`p-2 rounded-lg bg-white/5 ${session.session_type === 'pomodoro' ? 'text-primary' : 'text-emerald-400'}`}>
                    <Timer size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-bold uppercase">{session.session_type.replace('_', ' ')}</p>
                    <p className="text-[10px] text-muted-foreground">{new Date(session.started_at).toLocaleTimeString()}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">{session.duration_minutes}m</p>
                  <p className={`text-[10px] font-bold ${session.status === 'completed' ? 'text-emerald-400' : 'text-orange-400'}`}>
                    {session.status.toUpperCase()}
                  </p>
                </div>
              </div>
            )) : (
              <p className="text-center text-muted-foreground py-8">Sessiyalar topilmadi. Hozir boshlang!</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8">
          <AIInsights />
          
          <div className="glass p-8 rounded-[2rem] bg-gradient-to-br from-indigo-500/10 to-transparent">
            <h1 className="text-3xl font-bold tracking-tight">Xush kelibsiz, {user?.full_name?.split(' ')[0] || 'Qahramon'}!</h1>
            <p className="text-muted-foreground text-sm mb-4">Bugungi marshrut: Yuksalish sari.</p>
            <button 
              onClick={handleFeedback}
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all mb-6"
            >
              <MessageSquare size={18} />
            </button>
            <h3 className="text-xl font-bold mb-4">Muvaffaqiyat Zangori</h3>
            <p className="text-muted-foreground leading-relaxed italic">
              "Siz ikkita azobdan birini tanlashingiz kerak: Intizom azobi yoki Pushaymonlik azobi. 
              Farqi shundaki, intizomning og'irligi grammlarda o'lchanadi, pushaymonlikniki esa tonnalarda."
            </p>
            <Link href="/journal">
              <button className="mt-8 px-8 py-4 bg-white/10 hover:bg-white/20 transition-all rounded-xl font-bold text-sm w-full">
                Kunning Xulosasi (Journaling)
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
