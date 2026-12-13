"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Locale } from "@/i18n/translations";

// ============ Language store ============
interface LanguageState {
  locale: Locale;
  setLocale: (l: Locale) => void;
}

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set) => ({
      locale: "en",
      setLocale: (l) => set({ locale: l }),
    }),
    {
      name: "patapo-locale",
      storage: createJSONStorage(() => localStorage),
    }
  )
);

// ============ App store (view router + theme + cookie consent) ============
export type View =
  | "home"
  | "services"
  | "pricing"
  | "about"
  | "contact"
  | "login"
  | "register"
  | "forgot"
  | "reset"
  | "verify"
  | "expired"
  | "twofactor"
  // user portal
  | "dashboard"
  | "projects"
  | "datasets"
  | "reports"
  | "history"
  | "notifications"
  | "invoices"
  | "profile"
  | "apikeys"
  | "settings"
  | "support"
  // admin
  | "admin"
  | "admin-users"
  | "admin-datasets"
  | "admin-audit"
  | "admin-logins"
  | "admin-sessions"
  | "admin-subscriptions"
  | "admin-notifications"
  | "admin-analytics"
  | "admin-storage"
  | "admin-ai"
  | "admin-health";

interface AppState {
  view: View;
  setView: (v: View) => void;
  // home section scroll (for nav clicks on home view)
  homeSection: string | null;
  scrollToHomeSection: (section: string) => void;
  // theme
  theme: "light" | "dark";
  toggleTheme: () => void;
  setTheme: (t: "light" | "dark") => void;
  // cookie consent
  cookieConsent: "accepted" | "rejected" | "essential" | null;
  setCookieConsent: (c: "accepted" | "rejected" | "essential") => void;
  // mobile menu
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (o: boolean) => void;
  // AI assistant
  aiOpen: boolean;
  setAiOpen: (o: boolean) => void;
  // last portal view (for back-to-site)
  isAuthed: boolean;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      view: "home",
      setView: (v) => {
        set({ view: v, mobileMenuOpen: false });
        if (typeof window !== "undefined") {
          // Sync to URL hash for shareability
          const hash = `#/${v === "home" ? "" : v}`;
          if (window.location.hash !== hash) {
            window.history.replaceState(null, "", hash === "#/" ? window.location.pathname : hash);
          }
          // Scroll to top on view change, except when navigating to home sections
          if (v !== "home") {
            window.scrollTo({ top: 0, behavior: "instant" });
          }
        }
      },
      homeSection: null,
      scrollToHomeSection: (section) => {
        set({ view: "home" });
        if (typeof window !== "undefined") {
          window.history.replaceState(null, "", window.location.pathname);
          setTimeout(() => {
            const el = document.getElementById(section);
            if (el) {
              el.scrollIntoView({ behavior: "smooth", block: "start" });
            } else {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }, 60);
        }
      },
      theme: "light",
      toggleTheme: () => {
        const next = get().theme === "light" ? "dark" : "light";
        set({ theme: next });
        if (typeof document !== "undefined") {
          document.documentElement.classList.toggle("dark", next === "dark");
        }
      },
      setTheme: (t) => {
        set({ theme: t });
        if (typeof document !== "undefined") {
          document.documentElement.classList.toggle("dark", t === "dark");
        }
      },
      cookieConsent: null,
      setCookieConsent: (c) => set({ cookieConsent: c }),
      mobileMenuOpen: false,
      setMobileMenuOpen: (o) => set({ mobileMenuOpen: o }),
      aiOpen: false,
      setAiOpen: (o) => set({ aiOpen: o }),
      isAuthed: false,
    }),
    {
      name: "patapo-app",
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({
        theme: s.theme,
        cookieConsent: s.cookieConsent,
        view: s.view === "home" ? "home" : s.view, // persist current view but reset to home on full reload unless authed
      }),
    }
  )
);

// ============ Auth store ============
export type UserRole = "admin" | "user";

export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
  company?: string;
  country: string;
  role: UserRole;
  twoFactorEnabled: boolean;
  registeredAt: string; // ISO
  registeredTime: string; // HH:MM
  lastLogin: string; // ISO
  passwordExpiresAt: string; // ISO
  language: Locale;
  avatar?: string;
}

