import { User, FocusSession } from "@/types/database";
import { askGemini } from "@/ai/gemini";

export const aiService = {
  async generateCoachAdvice(user: User, recentSessions: FocusSession[]) {
    const prompt = `
      Siz "PARVOZ" loyihasida sun'iy intellekt murabbiysisiz. 
      Foydalanuvchi ma'lumotlari:
      - Ism: ${user.full_name}
      - Intizom balli: ${user.discipline_score}/100
      - Streak: ${user.streak_count} kun
      
      Yaqinda bajarilgan sessiyalar soni: ${recentSessions.length}

      Foydalanuvchiga qisqa (2-3 gap), motivatsion va ilmiy asoslangan maslahat bering (O'zbek tilida).
      Maslahat intizomni oshirish va chalg'imaslik haqida bo'lsin.
    `;
    
    return await askGemini(prompt);
  },

  async analyzeBehaviorAndScore(userId: string) {
    // Kelajakda bu yerda chuqurroq tahlil mantiqi bo'ladi
    return {
      focusScore: 85,
      consistencyScore: 92,
      distractionResistance: 78
    };
  }
};
