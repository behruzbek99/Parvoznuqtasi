import { supabase } from '@/lib/supabase';

export const feedbackService = {
  async submitFeedback(userId: string, type: string, content: string, rating: number) {
    const { data, error } = await supabase
      .from('user_feedback')
      .insert({
        user_id: userId,
        feedback_type: type,
        content: content,
        rating: rating,
        metadata: {
          ua: navigator.userAgent,
          url: window.location.href,
          timestamp: new Date().toISOString()
        }
      })
      .select()
      .single();
    
    return { data, error };
  }
};
