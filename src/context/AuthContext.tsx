import React, { createContext, useContext, useState, useEffect } from 'react';
import type { User, UserRole } from '../types';
import { INITIAL_USERS } from '../data/mockData';

const USERS_STORAGE_KEY = 'e26_trade_users_v2';
const SESSION_STORAGE_KEY = 'e26_trade_session_v1';
const REMEMBER_STORAGE_KEY = 'e26_trade_remember_email';

interface LoginResult {
  success: boolean;
  user?: User;
  error?: string;
}

interface CreateUserInput {
  fullName: string;
  email: string;
  phoneNumber: string;
  password: string;
  role: UserRole;
  territory?: string;
  companyName?: string;
}

interface AuthContextValue {
  users: User[];
  currentUser: User | null;
  rememberedEmail: string;
  login: (email: string, password: string, rememberMe?: boolean) => LoginResult;
  logout: () => void;
  createUser: (input: CreateUserInput) => { success: boolean; user?: User; error?: string };
  updateUser: (id: string, updates: Partial<Omit<User, 'id' | 'createdAt'>>) => void;
  toggleUserStatus: (id: string) => void;
  deleteUser: (id: string) => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function loadStoredUsers(): User[] {
  try {
    const raw = localStorage.getItem(USERS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // fallback to initial users
  }
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(INITIAL_USERS));
  return INITIAL_USERS;
}

function loadStoredSession(): User | null {
  try {
    const raw = localStorage.getItem(SESSION_STORAGE_KEY) || sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw) as User;
    }
  } catch {
    return null;
  }
  return null;
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<User[]>(loadStoredUsers);
  const [currentUser, setCurrentUser] = useState<User | null>(loadStoredSession);
  const [rememberedEmail, setRememberedEmail] = useState<string>(
    () => localStorage.getItem(REMEMBER_STORAGE_KEY) || ''
  );

  useEffect(() => {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  }, [users]);

  const login = (email: string, password: string, rememberMe = true): LoginResult => {
    const normalizedEmail = email.trim().toLowerCase();
    const matched = users.find((u) => u.email.toLowerCase() === normalizedEmail);

    if (!matched || matched.password !== password) {
      return {
        success: false,
        error: 'Invalid email or password. Please verify your credentials.',
      };
    }

    if (matched.status === 'Inactive') {
      return {
        success: false,
        error: 'This account has been deactivated. Contact your E26 Trade Administrator.',
      };
    }

    const now = new Date();
    const formattedTime = `${now.toISOString().slice(0, 10)} ${now.toTimeString().slice(0, 5)}`;
    const updatedUser: User = { ...matched, lastLogin: formattedTime };

    setUsers((prev) => prev.map((u) => (u.id === matched.id ? updatedUser : u)));
    setCurrentUser(updatedUser);

    if (rememberMe) {
      localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(updatedUser));
      localStorage.setItem(REMEMBER_STORAGE_KEY, matched.email);
      setRememberedEmail(matched.email);
      sessionStorage.removeItem(SESSION_STORAGE_KEY);
    } else {
      sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(updatedUser));
      localStorage.removeItem(SESSION_STORAGE_KEY);
      localStorage.removeItem(REMEMBER_STORAGE_KEY);
      setRememberedEmail('');
    }

    return { success: true, user: updatedUser };
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem(SESSION_STORAGE_KEY);
    sessionStorage.removeItem(SESSION_STORAGE_KEY);
  };

  const createUser = (input: CreateUserInput) => {
    const normalizedEmail = input.email.trim().toLowerCase();
    const exists = users.some((u) => u.email.toLowerCase() === normalizedEmail);
    if (exists) {
      return { success: false, error: 'A user with this email address already exists.' };
    }

    const nextNum = 1001 + users.length + Math.floor(Math.random() * 90);
    const newUser: User = {
      id: `USR-${nextNum}`,
      fullName: input.fullName.trim(),
      email: input.email.trim(),
      phoneNumber: input.phoneNumber.trim(),
      password: input.password,
      role: input.role,
      status: 'Active',
      createdAt: new Date().toISOString().slice(0, 10),
      territory: input.territory || 'Assigned Region',
      companyName: input.companyName,
    };

    setUsers((prev) => [newUser, ...prev]);
    return { success: true, user: newUser };
  };

  const updateUser = (id: string, updates: Partial<Omit<User, 'id' | 'createdAt'>>) => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id !== id) return u;
        const merged = { ...u, ...updates };
        if (currentUser?.id === id) {
          setCurrentUser(merged);
          if (localStorage.getItem(SESSION_STORAGE_KEY)) {
            localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(merged));
          } else if (sessionStorage.getItem(SESSION_STORAGE_KEY)) {
            sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(merged));
          }
        }
        return merged;
      })
    );
  };

  const toggleUserStatus = (id: string) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id ? { ...u, status: u.status === 'Active' ? 'Inactive' : 'Active' } : u
      )
    );
  };

  const deleteUser = (id: string) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  return (
    <AuthContext.Provider
      value={{
        users,
        currentUser,
        rememberedEmail,
        login,
        logout,
        createUser,
        updateUser,
        toggleUserStatus,
        deleteUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
