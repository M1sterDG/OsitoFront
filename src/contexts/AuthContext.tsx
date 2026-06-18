import React, { createContext, useReducer, useEffect } from 'react';
import type { User, SubscriptionPlan } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { mockUser, DEMO_PASSWORD } from '../mocks/mockUser';
import { generateId } from '../utils/formatters';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

type AuthAction =
  | { type: 'LOGIN'; payload: User }
  | { type: 'LOGOUT' }
  | { type: 'UPDATE_USER'; payload: Partial<User> }
  | { type: 'SET_LOADING'; payload: boolean };

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'LOGIN':
      return { ...state, user: action.payload, isAuthenticated: true, isLoading: false };
    case 'LOGOUT':
      return { user: null, isAuthenticated: false, isLoading: false };
    case 'UPDATE_USER':
      if (!state.user) return state;
      return { ...state, user: { ...state.user, ...action.payload } };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    default:
      return state;
  }
}

interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  loginDemo: () => void;
  logout: () => void;
  register: (name: string, email: string, password: string) => Promise<void>;
  updateUser: (data: Partial<User>) => void;
  updatePlan: (plan: SubscriptionPlan) => void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [savedUser, setSavedUser] = useLocalStorage<User | null>('op_user', null);

  const [state, dispatch] = useReducer(authReducer, {
    user: savedUser,
    isAuthenticated: savedUser !== null,
    isLoading: false,
  });

  useEffect(() => {
    setSavedUser(state.user);
  }, [state.user, setSavedUser]);

  async function login(email: string, password: string): Promise<boolean> {
    dispatch({ type: 'SET_LOADING', payload: true });
    await new Promise((r) => setTimeout(r, 800));
    if (email === mockUser.email && password === DEMO_PASSWORD) {
      const user = savedUser?.email === mockUser.email ? savedUser : mockUser;
      dispatch({ type: 'LOGIN', payload: user });
      return true;
    }
    dispatch({ type: 'SET_LOADING', payload: false });
    return false;
  }

  function loginDemo() {
    const user = savedUser?.email === mockUser.email ? savedUser : mockUser;
    dispatch({ type: 'LOGIN', payload: user });
  }

  async function register(name: string, email: string, _password: string): Promise<void> {
    dispatch({ type: 'SET_LOADING', payload: true });
    await new Promise((r) => setTimeout(r, 800));
    const newUser: User = {
      id: generateId(),
      name,
      email,
      plan: 'NONE',
      createdAt: new Date().toISOString(),
    };
    dispatch({ type: 'LOGIN', payload: newUser });
  }

  function logout() {
    dispatch({ type: 'LOGOUT' });
  }

  function updateUser(data: Partial<User>) {
    dispatch({ type: 'UPDATE_USER', payload: data });
  }

  function updatePlan(plan: SubscriptionPlan) {
    dispatch({ type: 'UPDATE_USER', payload: { plan } });
  }

  return (
    <AuthContext.Provider
      value={{
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        isLoading: state.isLoading,
        login,
        loginDemo,
        logout,
        register,
        updateUser,
        updatePlan,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
