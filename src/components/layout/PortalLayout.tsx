"use client";

import { useState } from "react";
import {
  LayoutDashboard, FolderKanban, Database, FileText, History, Bell,
  Receipt, UserCircle, KeyRound, Settings, LifeBuoy, Shield, Menu, X,
  Search, Globe, Sun, Moon, ChevronDown,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useI18n } from "@/i18n/useI18n";
import { useAppStore, useAuthStore, useNotificationStore } from "@/store";
import { Logo } from "@/components/brand/Logo";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import type { Locale } from "@/i18n/translations";
import { LOCALES, LOCALE_FLAGS, LOCALE_LABELS } from "@/i18n/translations";

interface NavItem {
  key: string;
  view: string;
  icon: any;
}

const USER_NAV: NavItem[] = [
  { key: "dashboard", view: "dashboard", icon: LayoutDashboard },
  { key: "projects", view: "projects", icon: FolderKanban },
  { key: "datasets", view: "datasets", icon: Database },
  { key: "reports", view: "reports", icon: FileText },
  { key: "history", view: "history", icon: History },
  { key: "notifications", view: "notifications", icon: Bell },
  { key: "invoices", view: "invoices", icon: Receipt },
  { key: "profile", view: "profile", icon: UserCircle },
  { key: "apiKeys", view: "apikeys", icon: KeyRound },
  { key: "settings", view: "settings", icon: Settings },
  { key: "support", view: "support", icon: LifeBuoy },
];

const ADMIN_NAV: NavItem[] = [
  { key: "admin", view: "admin", icon: Shield },
  { key: "admin-users", view: "admin-users", icon: UserCircle },
  { key: "admin-datasets", view: "admin-datasets", icon: Database },
  { key: "admin-audit", view: "admin-audit", icon: History },
  { key: "admin-logins", view: "admin-logins", icon: FileText },
  { key: "admin-sessions", view: "admin-sessions", icon: LayoutDashboard },
  { key: "admin-subscriptions", view: "admin-subscriptions", icon: Receipt },
  { key: "admin-notifications", view: "admin-notifications", icon: Bell },
  { key: "admin-analytics", view: "admin-analytics", icon: LayoutDashboard },
  { key: "admin-storage", view: "admin-storage", icon: Database },
  { key: "admin-ai", view: "admin-ai", icon: Shield },
  { key: "admin-health", view: "admin-health", icon: LifeBuoy },
];

