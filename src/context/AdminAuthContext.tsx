import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { supabase } from "@/lib/supabase";
import { User, Session } from "@supabase/supabase-js";

export type AdminRole = "Super Admin" | "Content Admin" | "Careers Admin" | "Tender Admin";

export interface AdminProfile {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  designation?: string;
  department?: string;
  lastLogin?: string;
}

interface AdminAuthContextType {
  user: User | null;
  profile: AdminProfile | null;
  session: Session | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ success: boolean; error?: string; role?: AdminRole }>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<{ success: boolean; error?: string }>;
  hasRole: (allowedRoles: AdminRole[]) => boolean;
}

const AdminAuthContext = createContext<AdminAuthContextType | undefined>(undefined);

export const AdminAuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<AdminProfile | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  // Fetch admin profile linked to authenticated Supabase user
  const fetchAdminProfile = async (currentUser: User): Promise<AdminProfile> => {
    try {
      const { data, error } = await supabase
        .from("admin_profiles")
        .select("*")
        .eq("user_id", currentUser.id)
        .single();

      if (data && !error) {
        return {
          id: data.id || currentUser.id,
          name: data.full_name || currentUser.user_metadata?.full_name || currentUser.email?.split("@")[0] || "Executive Administrator",
          email: currentUser.email || data.email,
          role: (data.role as AdminRole) || "Super Admin",
          designation: data.designation || "Central Administrator",
          department: data.department || "Executive Directorate",
          lastLogin: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
        };
      }
    } catch (err) {
      console.warn("Could not query admin_profiles table, using user metadata:", err);
    }

    // Default fallback from verified app_metadata only (never editable user_metadata)
    const userRole = (currentUser.app_metadata?.role as AdminRole) || "Content Admin";
    return {
      id: currentUser.id,
      name: currentUser.user_metadata?.full_name || currentUser.email?.split("@")[0] || "Executive Administrator",
      email: currentUser.email || "admin@rashtrabharosagroup.com",
      role: userRole,
      designation: currentUser.app_metadata?.designation || "Central Management & Directorate",
      department: "Directorate General",
      lastLogin: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
    };
  };

  useEffect(() => {
    let mounted = true;

    // Purge any legacy client-side session bypass flags
    localStorage.removeItem("rbg_admin_session_active");
    localStorage.removeItem("rbg_admin_profile");

    // Check active verified Supabase session on mount
    supabase.auth.getSession().then(async ({ data: { session: currentSession } }) => {
      if (!mounted) return;
      if (currentSession?.user) {
        const { data: userCheck, error: userErr } = await supabase.auth.getUser();
        if (!mounted) return;
        if (!userErr && userCheck?.user) {
          setSession(currentSession);
          setUser(userCheck.user);
          const prof = await fetchAdminProfile(userCheck.user);
          if (mounted) setProfile(prof);
        } else {
          setSession(null);
          setUser(null);
          setProfile(null);
        }
      } else {
        setSession(null);
        setUser(null);
        setProfile(null);
      }
      setLoading(false);
    });

    // Listen for auth state changes
    const { data: authListener } = supabase.auth.onAuthStateChange(async (_event, newSession) => {
      if (!mounted) return;
      setSession(newSession);
      if (newSession?.user) {
        setUser(newSession.user);
        const prof = await fetchAdminProfile(newSession.user);
        if (mounted) setProfile(prof);
      } else {
        setUser(null);
        setProfile(null);
      }
      setLoading(false);
    });


    return () => {
      mounted = false;
      authListener.subscription.unsubscribe();
    };
  }, []);

  const signIn = async (email: string, password: string) => {
    const cleanEmail = email.trim();
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: cleanEmail.includes("@") ? cleanEmail : `${cleanEmail}@rashtrabharosagroup.com`,
        password: password,
      });

      if (!error && data?.user) {
        const prof = await fetchAdminProfile(data.user);
        setSession(data.session);
        setUser(data.user);
        setProfile(prof);
        return { success: true, role: prof.role };
      }

      return {
        success: false,
        error: error?.message || "Invalid login credentials. Please sign in with a verified administrator account.",
      };
    } catch (err: any) {
      return {
        success: false,
        error: err?.message || "Authentication service unavailable. Please verify your network connection.",
      };
    }
  };


  const signOut = async () => {
    try {
      await supabase.auth.signOut();
    } catch (e) {
      console.error("SignOut error:", e);
    } finally {
      setUser(null);
      setProfile(null);
      setSession(null);
      sessionStorage.clear();
      localStorage.removeItem("rbg_admin_session_active");
      localStorage.removeItem("rbg_admin_profile");
      localStorage.removeItem("sb-thmydwhrxnvofhutacgp-auth-token");
    }
  };

  const resetPassword = async (email: string) => {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: `${window.location.origin}/admin/login?mode=reset-callback`,
      });

      if (error) {
        return { success: false, error: error.message };
      }

      return { success: true };
    } catch (err: any) {
      return { success: false, error: err.message || "Failed to dispatch password reset email." };
    }
  };

  const hasRole = (allowedRoles: AdminRole[]) => {
    if (!profile) return false;
    if (profile.role === "Super Admin") return true;
    return allowedRoles.includes(profile.role);
  };

  return (
    <AdminAuthContext.Provider
      value={{
        user,
        profile,
        session,
        loading,
        signIn,
        signOut,
        resetPassword,
        hasRole,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
};

export const useAdminAuth = () => {
  const context = useContext(AdminAuthContext);
  if (!context) {
    throw new Error("useAdminAuth must be used within an AdminAuthProvider");
  }
  return context;
};
