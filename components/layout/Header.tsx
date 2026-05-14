"use client";

import Image from "next/image";
import { User } from "lucide-react";
import { useStore } from "@/lib/store";

export function Header() {
  const { user } = useStore();

  return (
    <header className="fixed top-0 left-0 right-0 lg:left-64 h-16 glass z-40 border-b border-white/5 flex items-center justify-between px-6">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 relative">
          <Image 
            src="/parvoz_logo_icon_1778582558558.png" 
            alt="PARVOZ Logo" 
            fill
            className="object-contain"
          />
        </div>
        <span className="text-xl font-black tracking-widest text-white">PARVOZ</span>
      </div>

      <div className="flex items-center gap-4">
        <div className="text-right hidden sm:block">
          <p className="text-xs font-bold text-white/90">{user?.full_name || 'Qahramon'}</p>
          <div className="flex items-center gap-1 justify-end">
             <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
             <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-tighter">Online</p>
          </div>
        </div>
        <div className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden">
          {user?.avatar_url ? (
            <Image src={user.avatar_url} alt="Profile" width={36} height={36} />
          ) : (
            <User size={18} className="text-white/40" />
          )}
        </div>
      </div>
    </header>
  );
}
