import { useState, useEffect } from 'react';
import { db, DatabaseUser } from '../lib/database';

export interface AuthUser {
  id: string;
  email: string;
  username: string;
  avatar_url?: string;
  created_at: string;
}

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem('zentask_current_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const signIn = async (email: string, password: string) => {
    try {
      const dbUser = await db.getUserByEmail(email);
      if (!dbUser) {
        return { data: null, error: new Error('User not found') };
      }

      const isValidPassword = await db.verifyPassword(password, dbUser.password_hash);
      if (!isValidPassword) {
        return { data: null, error: new Error('Invalid password') };
      }

      const authUser: AuthUser = {
        id: dbUser.id,
        email: dbUser.email,
        username: dbUser.username,
        avatar_url: dbUser.avatar_url,
        created_at: dbUser.created_at,
      };

      setUser(authUser);
      localStorage.setItem('zentask_current_user', JSON.stringify(authUser));

      return { data: { user: authUser }, error: null };
    } catch (error) {
      return { data: null, error };
    }
  };

  const signUp = async (email: string, password: string, username: string) => {
    try {
      const passwordHash = await db.hashPassword(password);
      const dbUser = await db.createUser({
        email,
        username,
        password_hash: passwordHash,
      });

      const authUser: AuthUser = {
        id: dbUser.id,
        email: dbUser.email,
        username: dbUser.username,
        avatar_url: dbUser.avatar_url,
        created_at: dbUser.created_at,
      };

      setUser(authUser);
      localStorage.setItem('zentask_current_user', JSON.stringify(authUser));

      return { data: { user: authUser }, error: null };
    } catch (error) {
      return { data: null, error };
    }
  };

  const signOut = async () => {
    setUser(null);
    localStorage.removeItem('zentask_current_user');
    return { error: null };
  };

  const updateProfile = async (updates: { username?: string; avatar_url?: string }) => {
    if (!user) return { error: new Error('No user logged in') };

    try {
      const updatedUser = await db.updateUser(user.id, updates);
      if (updatedUser) {
        const authUser: AuthUser = {
          id: updatedUser.id,
          email: updatedUser.email,
          username: updatedUser.username,
          avatar_url: updatedUser.avatar_url,
          created_at: updatedUser.created_at,
        };
        setUser(authUser);
        localStorage.setItem('zentask_current_user', JSON.stringify(authUser));
      }
      return { error: null };
    } catch (error) {
      return { error };
    }
  };

  return {
    user,
    loading,
    signIn,
    signUp,
    signOut,
    updateProfile,
  };
}