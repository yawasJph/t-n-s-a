"use client";

import { createContext, useContext } from "react";
import { User } from "@/interface/user";
import { useEffect, useState } from "react";
import { getUser } from "@/actions/auth/get-user";
import { createClient } from "@/lib/supabase/client";

export interface AuthContextType {
  user: User | null;
  loading: boolean;
  getUserData: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const getUserData = async () => {
    setLoading(true);
    try {
      const user = await getUser();
      setUser(user);
    } catch (error) {
      console.error("Error fetching user data:", error);
    } finally {
      setLoading(false);
    }
  };

  const authState = async () => {
    const supabase = createClient();
    supabase.auth.onAuthStateChange((event, session) => {
      const eventType = [
        "SIGNED_IN",
        "SIGN_UP",
        "PASSWORD_RESET",
        "EMAIL_CHANGE",
        "USER_UPDATED",
        "TOKEN_REFRESHED",
        "SIGNED_OUT",
        "INITIAL_SESSION",
      ];
      if (eventType.includes(event)) {
        if (session) {
          getUserData();
        } else {
          setUser(null);
        }
      }
    });
  };

  useEffect(() => {
    authState();
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, getUserData }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
