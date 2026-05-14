import { supabase } from '@/lib/supabase';
import { FocusSessionType, FocusSessionStatus } from '@/types/database';

export const focusService = {
  async startSession(userId: string, type: FocusSessionType, duration: number) {
    const { data, error } = await supabase
      .from('focus_sessions')
      .insert({
        user_id: userId,
        session_type: type,
        duration_minutes: duration,
        status: 'in_progress',
        started_at: new Date().toISOString(),
      })
      .select()
      .single();
    
    return { data, error };
  },

  async endSession(sessionId: string, status: FocusSessionStatus) {
    const { data, error } = await supabase
      .from('focus_sessions')
      .update({
        status: status,
        ended_at: new Date().toISOString(),
      })
      .eq('id', sessionId)
      .select()
      .single();

    return { data, error };
  },

  async getRecentSessions(userId: string, limit = 10) {
    const { data, error } = await supabase
      .from('focus_sessions')
      .select('*')
      .eq('user_id', userId)
      .order('started_at', { ascending: false })
      .limit(limit);
    
    return { data, error };
  }
};
