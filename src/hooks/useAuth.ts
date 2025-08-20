import { useState, useEffect } from 'react';
import { useApi } from './useApi';

interface User {
  id: number;
  username: string;
  email: string;
}

interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
}

export const useAuth = () => {
  const [authState, setAuthState] = useState<AuthState>({ user: null, loading: true, error: null });
  const api = useApi();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const user = await api.get<User>('/api/auth/me');
        setAuthState({ user, loading: false, error: null });
      } catch (error) {
        setAuthState({ user: null, loading: false, error: error.message });
      }
    };

    fetchUser();
  }, [api]);

  const login = async (username: string, password: string) => {
    try {
      setAuthState(prev => ({ ...prev, loading: true }));
      const user = await api.post<User>('/api/auth/login', { username, password });
      setAuthState({ user, loading: false, error: null });
    } catch (error) {
      setAuthState({ user: null, loading: false, error: error.message });
    }
  };

  const logout = async () => {
    try {
      await api.post('/api/auth/logout');
      setAuthState({ user: null, loading: false, error: null });
    } catch (error) {
      setAuthState(prev => ({ ...prev, error: error.message }));
    }
  };

  return { ...authState, login, logout };
};