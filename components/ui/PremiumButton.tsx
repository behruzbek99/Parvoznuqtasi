"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { motion, HTMLMotionProps } from "framer-motion";

interface PremiumButtonProps extends HTMLMotionProps<"button"> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  className?: string;
  glow?: boolean;
}

export default function PremiumButton({
  children,
  variant = "primary",
  className,
  glow = true,
  ...props
}: PremiumButtonProps) {
  const variants = {
    primary: "bg-primary text-white shadow-[0_0_20px_-5px_rgba(59,130,246,0.5)] hover:bg-primary/90",
    secondary: "bg-white/10 text-white backdrop-blur-md hover:bg-white/20 border border-white/10",
    outline: "bg-transparent border-2 border-primary text-primary hover:bg-primary/10",
    ghost: "bg-transparent text-muted-foreground hover:text-white transition-colors",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "relative flex items-center justify-center gap-2 rounded-2xl px-6 py-4 font-bold tracking-tight transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed",
        variants[variant],
        className
      )}
      {...props}
    >
      {glow && variant === "primary" && (
        <span className="absolute inset-0 rounded-2xl bg-white/20 opacity-0 transition-opacity group-hover:opacity-100" />
      )}
      {children}
    </motion.button>
  );
}
