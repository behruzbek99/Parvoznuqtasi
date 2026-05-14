import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { botService } from '@/services/bot.service';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { message } = body;

    if (!message || !message.text) {
      return NextResponse.json({ ok: true });
    }

    const { chat, text, from } = message;
    const telegramId = from.id;

    // Command handling
    if (text === '/start') {
      await botService.sendMessage(telegramId, `
<b>Parvoz — Intizom bilan marrani zabt et.</b> 🚀

Xush kelibsiz! Bu bot sizning shaxsiy intizom va fokus yordamchingizdir.

Tizimga kirish va fokusni boshlash uchun pastdagi tugmani bosing.
      `, {
        reply_markup: {
          inline_keyboard: [[
            { text: "🚀 PARVOZni Ochish", web_app: { url: process.env.NEXT_PUBLIC_APP_URL || '' } }
          ]]
        }
      });
    }

    if (text === '/score') {
      const { data: user } = await supabase
        .from('users')
        .select('discipline_score, streak_count')
        .eq('telegram_id', telegramId)
        .single();
      
      if (user) {
        await botService.sendMessage(telegramId, `
<b>Sizning Natijalaringiz:</b>

💎 Intizom: <b>${user.discipline_score} XP</b>
🔥 Streak: <b>${user.streak_count} kun</b>
        `);
      } else {
        await botService.sendMessage(telegramId, "Siz hali ro'yxatdan o'tmagansiz. Mini ilovani ochib boshlang.");
      }
    }

    // Add more commands: /stats, /streak, etc.

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Bot Webhook Error:", error);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
