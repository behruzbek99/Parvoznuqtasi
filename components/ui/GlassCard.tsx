"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { motion, HTMLMotionProps } from "framer-motion";

interface GlassCardProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  className?: string;
  glowColor?: string;
}

export default function GlassCard({ 
  children, 
  className, 
  glowColor = "rgba(59, 130, 246, 0.1)",
  ...props 
}: GlassCardProps) {
  return (
    <motion.div
      className={cn(
        "relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-xl transition-colors duration-300",
        className
      )}
      style={{
        boxShadow: `0 8px 32px 0 ${glowColor}`,
      }}
      {...props}
    >
      <div className="absolute -inset-[100%] animate-[spin_10s_linear_infinite] opacity-10 bg-[conic-gradient(from_0deg,transparent_0deg,transparent_340deg,white_360deg)] pointer-events-none" />
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
}
