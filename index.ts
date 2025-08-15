export interface User {
  id: string;
  email: string;
  username: string;
  created_at: string;
  avatar_url?: string;
}

export interface Task {
  id: string;
  user_id: string;
  title: string;
  description?: string;
  due_date: string;
  due_time?: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  mood?: 'happy' | 'sad' | 'anger';
  created_at: string;
  updated_at: string;
}

export interface Note {
  id: string;
  user_id: string;
  title: string;
  content: string;
  created_at: string;
  updated_at: string;
}

export interface SharedTask {
  id: string;
  task_ids: string[];
  share_link: string;
  created_by: string;
  created_at: string;
}

export interface Settings {
  theme: 'light' | 'dark';
  reminders_enabled: boolean;
}

export type MoodType = 'happy' | 'sad' | 'anger';