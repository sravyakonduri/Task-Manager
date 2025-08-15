// Local storage database simulation for development
// In production, replace this with actual MySQL database calls

export interface DatabaseUser {
  id: string;
  email: string;
  username: string;
  password_hash: string;
  avatar_url?: string;
  created_at: string;
  updated_at: string;
}

export interface DatabaseTask {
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

export interface DatabaseNote {
  id: string;
  user_id: string;
  title: string;
  content: string;
  created_at: string;
  updated_at: string;
}

export interface DatabaseSettings {
  id: string;
  user_id: string;
  theme: 'light' | 'dark';
  reminders_enabled: boolean;
  notification_time: string;
  timezone: string;
  created_at: string;
  updated_at: string;
}

class LocalDatabase {
  private getStorageKey(table: string): string {
    return `zentask_${table}`;
  }

  private generateId(): string {
    return crypto.randomUUID();
  }

  private getCurrentTimestamp(): string {
    return new Date().toISOString();
  }

  // User operations
  async createUser(userData: Omit<DatabaseUser, 'id' | 'created_at' | 'updated_at'>): Promise<DatabaseUser> {
    const users = this.getUsers();
    const existingUser = users.find(u => u.email === userData.email);
    
    if (existingUser) {
      throw new Error('User already exists');
    }

    const newUser: DatabaseUser = {
      ...userData,
      id: this.generateId(),
      created_at: this.getCurrentTimestamp(),
      updated_at: this.getCurrentTimestamp(),
    };

    users.push(newUser);
    localStorage.setItem(this.getStorageKey('users'), JSON.stringify(users));

    // Create default settings for new user
    await this.createUserSettings({
      user_id: newUser.id,
      theme: 'light',
      reminders_enabled: true,
      notification_time: '09:00:00',
      timezone: 'UTC',
    });

    return newUser;
  }

  async getUserByEmail(email: string): Promise<DatabaseUser | null> {
    const users = this.getUsers();
    return users.find(u => u.email === email) || null;
  }

  async getUserById(id: string): Promise<DatabaseUser | null> {
    const users = this.getUsers();
    return users.find(u => u.id === id) || null;
  }

  async updateUser(id: string, updates: Partial<DatabaseUser>): Promise<DatabaseUser | null> {
    const users = this.getUsers();
    const userIndex = users.findIndex(u => u.id === id);
    
    if (userIndex === -1) return null;

    users[userIndex] = {
      ...users[userIndex],
      ...updates,
      updated_at: this.getCurrentTimestamp(),
    };

    localStorage.setItem(this.getStorageKey('users'), JSON.stringify(users));
    return users[userIndex];
  }

  private getUsers(): DatabaseUser[] {
    const data = localStorage.getItem(this.getStorageKey('users'));
    return data ? JSON.parse(data) : [];
  }

  // Task operations
  async createTask(taskData: Omit<DatabaseTask, 'id' | 'created_at' | 'updated_at'>): Promise<DatabaseTask> {
    const tasks = this.getTasks();
    const newTask: DatabaseTask = {
      ...taskData,
      id: this.generateId(),
      created_at: this.getCurrentTimestamp(),
      updated_at: this.getCurrentTimestamp(),
    };

    tasks.push(newTask);
    localStorage.setItem(this.getStorageKey('tasks'), JSON.stringify(tasks));
    return newTask;
  }

  async getTasksByUserId(userId: string): Promise<DatabaseTask[]> {
    const tasks = this.getTasks();
    return tasks.filter(t => t.user_id === userId);
  }

  async updateTask(id: string, updates: Partial<DatabaseTask>): Promise<DatabaseTask | null> {
    const tasks = this.getTasks();
    const taskIndex = tasks.findIndex(t => t.id === id);
    
    if (taskIndex === -1) return null;

    tasks[taskIndex] = {
      ...tasks[taskIndex],
      ...updates,
      updated_at: this.getCurrentTimestamp(),
    };

    localStorage.setItem(this.getStorageKey('tasks'), JSON.stringify(tasks));
    return tasks[taskIndex];
  }

