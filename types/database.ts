export type User = {
  id: string;
  telegram_id: number;
  username: string | null;
  full_name: string | null;
  avatar_url: string | null;
  discipline_score: number;
  streak_count: number;
  last_active: string;
  created_at: string;
};

export type FocusSessionType = 'pomodoro' | 'short_break' | 'long_break';
export type FocusSessionStatus = 'completed' | 'interrupted' | 'in_progress';

export type FocusSession = {
  id: string;
  user_id: string;
  session_type: FocusSessionType;
  duration_minutes: number;
  status: FocusSessionStatus;
  started_at: string;
  ended_at: string | null;
};

export type JournalEntry = {
  id: string;
  user_id: string;
  goals: string | null;
  distractions: string | null;
  reflection: string | null;
  entry_date: string;
  created_at: string;
};

export type DailyStats = {
  id: string;
  user_id: string;
  stats_date: string;
  total_focus_time: number;
  sessions_completed: number;
  journal_completed: boolean;
  score_delta: number;
  created_at: string;
};

export type AIInsightType = 'analysis' | 'motivation' | 'habit_alert';

export type AIInsight = {
  id: string;
  user_id: string;
  content: string;
  insight_type: AIInsightType;
  created_at: string;
};
