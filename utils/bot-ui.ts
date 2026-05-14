/**
 * PARVOZ Bot UI Configuration
 * Defines commands and menu structures for the Telegram Bot API
 */

export const BOT_COMMANDS = [
  { command: "start", description: "🚀 PARVOZni boshlash" },
  { command: "score", description: "💎 Intizom ballini tekshirish" },
  { command: "streak", description: "🔥 Kunlik zanjir holati" },
  { command: "stats", description: "📊 Fokus statistikasi" },
  { command: "journal", description: "✍️ Bugungi qaydlar" },
  { command: "help", description: "❓ Yordam va ko'rsatmalar" },
];

export const getPremiumMenu = (appUrl: string) => ({
  reply_markup: {
    keyboard: [
      [{ text: "🚀 Fokusni Boshlash", web_app: { url: appUrl } }],
      [{ text: "📊 Statistika" }, { text: "💎 Ballar" }],
      [{ text: "❓ Yordam" }]
    ],
    resize_keyboard: true,
    is_persistent: true
  }
});
