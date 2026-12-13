"use client";

import { useEffect } from "react";
import { useAppStore, useAuthStore } from "@/store";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CookieConsent } from "@/components/layout/CookieConsent";
import { CursorGlow } from "@/components/layout/CursorGlow";
import { AIAssistant } from "@/components/layout/AIAssistant";
import { HomePage } from "@/components/views/HomePage";
import { AuthView } from "@/components/views/AuthView";
import { PortalView } from "@/components/views/PortalView";
import { PublicPage } from "@/components/views/PublicPage";
import { cn } from "@/lib/utils";

export function AppShell() {
  const { view, theme, setView } = useAppStore();
  const { user } = useAuthStore();

  // Sync theme on mount
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.classList.toggle("dark", theme === "dark");
    }
  }, [theme]);

  // Sync view from URL hash on initial load
  useEffect(() => {
    if (typeof window === "undefined") return;
    const hash = window.location.hash.replace(/^#\/?/, "");
    if (hash) {
      const valid: string[] = [
        "home", "services", "pricing", "about", "contact",
        "login", "register", "forgot", "reset", "verify", "expired", "twofactor",
        "dashboard", "projects", "datasets", "reports", "history", "notifications",
        "invoices", "profile", "apikeys", "settings", "support",
        "admin", "admin-users", "admin-datasets", "admin-audit", "admin-logins",
        "admin-sessions", "admin-subscriptions", "admin-notifications",
        "admin-analytics", "admin-storage", "admin-ai", "admin-health",
      ];
      if (valid.includes(hash)) setView(hash as never);
    }
  }, []);

  // Auth-gate portal / admin views
  const isAuthedView = ![
    "home", "services", "pricing", "about", "contact",
  ].includes(view);

  const isPortalOrAdmin = ![
    "home", "services", "pricing", "about", "contact",
    "login", "register", "forgot", "reset", "verify", "expired", "twofactor",
  ].includes(view);

  // If trying to access portal/admin without auth → bounce to login
  useEffect(() => {
    if (isPortalOrAdmin && !user) {
      setView("login");
    }
  }, [isPortalOrAdmin, user, setView]);

  // Render by category
  let content: React.ReactNode = null;
  let showChrome = true; // navbar + footer

  if (view === "home") {
    content = <HomePage />;
  } else if (["services", "pricing", "about", "contact"].includes(view)) {
    content = <PublicPage view={view as never} />;
  } else if ([
    "login", "register", "forgot", "reset", "verify", "expired", "twofactor",
  ].includes(view)) {
    content = <AuthView view={view as never} />;
    showChrome = false;
  } else if (isPortalOrAdmin && user) {
    content = <PortalView view={view as never} />;
    showChrome = false;
  }

  return (
    <div className="relative min-h-screen flex flex-col">
      <CursorGlow />
      {showChrome && <Navbar />}
      <main className={cn("flex-1", showChrome ? "" : "")}>{content}</main>
      {showChrome && <Footer />}
      <CookieConsent />
      <AIAssistant />
    </div>
  );
}