interface AuthState {
  user: AuthUser | null;
  pendingEmail: string | null; // for 2FA / verify flows
  twoFactorRequired: boolean;
  emailVerifyRequired: boolean;
  passwordExpired: boolean;
  login: (email: string, password: string) => { ok: boolean; needTwoFactor?: boolean; needVerify?: boolean; expired?: boolean };
  verifyTwoFactor: (code: string) => boolean;
  verifyEmail: (code: string) => boolean;
  register: (data: { fullName: string; email: string; password: string; company?: string; country: string; role: UserRole }) => { ok: boolean; needVerify?: boolean };
  logout: () => void;
  resetPassword: (email: string) => boolean;
  confirmPasswordReset: (password: string) => boolean;
  renewExpiredPassword: (password: string) => boolean;
  updateUser: (patch: Partial<AuthUser>) => void;
  toggleTwoFactor: () => void;
}

// Demo users seeded for the platform
const DEMO_USERS: Array<{ email: string; user: AuthUser; password: string }> = [
  {
    email: "adeo@patapo.ai",
    password: "patapo2025",
    user: {
      id: "u-admin-001",
      fullName: "Adeo Turatsinze",
      email: "adeo@patapo.ai",
      company: "Patapo AI",
      country: "Italy",
      role: "admin",
      twoFactorEnabled: true,
      registeredAt: "2024-09-12T08:30:00.000Z",
      registeredTime: "08:30",
      lastLogin: new Date().toISOString(),
      passwordExpiresAt: new Date(Date.now() + 240 * 24 * 3600 * 1000).toISOString(),
      language: "en",
    },
  },
  {
    email: "marco@bellinimeccanica.it",
    password: "patapo2025",
    user: {
      id: "u-user-002",
      fullName: "Marco Bellini",
      email: "marco@bellinimeccanica.it",
      company: "Bellini Meccanica",
      country: "Italy",
      role: "user",
      twoFactorEnabled: false,
      registeredAt: "2025-02-04T14:12:00.000Z",
      registeredTime: "14:12",
      lastLogin: new Date().toISOString(),
      passwordExpiresAt: new Date(Date.now() + 120 * 24 * 3600 * 1000).toISOString(),
      language: "it",
    },
  },
];

