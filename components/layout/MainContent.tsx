"use client";

import { useStore } from "@/lib/store";
import { motion } from "framer-motion";
import { AuthProvider } from "@/components/auth/AuthProvider";
import MobileNav from "@/components/layout/MobileNav";
import { Toaster } from "sonner";
import Image from "next/image";

export function MainContent({ children }: { children: React.ReactNode }) {
  const { isLoading } = useStore();

  if (isLoading) {
    return (
      <div className="fixed inset-0 flex flex-col items-center justify-center bg-background z-[100]">
        <motion.div
           initial={{ opacity: 0, scale: 0.8 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 0.8, ease: "easeOut" }}
           className="relative"
        >
          <div className="w-24 h-24 relative mb-6">
            <Image 
              src="/parvoz_logo_icon_1778582558558.png" 
              alt="PARVOZ Logo" 
              fill
              className="object-contain animate-pulse-slow"
            />
          </div>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-4xl font-black tracking-[0.2em] text-white"
        >
          PARVOZ
        </motion.h1>
        <motion.div 
          className="mt-8 w-12 h-[2px] bg-primary/30 overflow-hidden"
          initial={{ width: 0 }}
          animate={{ width: 48 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <motion.div 
            className="w-full h-full bg-primary"
            animate={{ x: [-48, 48] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          />
        </motion.div>
      </div>
    );
  }

  return (
    <AuthProvider>
      <main className="pb-24 lg:pb-0 lg:pl-64 min-h-screen">
        {children}
      </main>
      <MobileNav />
      <Toaster position="top-center" theme="dark" closeButton />
    </AuthProvider>
  );
}
