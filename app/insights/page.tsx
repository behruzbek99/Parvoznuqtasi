"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Brain, Zap, Target, MessageCircle, ArrowRight, Send, MessageSquare } from "lucide-react";
import { useState } from "react";
import { aiService } from "@/services/ai.service";
import { useStore } from "@/lib/store";
import { toast } from "sonner";
import GlassCard from "@/components/ui/GlassCard";
import PremiumButton from "@/components/ui/PremiumButton";

const focusBehaviorData = [
  { label: "Diqqat darajasi", value: 78, icon: Brain, color: "text-blue-400" },
  { label: "Intizom barqarorligi", value: 65, icon: Target, color: "text-emerald-400" },
  { label: "Chalg'ish ko'rsatkichi", value: 24, icon: Zap, color: "text-orange-400" },
];

const insights = [
  {
    title: "Diqqat cho'qqisi aniqlandi",
    content: "Sizning eng mahsuldor vaqtingiz soat 10:00 dan 13:00 gacha. Bu vaqtga eng qiyin vazifalarni rejalashtiring.",
    type: "positive",
  },
  {
    title: "Kechki chalg'ishlar",
    content: "Soat 21:00 dan keyin telefon ishlatish miqdori 20% ga oshgan. Bu uyqu sifatiga va ertangi intizomga ta'sir qiladi.",
    type: "warning",
  },
  {
    title: "Tavsiya",
    content: "Har 50 daqiqalik fokus sessiyasidan so'ng 10 daqiqa ekranlardan uzoqlashish diqqatni 15% ga oshiradi.",
    type: "tip",
  }
];

export default function AIInsightsPage() {
  const { user } = useStore();
  const [query, setQuery] = useState("");
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [isAsking, setIsAsking] = useState(false);

  const askCoach = async () => {
    if (!query.trim() || !user) return;
    setIsAsking(true);
    setAiResponse(null);
    try {
      const response = await aiService.generateCoachAdvice(user, []); // Simple mode
      setAiResponse(response);
    } catch (err) {
      toast.error("Coach bilan bog'lanib bo'lmadi.");
    } finally {
      setIsAsking(false);
    }
  };

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto space-y-10 pb-24">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-primary mb-2">
            <Sparkles size={18} />
            <span className="text-xs font-bold uppercase tracking-[0.2em]">AI Performance Coach</span>
          </div>
          <h1 className="text-4xl font-bold text-gradient">AI Insights</h1>
          <p className="text-muted-foreground mt-1">Sizning xulq-atvoringiz tahlili va intizom bo'yicha tavsiyalar.</p>
        </div>
        <PremiumButton variant="secondary" className="h-12 border-primary/20">
          Hisobotni yangilash
        </PremiumButton>
      </div>

      {/* Interactive Coach */}
      <section className="glass p-8 rounded-[2rem] border-primary/20 shadow-lg shadow-primary/5">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
            <MessageSquare size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-bold">Ask your AI Coach</h2>
            <p className="text-muted-foreground text-sm">Get personalized discipline strategies.</p>
          </div>
        </div>

        <div className="space-y-6">
          <AnimatePresence>
            {aiResponse && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-6 rounded-3xl bg-primary/5 border border-primary/10 text-sm leading-relaxed text-white/90"
              >
                <div className="flex items-center gap-2 mb-3 text-primary font-bold uppercase text-[10px] tracking-widest">
                  <Sparkles size={12} />
                  Coach Response
                </div>
                {aiResponse}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="relative">
            <input 
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="How can I improve my focus today?"
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-6 pr-14 text-sm focus:outline-none focus:border-primary/50 transition-all"
              onKeyDown={(e) => e.key === 'Enter' && askCoach()}
            />
            <button 
              onClick={askCoach}
              disabled={isAsking}
              className="absolute right-2 top-2 w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white hover:bg-primary/80 transition-all disabled:opacity-50"
            >
              {isAsking ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <Send size={18} />}
            </button>
          </div>
        </div>
      </section>

      {/* Main Analysis Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {focusBehaviorData.map((stat, idx) => (
          <GlassCard key={idx} className="p-6">
            <div className={`p-3 rounded-2xl bg-white/5 w-fit mb-4 ${stat.color}`}>
              <stat.icon size={24} />
            </div>
            <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">{stat.label}</p>
            <div className="flex items-end gap-2">
              <h2 className="text-4xl font-bold">{stat.value}%</h2>
              <div className="mb-2 w-full max-w-[100px] h-1.5 bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${stat.value}%` }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className={`h-full ${stat.color.replace('text-', 'bg-')}`}
                />
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Detailed Insights Feed */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2 mb-6">
            <MessageCircle className="text-primary" size={20} />
            Coach Feed
          </h3>
          {insights.map((insight, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-6 rounded-3xl relative overflow-hidden group hover:border-primary/20 transition-colors"
            >
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <Sparkles size={100} />
              </div>
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-2 h-2 rounded-full ${
                    insight.type === 'positive' ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]' : 
                    insight.type === 'warning' ? 'bg-orange-400 shadow-[0_0_8px_rgba(251,146,60,0.5)]' : 
                    'bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.5)]'
                  }`} />
                  <span className="text-sm font-bold uppercase tracking-widest opacity-80">{insight.title}</span>
                </div>
                <p className="text-muted-foreground leading-relaxed">{insight.content}</p>
                <div className="mt-4 flex justify-end">
                  <button className="text-xs text-primary font-bold flex items-center gap-1 hover:underline">
                    Batafsil tahlil <ArrowRight size={12} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Action Table / Improvement Path */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold flex items-center gap-2 mb-4">
            <Target className="text-primary" size={20} />
            Keyingi qadamlar
          </h3>
          <div className="glass p-8 rounded-[2.5rem] bg-gradient-to-br from-primary/10 to-transparent flex flex-col gap-6">
            <div className="space-y-3">
              <p className="text-sm font-bold text-white/50 uppercase">Hozirgi profil</p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold">DISCIPLINE 4.0</span>
                <span className="text-xs bg-primary/20 text-primary px-3 py-1 rounded-full font-bold">LEVEL 12</span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 group cursor-pointer hover:bg-white/10 transition-colors">
                <p className="text-xs text-muted-foreground mb-1 uppercase font-bold">Tavsiya etilgan sessiya</p>
                <p className="font-bold">50 min Deep Focus</p>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 group cursor-pointer hover:bg-white/10 transition-colors">
                <p className="text-xs text-muted-foreground mb-1 uppercase font-bold">Bugungi jurnal</p>
                <p className="font-bold">Muvaffaqiyatlarni yozish</p>
              </div>
            </div>

            <PremiumButton className="w-full">
              Hozir Fokusni boshlash
            </PremiumButton>
          </div>
        </div>
      </div>
    </div>
  );
}
