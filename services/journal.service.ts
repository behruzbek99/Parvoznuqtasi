import { supabase } from '@/lib/supabase';

export const journalService = {
  async saveEntry(userId: string, goals: string, distractions: string, reflection: string) {
    const { data, error } = await supabase
      .from('journals')
      .upsert({
        user_id: userId,
        goals,
        distractions,
        reflection,
        entry_date: new Date().toISOString().split('T')[0],
      }, { onConflict: 'user_id, entry_date' })
      .select()
      .single();
    
    return { data, error };
  },

  async getTodayEntry(userId: string) {
    const today = new Date().toISOString().split('T')[0];
    const { data, error } = await supabase
      .from('journals')
      .select('*')
      .eq('user_id', userId)
      .eq('entry_date', today)
      .single();
    
    return { data, error };
  },

  async getHistory(userId: string, limit = 30) {
    const { data, error } = await supabase
      .from('journals')
      .select('*')
      .eq('user_id', userId)
      .order('entry_date', { ascending: false })
      .limit(limit);
    
    return { data, error };
  }
};
