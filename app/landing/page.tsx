"use client";

import { motion } from "framer-motion";
import { Sparkles, Brain, Zap, Target, ShieldCheck, ArrowRight, MessageSquare, Globe } from "lucide-react";
import Link from "next/link";
import PremiumButton from "@/components/ui/PremiumButton";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Immersive Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-primary/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-500/10 rounded-full blur-[100px] animate-pulse delay-1000" />
      </div>

      <nav className="relative z-10 p-6 flex justify-between items-center max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 relative">
            <img src="/parvoz_logo.png" alt="PARVOZ Logo" className="w-full h-full object-contain" />
          </div>
          <span className="text-2xl font-bold tracking-tighter">PARVOZ</span>
        </div>
        <Link href="https://t.me/parvoznuqtasi_bot" target="_blank">
          <PremiumButton variant="secondary" className="px-6 py-2 h-auto text-sm">
            Tizimga Kirish
          </PremiumButton>
        </Link>
      </nav>

      <main className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest">
              <Sparkles size={14} />
              AI bilan ishlovchi Intizom Operatsion Tizimi
            </div>
            <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-tight text-gradient">
              Intizom bilan <br /> marrani zabt et.
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
              Parvoz sizga fokusni tiklashga, dopaminga qaramlikni yo'qotishga va AI yordamida mustahkam intizom shakllantirishga yordam beradi.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="https://t.me/parvoznuqtasi_bot" target="_blank">
                <PremiumButton className="px-10 py-6 text-lg group">
                  Bepul Boshlash
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </PremiumButton>
              </Link>
              <Link href="#features">
                <button className="px-10 py-6 rounded-2xl border border-white/10 text-lg hover:bg-white/5 transition-all">
                  Tizim qanday ishlaydi?
                </button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotateY: -10 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1 }}
            className="hidden lg:block relative"
          >
            <div className="glass rounded-[3rem] p-4 border-white/10 shadow-2xl relative">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl" />
              <img 
                src="https://framerusercontent.com/images/kF9s8XpYvYq5e0U6SjA8XwO8k.png" 
                alt="PARVOZ App Preview" 
                className="rounded-[2.5rem] shadow-inner-white"
              />
            </div>
            
            {/* AI Insight Mock Card */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -bottom-6 -left-10 glass p-6 rounded-3xl border-primary/20 shadow-lg max-w-[240px]"
            >
              <div className="flex items-center gap-3 mb-3">
                <Brain className="text-primary" size={20} />
                <span className="text-[10px] font-bold uppercase text-primary">AI Coach</span>
              </div>
              <p className="text-xs font-medium leading-relaxed">
                "Sizning eng mahsuldor vaqtingiz - 10:00 da. Shu vaqtda fokus qiling."
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* Feature Grid */}
        <div id="features" className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-40">
          {[
            { icon: Zap, title: "Chuqur Fokus", desc: "Mukammal Zen muhitiga ega premium Pomodoro tizimi." },
            { icon: Brain, title: "AI Murabbiy", desc: "Haqiqiy xatti-harakatlaringizga asoslangan shaxsiy maslahatlar." },
            { icon: Target, title: "Intizom Balli", desc: "Jonli tajriba kuzatuvi va o'sishni rag'batlantiruvchi reyting tizimi." },
          ].map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="glass p-8 rounded-[2.5rem] border-white/5 hover:border-primary/20 transition-all group"
            >
              <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-primary group-hover:scale-110 transition-transform mb-6">
                <f.icon size={28} />
              </div>
              <h3 className="text-2xl font-bold mb-3 tracking-tight">{f.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {f.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </main>

      <footer className="relative z-10 border-t border-white/5 p-12 text-center text-muted-foreground text-sm">
        <p>&copy; 2026 PARVOZ Elite Platform. Barcha huquqlar himoyalangan.</p>
        <div className="flex justify-center gap-6 mt-4">
          <Link href="#" className="hover:text-white transition-colors">Telegram</Link>
          <Link href="#" className="hover:text-white transition-colors">Instagram</Link>
          <Link href="#" className="hover:text-white transition-colors">LinkedIn</Link>
        </div>
      </footer>
    </div>
  );
}
