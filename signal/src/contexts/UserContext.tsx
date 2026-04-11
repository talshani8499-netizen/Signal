import { createContext, useContext, useState, useCallback, useMemo } from 'react';
import type { ReactNode } from 'react';
import type { User } from '@/src/types/User';

interface UserContextValue {
  readonly user: User | null;
  readonly isPro: boolean;
  readonly isAuthenticated: boolean;
  readonly freeAnalysesRemaining: number;
  readonly setUser: (user: User | null) => void;
}

const defaultMockUser: User = {
  id: 'mock-user-001',
  email: 'creator@example.com',
  displayName: 'Demo Creator',
  niche: 'ecommerce',
  plan: 'free',
  freeAnalysesRemaining: 2,
  createdAt: new Date().toISOString(),
};

const UserContext = createContext<UserContextValue | undefined>(undefined);

export function UserProvider({ children }: { readonly children: ReactNode }) {
  const [user, setUserState] = useState<User | null>(defaultMockUser);

  const setUser = useCallback((newUser: User | null) => {
    setUserState(newUser);
  }, []);

  const value = useMemo<UserContextValue>(() => ({
    user,
    isPro: user?.plan === 'pro' || user?.plan === 'founding',
    isAuthenticated: user !== null,
    freeAnalysesRemaining: user?.freeAnalysesRemaining ?? 0,
    setUser,
  }), [user, setUser]);

  return (
    <UserContext value={value}>
      {children}
    </UserContext>
  );
}

export function useUser(): UserContextValue {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}