function findDemoUser(email: string) {
  return DEMO_USERS.find((u) => u.email.toLowerCase() === email.toLowerCase());
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      pendingEmail: null,
      twoFactorRequired: false,
      emailVerifyRequired: false,
      passwordExpired: false,

      login: (email, _password) => {
        // Demo: accept any email/password. If matches a demo admin/user, use that profile; else fabricate a standard user.
        const matched = findDemoUser(email);
        let user: AuthUser;
        if (matched) {
          user = { ...matched.user, lastLogin: new Date().toISOString() };
        } else {
          user = {
            id: "u-" + Math.random().toString(36).slice(2, 9),
            fullName: email.split("@")[0].replace(/[._-]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()) || "New User",
            email,
            company: "Your Company",
            country: "Italy",
            role: "user",
            twoFactorEnabled: false,
            registeredAt: new Date().toISOString(),
            registeredTime: new Date().toTimeString().slice(0, 5),
            lastLogin: new Date().toISOString(),
            passwordExpiresAt: new Date(Date.now() + 365 * 24 * 3600 * 1000).toISOString(),
            language: "en",
          };
        }
        // If 2FA enabled → require second step
        if (user.twoFactorEnabled) {
          set({ pendingEmail: email, twoFactorRequired: true });
          return { ok: false, needTwoFactor: true };
        }
        set({ user, twoFactorRequired: false, emailVerifyRequired: false, passwordExpired: false });
        return { ok: true };
      },

      verifyTwoFactor: (_code) => {
        const email = get().pendingEmail;
        if (!email) return false;
        const matched = findDemoUser(email);
        const user: AuthUser = matched
          ? { ...matched.user, lastLogin: new Date().toISOString() }
          : {
              id: "u-" + Math.random().toString(36).slice(2, 9),
              fullName: email.split("@")[0],
              email,
              company: "Your Company",
              country: "Italy",
              role: "user",
              twoFactorEnabled: true,
              registeredAt: new Date().toISOString(),
              registeredTime: new Date().toTimeString().slice(0, 5),
              lastLogin: new Date().toISOString(),
              passwordExpiresAt: new Date(Date.now() + 365 * 24 * 3600 * 1000).toISOString(),
              language: "en",
            };
        set({ user, pendingEmail: null, twoFactorRequired: false });
        return true;
      },

      verifyEmail: (_code) => {
        // Activate the stashed pending user after successful email verification
        let user: AuthUser | null = null;
        if (typeof window !== "undefined") {
          const stashed = window.sessionStorage.getItem("patapo-pending-user");
          if (stashed) {
            try {
              user = JSON.parse(stashed) as AuthUser;
            } catch {
              user = null;
            }
            window.sessionStorage.removeItem("patapo-pending-user");
          }
        }
        set({ emailVerifyRequired: false, user, pendingEmail: null });
        return true;
      },

      register: ({ fullName, email, _password, company, country, role }) => {
        // After register, require email verification
        const user: AuthUser = {
          id: "u-" + Math.random().toString(36).slice(2, 9),
          fullName,
          email,
          company,
          country,
          role,
          twoFactorEnabled: false,
          registeredAt: new Date().toISOString(),
          registeredTime: new Date().toTimeString().slice(0, 5),
          lastLogin: new Date().toISOString(),
          passwordExpiresAt: new Date(Date.now() + 365 * 24 * 3600 * 1000).toISOString(),
          language: "en",
        };
        set({ pendingEmail: email, emailVerifyRequired: true });
        // Stash user to activate after verify
        if (typeof window !== "undefined") {
          window.sessionStorage.setItem("patapo-pending-user", JSON.stringify(user));
        }
        return { ok: true, needVerify: true };
      },

      logout: () => {
        set({ user: null, pendingEmail: null, twoFactorRequired: false, emailVerifyRequired: false, passwordExpired: false });
      },

      resetPassword: (_email) => {
        // Demo: always succeed
        return true;
      },

      confirmPasswordReset: (_password) => {
        set({ passwordExpired: false });
        return true;
      },

      renewExpiredPassword: (_password) => {
        const user = get().user;
        if (user) {
          set({
            user: { ...user, passwordExpiresAt: new Date(Date.now() + 365 * 24 * 3600 * 1000).toISOString() },
            passwordExpired: false,
          });
        }
        set({ passwordExpired: false });
        return true;
      },

      updateUser: (patch) => {
        const user = get().user;
        if (user) set({ user: { ...user, ...patch } });
      },

      toggleTwoFactor: () => {
        const user = get().user;
        if (user) set({ user: { ...user, twoFactorEnabled: !user.twoFactorEnabled } });
      },
    }),
    {
      name: "patapo-auth",
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ user: s.user }),
    }
  )
);

// ============ Notifications store ============
export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  time: string;
  read: boolean;
  type: "info" | "warning" | "success" | "error";
}

interface NotificationState {
  items: NotificationItem[];
  markAllRead: () => void;
  markRead: (id: string) => void;
  add: (n: Omit<NotificationItem, "id" | "time" | "read">) => void;
}

export const useNotificationStore = create<NotificationState>()(
  persist(
    (set) => ({
      items: [
        {
          id: "n1",
          title: "OEE dropped 4.2% on Line A",
          body: "Patapo AI detected a performance decline between 14:00 and 16:00. Possible cause: tooling wear on CNC-03.",
          time: "10 min ago",
          read: false,
          type: "warning",
        },
        {
          id: "n2",
          title: "Weekly report ready",
          body: "Your weekly executive summary for Week 27 is available for download.",
          time: "2 hours ago",
          read: false,
          type: "success",
        },
        {
          id: "n3",
          title: "Dataset cleaned",
          body: "production_2025_07.csv — 1,284 duplicates removed, 23 anomalies flagged.",
          time: "Yesterday",
          read: true,
          type: "info",
        },
        {
          id: "n4",
          title: "Password expires in 14 days",
          body: "Please renew your password before July 21 to keep your account secure.",
          time: "Yesterday",
          read: true,
          type: "warning",
        },
      ],
      markAllRead: () => set((s) => ({ items: s.items.map((i) => ({ ...i, read: true })) })),
      markRead: (id) => set((s) => ({ items: s.items.map((i) => (i.id === id ? { ...i, read: true } : i)) })),
      add: (n) =>
        set((s) => ({
          items: [{ ...n, id: "n" + Date.now(), time: "Just now", read: false }, ...s.items],
        })),
    }),
    {
      name: "patapo-notifications",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