export function PortalLayout({ children, isAdmin = false }: { children: React.ReactNode; isAdmin?: boolean }) {
  const { t, locale, setLocale } = useI18n();
  const { view, setView, theme, toggleTheme } = useAppStore();
  const { user, logout } = useAuthStore();
  const { items: notifications, markAllRead } = useNotificationStore();
  const [mobileSidebar, setMobileSidebar] = useState(false);
  const unread = notifications.filter((n) => !n.read).length;

  const nav = isAdmin ? ADMIN_NAV : USER_NAV;

  // Close mobile sidebar when navigating — handled in onClick handlers directly

  return (
    <div className="min-h-screen flex bg-muted/20">
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed lg:sticky top-0 inset-y-0 z-40 w-64 shrink-0 border-r border-border/60 bg-background/80 backdrop-blur-xl transition-transform lg:translate-x-0 h-screen flex flex-col",
          mobileSidebar ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="h-14 flex items-center justify-between px-4 border-b border-border/40">
          <Logo size={30} onClick={() => setView(isAdmin ? "admin" : "dashboard")} />
          <button onClick={() => setMobileSidebar(false)} className="lg:hidden h-8 w-8 inline-flex items-center justify-center rounded-lg hover:bg-muted">
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto no-scrollbar p-3 space-y-0.5">
          <p className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            {isAdmin ? t("admin.title") : t("portal.welcome")}
          </p>
          {nav.map((item) => {
            const Icon = item.icon;
            const isActive = view === item.view;
            const label = isAdmin ? t(`admin.nav.${item.key.replace("admin-", "") || "dashboard"}`) : t(`portal.nav.${item.key}`);
            return (
              <button
                key={item.view}
                onClick={() => { setView(item.view as never); setMobileSidebar(false); }}
                className={cn(
                  "w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="flex-1 text-left">{label}</span>
                {item.key === "notifications" && unread > 0 && (
                  <Badge className="bg-primary text-primary-foreground text-[10px] h-4 min-w-4 px-1 justify-center">{unread}</Badge>
                )}
                {isActive && <motion.span layoutId="side-active" className="h-1.5 w-1.5 rounded-full bg-primary" />}
              </button>
            );
          })}
          {!isAdmin && user?.role === "admin" && (
            <>
              <div className="h-px bg-border my-2" />
              <button
                onClick={() => setView("admin")}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors"
              >
                <Shield className="h-4 w-4 shrink-0" />
                <span className="flex-1 text-left">{t("portal.nav.admin")}</span>
              </button>
            </>
          )}
        </nav>

        <div className="p-3 border-t border-border/40">
          <Button
            variant="outline"
            size="sm"
            className="w-full justify-start"
            onClick={() => { logout(); setView("home"); }}
          >
            <X className="h-4 w-4" />
            {t("auth.logout")}
          </Button>
        </div>
      </aside>

      {/* Mobile overlay */}
      {mobileSidebar && (
        <div className="fixed inset-0 z-30 bg-background/60 backdrop-blur-sm lg:hidden" onClick={() => setMobileSidebar(false)} />
      )}

      {/* Main */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top bar */}
        <header className="sticky top-0 z-30 h-14 glass-nav border-b border-border/40 flex items-center gap-3 px-4">
          <button onClick={() => setMobileSidebar(true)} className="lg:hidden h-9 w-9 inline-flex items-center justify-center rounded-lg hover:bg-muted">
            <Menu className="h-4 w-4" />
          </button>
          <div className="relative flex-1 max-w-md hidden sm:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder={t("portal.search")} className="pl-9 h-9 bg-background/60" />
          </div>
          <div className="flex-1 sm:hidden" />

          {/* Language */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="h-9 px-2.5 inline-flex items-center gap-1 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-muted/60">
                <Globe className="h-4 w-4" />
                <span className="hidden sm:inline">{LOCALE_FLAGS[locale]}</span>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {LOCALES.map((l) => (
                <DropdownMenuItem key={l} onClick={() => setLocale(l as Locale)} className={cn(l === locale && "bg-accent")}>
                  {LOCALE_LABELS[l]} <span className="ml-auto text-xs text-muted-foreground">{LOCALE_FLAGS[l]}</span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Theme */}
          <button onClick={toggleTheme} className="h-9 w-9 inline-flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/60">
            {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>

          {/* Notifications */}
          {isAdmin ? null : (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="relative h-9 w-9 inline-flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/60">
                  <Bell className="h-4 w-4" />
                  {unread > 0 && (
                    <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-primary" />
                  )}
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80 p-0">
                <div className="flex items-center justify-between px-3 py-2 border-b">
                  <span className="text-sm font-semibold">{t("notifications.title")}</span>
                  <button onClick={markAllRead} className="text-[11px] text-primary hover:underline">{t("notifications.markAllRead")}</button>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notifications.slice(0, 5).map((n) => (
                    <div key={n.id} className={cn("px-3 py-2 border-b last:border-b-0 hover:bg-muted/40", !n.read && "bg-primary/5")}>
                      <div className="flex items-start gap-2">
                        <span className={cn(
                          "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs",
                          n.type === "warning" && "bg-amber-500/10 text-amber-600",
                          n.type === "success" && "bg-emerald-500/10 text-emerald-600",
                          n.type === "info" && "bg-sky-500/10 text-sky-600",
                          n.type === "error" && "bg-red-500/10 text-red-600",
                        )}>
                          <Bell className="h-3.5 w-3.5" />
                        </span>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-medium truncate">{n.title}</p>
                          <p className="text-[11px] text-muted-foreground line-clamp-2">{n.body}</p>
                          <p className="text-[10px] text-muted-foreground/70 mt-0.5">{n.time}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <button onClick={() => setView("notifications")} className="w-full text-center text-xs text-primary py-2 hover:bg-muted/40">
                  View all
                </button>
              </DropdownMenuContent>
            </DropdownMenu>
          )}

          {/* User menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="inline-flex items-center gap-2 rounded-full pl-1 pr-3 h-9 hover:bg-muted/60 transition-colors">
                <Avatar className="h-7 w-7">
                  <AvatarFallback className="bg-gradient-to-br from-sky-400 to-indigo-500 text-white text-xs font-bold">
                    {user?.fullName?.[0] ?? "U"}
                  </AvatarFallback>
                </Avatar>
                <span className="hidden md:inline text-sm font-medium">{user?.fullName?.split(" ")[0]}</span>
                <ChevronDown className="h-3 w-3 text-muted-foreground" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>
                <div className="flex flex-col">
                  <span className="text-sm font-medium">{user?.fullName}</span>
                  <span className="text-xs text-muted-foreground">{user?.email}</span>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              {!isAdmin && (
                <>
                  <DropdownMenuItem onClick={() => setView("profile")}>{t("portal.nav.profile")}</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setView("settings")}>{t("portal.nav.settings")}</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setView("support")}>{t("portal.nav.support")}</DropdownMenuItem>
                  <DropdownMenuSeparator />
                </>
              )}
              <DropdownMenuItem onClick={() => setView("home")}>{t("portal.nav.backToSite")}</DropdownMenuItem>
              <DropdownMenuItem onClick={() => { logout(); setView("home"); }} className="text-destructive focus:text-destructive">
                {t("auth.logout")}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>

        <main className="flex-1 p-4 md:p-6 max-w-[1600px] w-full mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={view}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

export function PageHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
      <div>
        <h1 className="font-display text-2xl md:text-3xl font-bold tracking-tight">{title}</h1>
        {subtitle && <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}
