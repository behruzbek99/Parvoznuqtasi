"use client";

import FocusChart from "@/features/stats/FocusChart";
import { motion } from "framer-motion";
import { BarChart3, TrendingUp, Calendar, Zap, Target } from "lucide-react";
import { useStore } from "@/lib/store";
import { useEffect, useState } from "react";
import { statsService } from "@/services/stats.service";

const defaultStats = [
  { label: "Total Focus", value: "2,450", unit: "min", icon: Calendar, color: "text-blue-400" },
  { label: "Avg. Session", value: "38", unit: "min", icon: Target, color: "text-emerald-400" },
  { label: "Daily Goal", value: "85", unit: "%", icon: TrendingUp, color: "text-purple-400" },
  { label: "Consistency", value: "12", unit: "days", icon: Zap, color: "text-orange-400" },
];

export default function StatsPage() {
  const { user } = useStore();
  const [chartData, setChartData] = useState<{day: string, focus: number}[]>([]);

  useEffect(() => {
    async function loadStats() {
      if (!user) return;
      const { data } = await statsService.getWeeklyFocus(user.id);
      if (data) {
        const formatted = data.map(d => ({
          day: new Date(d.stats_date).toLocaleDateString('uz-UZ', { weekday: 'short' }),
          focus: d.total_focus_time
        }));
        setChartData(formatted);
      }
    }
    loadStats();
  }, [user]);

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto space-y-12 pb-24">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-bold text-gradient">Performance Analytics</h1>
          <p className="text-muted-foreground text-sm font-medium">Visualize your growth and discipline trends across sessions.</p>
        </div>
        <div className="glass px-6 py-4 rounded-[2rem] flex items-center gap-6">
          <div>
            <p className="text-[10px] uppercase font-bold text-muted-foreground mb-1">Rank Progress</p>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold">ELITE II</span>
              <div className="w-32 h-1.5 bg-white/5 rounded-full overflow-hidden">
                <div className="bg-primary h-full w-[72%]" />
              </div>
              <span className="text-[10px] font-bold text-primary">72%</span>
            </div>
          </div>
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary border border-primary/20">
            <TrendingUp size={20} />
          </div>
        </div>
      </header>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {defaultStats.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            className="glass p-6 rounded-3xl group hover:border-primary/50 transition-all"
          >
            <stat.icon className={`${stat.color} mb-4 group-hover:scale-110 transition-transform`} size={24} />
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{stat.label}</p>
            <h2 className="text-2xl font-bold mt-1">
              {stat.value}
              <span className="text-xs ml-1 text-muted-foreground font-normal">{stat.unit}</span>
            </h2>
          </motion.div>
        ))}
      </div>

      <FocusChart data={chartData} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-12">
        <div className="glass p-8 rounded-3xl">
          <h3 className="font-bold mb-6">Weekly Highlights</h3>
          <ul className="space-y-4">
            <li className="flex gap-4 items-start">
              <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-500 shrink-0">
                <TrendingUp size={16} />
              </div>
              <p className="text-sm text-muted-foreground">Focus time increased by <span className="text-white font-bold">12%</span> compared to last week.</p>
            </li>
            <li className="flex gap-4 items-start">
              <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-500 shrink-0">
                <BarChart3 size={16} />
              </div>
              <p className="text-sm text-muted-foreground">Most productive day was <span className="text-white font-bold">Thursday</span> with 5 hours of deep work.</p>
            </li>
          </ul>
        </div>

        <div className="glass p-8 rounded-3xl">
          <h3 className="font-bold mb-4">Improvement Areas</h3>
          <p className="text-sm text-muted-foreground mb-6">AI analysis suggests focusing on these areas to reach Elite rank:</p>
          <div className="space-y-3">
            <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
              <div className="bg-primary h-full w-[65%]" />
            </div>
            <div className="flex justify-between text-[10px] uppercase font-bold text-muted-foreground">
              <span>Morning Consistency</span>
              <span className="text-white">65%</span>
            </div>
            
            <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden mt-4">
              <div className="bg-orange-400 h-full w-[40%]" />
            </div>
            <div className="flex justify-between text-[10px] uppercase font-bold text-muted-foreground">
              <span>Break Management</span>
              <span className="text-white">40%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