  async deleteTask(id: string): Promise<boolean> {
    const tasks = this.getTasks();
    const filteredTasks = tasks.filter(t => t.id !== id);
    
    if (filteredTasks.length === tasks.length) return false;

    localStorage.setItem(this.getStorageKey('tasks'), JSON.stringify(filteredTasks));
    return true;
  }

  private getTasks(): DatabaseTask[] {
    const data = localStorage.getItem(this.getStorageKey('tasks'));
    return data ? JSON.parse(data) : [];
  }

  // Note operations
  async createNote(noteData: Omit<DatabaseNote, 'id' | 'created_at' | 'updated_at'>): Promise<DatabaseNote> {
    const notes = this.getNotes();
    const newNote: DatabaseNote = {
      ...noteData,
      id: this.generateId(),
      created_at: this.getCurrentTimestamp(),
      updated_at: this.getCurrentTimestamp(),
    };

    notes.push(newNote);
    localStorage.setItem(this.getStorageKey('notes'), JSON.stringify(notes));
    return newNote;
  }

  async getNotesByUserId(userId: string): Promise<DatabaseNote[]> {
    const notes = this.getNotes();
    return notes.filter(n => n.user_id === userId);
  }

  async updateNote(id: string, updates: Partial<DatabaseNote>): Promise<DatabaseNote | null> {
    const notes = this.getNotes();
    const noteIndex = notes.findIndex(n => n.id === id);
    
    if (noteIndex === -1) return null;

    notes[noteIndex] = {
      ...notes[noteIndex],
      ...updates,
      updated_at: this.getCurrentTimestamp(),
    };

    localStorage.setItem(this.getStorageKey('notes'), JSON.stringify(notes));
    return notes[noteIndex];
  }

  async deleteNote(id: string): Promise<boolean> {
    const notes = this.getNotes();
    const filteredNotes = notes.filter(n => n.id !== id);
    
    if (filteredNotes.length === notes.length) return false;

    localStorage.setItem(this.getStorageKey('notes'), JSON.stringify(filteredNotes));
    return true;
  }

  private getNotes(): DatabaseNote[] {
    const data = localStorage.getItem(this.getStorageKey('notes'));
    return data ? JSON.parse(data) : [];
  }

  // Settings operations
  async createUserSettings(settingsData: Omit<DatabaseSettings, 'id' | 'created_at' | 'updated_at'>): Promise<DatabaseSettings> {
    const settings = this.getSettings();
    const newSettings: DatabaseSettings = {
      ...settingsData,
      id: this.generateId(),
      created_at: this.getCurrentTimestamp(),
      updated_at: this.getCurrentTimestamp(),
    };

    settings.push(newSettings);
    localStorage.setItem(this.getStorageKey('settings'), JSON.stringify(settings));
    return newSettings;
  }

  async getUserSettings(userId: string): Promise<DatabaseSettings | null> {
    const settings = this.getSettings();
    return settings.find(s => s.user_id === userId) || null;
  }

  async updateUserSettings(userId: string, updates: Partial<DatabaseSettings>): Promise<DatabaseSettings | null> {
    const settings = this.getSettings();
    const settingsIndex = settings.findIndex(s => s.user_id === userId);
    
    if (settingsIndex === -1) return null;

    settings[settingsIndex] = {
      ...settings[settingsIndex],
      ...updates,
      updated_at: this.getCurrentTimestamp(),
    };

    localStorage.setItem(this.getStorageKey('settings'), JSON.stringify(settings));
    return settings[settingsIndex];
  }

  private getSettings(): DatabaseSettings[] {
    const data = localStorage.getItem(this.getStorageKey('settings'));
    return data ? JSON.parse(data) : [];
  }

  // Utility method to hash passwords (simple implementation for demo)
  async hashPassword(password: string): Promise<string> {
    // In production, use bcrypt or similar
    return btoa(password + 'zentask_salt');
  }

  async verifyPassword(password: string, hash: string): Promise<boolean> {
    const hashedInput = await this.hashPassword(password);
    return hashedInput === hash;
  }
}

export const db = new LocalDatabase();