"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Timer, BookOpen, BarChart3, User, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const navItems = [
  { href: "/", icon: Home, label: "Asosiy" },
  { href: "/focus", icon: Timer, label: "Fokus" },
  { href: "/journal", icon: BookOpen, label: "Kundalik" },
  { href: "/stats", icon: BarChart3, label: "Statistika" },
  { href: "/insights", icon: Sparkles, label: "Tahlil" },
];

export default function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 glass border-t border-white/10 px-6 py-4 lg:hidden">
      <div className="flex items-center justify-between max-w-lg mx-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative flex flex-col items-center justify-center gap-1 transition-colors duration-300",
                isActive ? "text-primary" : "text-muted-foreground hover:text-white"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="activeNav"
                  className="absolute -top-1 w-1 h-1 bg-primary rounded-full shadow-[0_0_10px_2px_rgba(59,130,246,0.5)]"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <Icon className={cn("w-6 h-6", isActive && "animate-pulse-slow")} />
              <span className="text-[10px] font-medium uppercase tracking-wider">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
