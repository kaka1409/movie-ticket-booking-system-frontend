"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
  useRef,
  type ReactNode,
} from "react";
import { refreshAction } from "@/features/auth/action";
import {
  refreshAccessToken,
  registerAccessTokenRefresher,
  UNAUTHORIZED_EVENT,
} from "@/libs/api-contract";
import type { User } from "@/features/auth/types";

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  setAuth: (user: User, token: string) => void;
  clearAuth: () => void;
  updateUser: (patch: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  // Bumped on every explicit login/logout so a slow mount-time refresh cannot
  // resurrect a session the user just replaced or cleared.
  const sessionEpochRef = useRef(0);

  // apiFetch's 401 path calls this to trade the refresh cookie for a new
  // access token — concurrent 401s share one rotation. Registered BEFORE the
  // mount restore so it joins the same single-flight: two parallel refreshes
  // would race the cookie jar onto a revoked token.
  useEffect(() => {
    registerAccessTokenRefresher(async () => {
      const epoch = sessionEpochRef.current;
      const restore = async () => {
        const result = await refreshAction();
        if (!result.success) return null;
        // A login/logout that landed mid-refresh owns the session now.
        if (epoch !== sessionEpochRef.current) return null;
        setToken(result.data.accessToken);
        setUser(result.data.user);
        return result.data.accessToken;
      };
      const first = await restore();
      if (first) return first;
      // A 'raced' rotation — a parallel refresh already swapped the cookie —
      // answers 401 even though the session is alive. One delayed retry reads
      // the rotated cookie and heals it; a genuinely dead session just fails
      // twice before the caller logs out.
      await new Promise((resolve) => setTimeout(resolve, 400));
      return restore();
    });
    return () => registerAccessTokenRefresher(null);
  }, []);

  useEffect(() => {
    const epoch = sessionEpochRef.current;
    // Go through refreshAccessToken (not refreshAction directly) so the mount
    // restore shares the single-flight with any 401-triggered refresh — a
    // second concurrent rotation is what regresses the cookie onto a revoked
    // token and loops the session back to the login prompt.
    refreshAccessToken().finally(() => {
      if (epoch === sessionEpochRef.current) setIsLoading(false);
    });
  }, []);

  const setAuth = useCallback((user: User, token: string) => {
    sessionEpochRef.current += 1;
    setToken(token);
    setUser(user);
  }, []);

  const clearAuth = useCallback(() => {
    sessionEpochRef.current += 1;
    setToken(null);
    setUser(null);
  }, []);

  // Backend answered 401 on an authenticated request — the session is gone
  // (revoked/expired refresh, rejected access token). Just reset state:
  // `ProtectedRoute` swaps to the login prompt in place, so the visitor stays
  // on the protected URL instead of being yanked to /login mid-use.
  useEffect(() => {
    const handleUnauthorized = () => clearAuth();
    window.addEventListener(UNAUTHORIZED_EVENT, handleUnauthorized);
    return () => window.removeEventListener(UNAUTHORIZED_EVENT, handleUnauthorized);
  }, [clearAuth]);

  const updateUser = useCallback((patch: Partial<User>) => {
    setUser((previous) => (previous ? { ...previous, ...patch } : previous));
  }, []);

  const isAuthenticated = Boolean(token && user);

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated,
      isLoading,
      setAuth,
      clearAuth,
      updateUser,
    }),
    [user, token, isAuthenticated, isLoading, setAuth, clearAuth, updateUser],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextType {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
