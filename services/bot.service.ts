import { supabase } from '@/lib/supabase';
import { aiService } from './ai.service';
import { statsService } from './stats.service';

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_API = `https://api.telegram.org/bot${BOT_TOKEN}`;

export const botService = {
  async sendMessage(chatId: number, text: string, options: any = {}) {
    if (!BOT_TOKEN) return console.error("TELEGRAM_BOT_TOKEN missing");

    const response = await fetch(`${TELEGRAM_API}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: "HTML",
        ...options,
      }),
    });

    return response.json();
  },

  async sendDailyReport(userId: string, telegramId: number) {
    const today = new Date().toISOString().split('T')[0];
    const { data: stats } = await statsService.getDailyStats(userId, today);
    const { data: user } = await supabase.from('users').select('*').eq('id', userId).single();

    if (!user) return;

    const report = `
<b>📊 PARVOZ — Kunlik Hisobot</b>

Salom, <b>${user.full_name}</b>! Bugungi natijalaringiz:

🚀 Intizom balli: <b>${user.discipline_score}/100</b>
⏱ Fokus vaqti: <b>${stats?.total_focus_time || 0} daqiqa</b>
✅ Sessiyalar: <b>${stats?.sessions_completed || 0} ta</b>
🔥 Streak: <b>${user.streak_count} kun</b>

<i>${await aiService.generateCoachAdvice(user, [])}</i>

Marrani zabt etishda davom eting!
    `;

    return this.sendMessage(telegramId, report, {
      reply_markup: {
        inline_keyboard: [[
          { text: "🚀 Fokusni boshlash", web_app: { url: process.env.NEXT_PUBLIC_APP_URL || '' } }
        ]]
      }
    });
  },

  async sendStreakWarning(telegramId: number, username: string) {
    const text = `
<b>⚠️ Diqqat, ${username}!</b>

Sizning intizom zanjiringiz uzilish arafasida. 
Bugun hali fokus sessiyasini bajarmadingiz. 

<b>Hoziroq 25 daqiqa fokus qiling va streakni saqlab qoling!</b>
    `;

    return this.sendMessage(telegramId, text, {
      reply_markup: {
        inline_keyboard: [[
          { text: "🔥 Streakni saqlash", web_app: { url: process.env.NEXT_PUBLIC_APP_URL || '' } }
        ]]
      }
    });
  }
};
