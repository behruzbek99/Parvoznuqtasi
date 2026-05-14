import { supabase } from '@/lib/supabase';

export const statsService = {
  async getDailyStats(userId: string, date: string) {
    const { data, error } = await supabase
      .from('daily_stats')
      .select('*')
      .eq('user_id', userId)
      .eq('stats_date', date)
      .single();
    
    return { data, error };
  },

  async updateDailyStats(userId: string, minutes: number, completed: boolean) {
    const today = new Date().toISOString().split('T')[0];
    
    // Check if stats for today exist
    const { data: existing } = await this.getDailyStats(userId, today);

    if (existing) {
      return await supabase
        .from('daily_stats')
        .update({
          total_focus_time: existing.total_focus_time + minutes,
          sessions_completed: existing.sessions_completed + (completed ? 1 : 0),
        })
        .eq('id', existing.id);
    } else {
      return await supabase
        .from('daily_stats')
        .insert({
          user_id: userId,
          stats_date: today,
          total_focus_time: minutes,
          sessions_completed: completed ? 1 : 0,
        });
    }
  },

  async getWeeklyFocus(userId: string) {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const { data, error } = await supabase
      .from('daily_stats')
      .select('stats_date, total_focus_time')
      .eq('user_id', userId)
      .gte('stats_date', sevenDaysAgo.toISOString().split('T')[0])
      .order('stats_date', { ascending: true });
    
    return { data, error };
  }
};
