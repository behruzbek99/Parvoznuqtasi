import { supabase } from '@/lib/supabase';
import { User } from '@/types/database';

export const userService = {
  async getProfile(telegramId: number): Promise<User | null> {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('telegram_id', telegramId)
      .single();
    
    if (error) return null;
    return data;
  },

  async updateScore(userId: string, delta: number) {
    const { data, error } = await supabase.rpc('increment_discipline_score', {
      user_id: userId,
      increment: delta
    });
    return { data, error };
  },

  async syncTelegramUser(tgUser: any) {
    if (!tgUser) return null;

    const { data, error } = await supabase
      .from('users')
      .upsert({
        telegram_id: tgUser.id,
        username: tgUser.username,
        full_name: `${tgUser.first_name} ${tgUser.last_name || ''}`.trim(),
        avatar_url: tgUser.photo_url,
        last_active: new Date().toISOString(),
      }, { onConflict: 'telegram_id' })
      .select()
      .single();

    return data;
  }
};
