"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PremiumButton from "@/components/ui/PremiumButton";
import GlassCard from "@/components/ui/GlassCard";
import { ArrowRight, Check, Target, Zap, Shield, Telescope } from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";

const steps = [
  {
    title: "Xush kelibsiz",
    description: "Parvoz — bu sizning shaxsiy intizom va diqqatni jamlash tizimingiz. Biz bilan yuqori natijalarga erishing.",
    icon: Telescope,
    color: "text-blue-400",
  },
  {
    title: "Maqsadingiz nima?",
    description: "Sizning asosiy diqqat markazingiz qaysi sohada?",
    options: ["O'qish/Imtihonlar", "Ish/Loyihalar", "Shaxsiy rivojlanish", "Karyera"],
    icon: Target,
    color: "text-emerald-400",
  },
  {
    title: "To'siqlarni aniqlang",
    description: "Sizni diqqatingizni jamlashga nima xalaqit beradi?",
    options: ["Ijtimoiy tarmoqlar", "O'yinlar", "Keraksiz xabarnomalar", "Yomon uyqu"],
    icon: Shield,
    color: "text-orange-400",
  },
  {
    title: "Tayyormisiz?",
    description: "Intizom darajangizni 100 ga yetkazishga tayyor bo'ling. Parvozni boshlaymiz!",
    icon: Zap,
    color: "text-yellow-400",
  }
];

export default function OnboardingFlow() {
  const [currentStep, setCurrentStep] = useState(0);
  const [selections, setSelections] = useState<Record<number, string[]>>({});
  const router = useRouter();

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      router.push("/");
    }
  };

  const toggleOption = (option: string) => {
    const current = selections[currentStep] || [];
    if (current.includes(option)) {
      setSelections({ ...selections, [currentStep]: current.filter(o => o !== option) });
    } else {
      setSelections({ ...selections, [currentStep]: [...current, option] });
    }
  };

  const step = steps[currentStep];
  const Icon = step.icon;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-background relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/20 blur-[120px] rounded-full -z-10 animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-primary/10 blur-[100px] rounded-full -z-10" />

      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="w-full max-w-xl"
        >
          <div className="text-center mb-12">
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className="flex justify-center mb-6"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-primary/40 blur-2xl rounded-full" />
                <Image src="/logo.png" alt="Logo" width={80} height={80} className="relative z-10" />
              </div>
            </motion.div>
            <h1 className="text-4xl font-bold text-gradient mb-4">{step.title}</h1>
            <p className="text-muted-foreground text-lg leading-relaxed">{step.description}</p>
          </div>

          <GlassCard className="p-8 mb-8">
            <div className="flex flex-col gap-4">
              {step.options ? (
                <div className="grid grid-cols-1 gap-3">
                  {step.options.map((option) => (
                    <button
                      key={option}
                      onClick={() => toggleOption(option)}
                      className={`p-5 rounded-2xl border-2 transition-all text-left flex items-center justify-between group ${
                        selections[currentStep]?.includes(option)
                          ? "border-primary bg-primary/10 text-white"
                          : "border-white/5 bg-white/5 text-muted-foreground hover:border-white/20"
                      }`}
                    >
                      <span className="font-bold">{option}</span>
                      {selections[currentStep]?.includes(option) && <Check size={18} className="text-primary" />}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center py-8">
                  <div className={`p-6 rounded-3xl bg-white/5 mb-6 ${step.color}`}>
                    <Icon size={48} />
                  </div>
                  <div className="h-1 w-24 bg-gradient-to-r from-transparent via-primary to-transparent" />
                </div>
              )}
            </div>
          </GlassCard>

          <PremiumButton
            onClick={handleNext}
            className="w-full h-16 text-lg group"
          >
            {currentStep === steps.length - 1 ? "Boshlash" : "Keyingisi"}
            <ArrowRight className="transition-transform group-hover:translate-x-1" size={20} />
          </PremiumButton>

          {/* Progress Indicator */}
          <div className="mt-8 flex justify-center gap-2">
            {steps.map((_, i) => (
              <div
                key={i}
                className={`h-1.5 transition-all duration-300 rounded-full ${
                  i === currentStep ? "w-8 bg-primary" : "w-2 bg-white/10"
                }`}
              />
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
