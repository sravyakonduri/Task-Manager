import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useAuth } from '../hooks/useAuth';
import { db } from '../lib/database';
import { Task, Note, Settings, MoodType } from '../types';

interface AppContextType {
  tasks: Task[];
  notes: Note[];
  settings: Settings;
  currentMood: MoodType | null;
  setTasks: (tasks: Task[]) => void;
  setNotes: (notes: Note[]) => void;
  setSettings: (settings: Settings) => void;
  setCurrentMood: (mood: MoodType | null) => void;
  addTask: (task: Omit<Task, 'id' | 'created_at' | 'updated_at'>) => Promise<void>;
  updateTask: (id: string, updates: Partial<Task>) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  addNote: (note: Omit<Note, 'id' | 'created_at' | 'updated_at'>) => Promise<void>;
  updateNote: (id: string, updates: Partial<Note>) => Promise<void>;
  deleteNote: (id: string) => Promise<void>;
  loadUserData: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [notes, setNotes] = useState<Note[]>([]);
  const [currentMood, setCurrentMood] = useState<MoodType | null>(null);
  const [settings, setSettings] = useState<Settings>({
    theme: 'light',
    reminders_enabled: true,
  });

  const { user } = useAuth();

  // Load user data when user changes
  useEffect(() => {
    if (user) {
      loadUserData();
    } else {
      // Clear data when user logs out
      setTasks([]);
      setNotes([]);
      setCurrentMood(null);
      setSettings({ theme: 'light', reminders_enabled: true });
    }
  }, [user]);

  const loadUserData = async () => {
    if (!user) return;

    try {
      // Load tasks
      const userTasks = await db.getTasksByUserId(user.id);
      setTasks(userTasks.map(task => ({
        id: task.id,
        user_id: task.user_id,
        title: task.title,
        description: task.description,
        due_date: task.due_date,
        due_time: task.due_time,
        completed: task.completed,
        priority: task.priority,
        mood: task.mood,
        created_at: task.created_at,
        updated_at: task.updated_at,
      })));

      // Load notes
      const userNotes = await db.getNotesByUserId(user.id);
      setNotes(userNotes.map(note => ({
        id: note.id,
        user_id: note.user_id,
        title: note.title,
        content: note.content,
        created_at: note.created_at,
        updated_at: note.updated_at,
      })));

      // Load settings
      const userSettings = await db.getUserSettings(user.id);
      if (userSettings) {
        setSettings({
          theme: userSettings.theme,
          reminders_enabled: userSettings.reminders_enabled,
        });
      }

      // Load current mood from localStorage
      const savedMood = localStorage.getItem(`zentask_mood_${user.id}`);
      if (savedMood) {
        setCurrentMood(savedMood as MoodType);
      }
    } catch (error) {
      console.error('Error loading user data:', error);
    }
  };

  // Save current mood to localStorage when it changes
  useEffect(() => {
    if (user) {
      if (currentMood) {
        localStorage.setItem(`zentask_mood_${user.id}`, currentMood);
      } else {
        localStorage.removeItem(`zentask_mood_${user.id}`);
      }
    }
  }, [currentMood, user]);

  const addTask = async (taskData: Omit<Task, 'id' | 'created_at' | 'updated_at'>) => {
    if (!user) return;

    try {
      const newTask = await db.createTask({
        ...taskData,
        user_id: user.id,
      });
      
      setTasks(prev => [...prev, {
        id: newTask.id,
        user_id: newTask.user_id,
        title: newTask.title,
        description: newTask.description,
        due_date: newTask.due_date,
        due_time: newTask.due_time,
        completed: newTask.completed,
        priority: newTask.priority,
        mood: newTask.mood,
        created_at: newTask.created_at,
        updated_at: newTask.updated_at,
      }]);
    } catch (error) {
      console.error('Error adding task:', error);
    }
  };

  const updateTask = async (id: string, updates: Partial<Task>) => {
    try {
      const updatedTask = await db.updateTask(id, updates);
      if (updatedTask) {
        setTasks(prev => prev.map(task => 
          task.id === id 
            ? {
                id: updatedTask.id,
                user_id: updatedTask.user_id,
                title: updatedTask.title,
                description: updatedTask.description,
                due_date: updatedTask.due_date,
                due_time: updatedTask.due_time,
                completed: updatedTask.completed,
                priority: updatedTask.priority,
                mood: updatedTask.mood,
                created_at: updatedTask.created_at,
                updated_at: updatedTask.updated_at,
              }
            : task
        ));
      }
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  const deleteTask = async (id: string) => {
    try {
      const success = await db.deleteTask(id);
      if (success) {
        setTasks(prev => prev.filter(task => task.id !== id));
      }
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  const addNote = async (noteData: Omit<Note, 'id' | 'created_at' | 'updated_at'>) => {
    if (!user) return;

    try {
      const newNote = await db.createNote({
        ...noteData,
        user_id: user.id,
      });
      
      setNotes(prev => [...prev, {
        id: newNote.id,
        user_id: newNote.user_id,
        title: newNote.title,
        content: newNote.content,
        created_at: newNote.created_at,
        updated_at: newNote.updated_at,
      }]);
    } catch (error) {
      console.error('Error adding note:', error);
    }
  };

  const updateNote = async (id: string, updates: Partial<Note>) => {
    try {
      const updatedNote = await db.updateNote(id, updates);
      if (updatedNote) {
        setNotes(prev => prev.map(note => 
          note.id === id 
            ? {
                id: updatedNote.id,
                user_id: updatedNote.user_id,
                title: updatedNote.title,
                content: updatedNote.content,
                created_at: updatedNote.created_at,
                updated_at: updatedNote.updated_at,
              }
            : note
        ));
      }
    } catch (error) {
      console.error('Error updating note:', error);
    }
  };

  const deleteNote = async (id: string) => {
    try {
      const success = await db.deleteNote(id);
      if (success) {
        setNotes(prev => prev.filter(note => note.id !== id));
      }
    } catch (error) {
      console.error('Error deleting note:', error);
    }
  };

  return (
    <AppContext.Provider value={{
      tasks,
      notes,
      settings,
      currentMood,
      setTasks,
      setNotes,
      setSettings,
      setCurrentMood,
      addTask,
      updateTask,
      deleteTask,
      addNote,
      updateNote,
      deleteNote,
      loadUserData,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}