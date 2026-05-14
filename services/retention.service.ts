import { supabase } from '@/lib/supabase';
import { botService } from './bot.service';

export const retentionService = {
  /**
   * Identifies users at risk of losing their streak and sends reminders
   */
  async checkStreakRisks() {
    const today = new Date().toISOString().split('T')[0];
    
    // Fetch all users with a streak > 0
    const { data: users } = await supabase
      .from('users')
      .select('id, telegram_id, full_name, streak_count')
      .gt('streak_count', 0);

    if (!users) return;

    for (const user of users) {
      // Check if user already has a session today
      const { data: stats } = await supabase
        .from('daily_stats')
        .select('*')
        .eq('user_id', user.id)
        .eq('stats_date', today)
        .single();

      if (!stats || stats.sessions_completed === 0) {
        // High risk: User has streak but no session today
        await botService.sendStreakWarning(user.telegram_id, user.full_name || 'user');
      }
    }
  },

  /**
   * Sends end-of-day reports to all active users
   */
  async broadcastDailyReports() {
    const { data: users } = await supabase
      .from('users')
      .select('id, telegram_id');

    if (!users) return;

    for (const user of users) {
      await botService.sendDailyReport(user.id, user.telegram_id);
    }
  }
};
