"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Globe,
  Sun,
  Moon,
  ChevronDown,
  Sparkles,
  LayoutDashboard,
} from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { useI18n } from "@/i18n/useI18n";
import { useAppStore, useAuthStore } from "@/store";
import { LOCALES, LOCALE_FLAGS, LOCALE_LABELS, type Locale } from "@/i18n/translations";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

const NAV_ITEMS: Array<{ key: string; section: string }> = [
  { key: "nav.home", section: "home" },
  { key: "nav.services", section: "services" },
  { key: "nav.pricing", section: "pricing" },
  { key: "nav.about", section: "about" },
  { key: "nav.contact", section: "contact" },
];

export function Navbar() {
  const { t, locale, setLocale } = useI18n();
  const { view, setView, scrollToHomeSection, theme, toggleTheme, mobileMenuOpen, setMobileMenuOpen } = useAppStore();
  const { user } = useAuthStore();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (item: { key: string; section: string }) => {
    if (item.section === "home") {
      scrollToHomeSection("hero");
    } else {
      // For "services", "pricing", etc. — navigate to home and scroll to section
      scrollToHomeSection(item.section);
    }
  };

  const isPortalView = ![
    "home", "services", "pricing", "about", "contact",
    "login", "register", "forgot", "reset", "verify", "expired", "twofactor",
  ].includes(view);

  // If in portal, navbar shows back-to-site + dashboard shortcut
  if (isPortalView && user) {
    return <PortalNavbar />;
  }

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-all duration-300",
          scrolled ? "py-2" : "py-3 md:py-4"
        )}
      >
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div
            className={cn(
              "flex items-center justify-between rounded-2xl px-3 md:px-5 py-2.5 transition-all duration-300",
              scrolled ? "glass-nav shadow-[0_8px_30px_-12px_rgba(14,116,144,0.18)]" : "bg-transparent"
            )}
          >
            <Logo onClick={() => handleNav(NAV_ITEMS[0])} size={34} />

            {/* Center nav */}
            <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  (item.section === "home" && view === "home") ||
                  (item.section !== "home" && view === item.section);
                return (
                  <button
                    key={item.section}
                    onClick={() => handleNav(item)}
                    className={cn(
                      "relative px-3.5 py-2 text-sm font-medium rounded-lg transition-colors",
                      isActive
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {t(item.key)}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-sky-500 to-indigo-500"
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Right side */}
            <div className="flex items-center gap-1.5">
              <LanguageSelector locale={locale} setLocale={setLocale} />
              <ThemeToggle theme={theme} toggle={toggleTheme} />

              {user ? (
                <Button
                  size="sm"
                  onClick={() => setView("dashboard")}
                  className="hidden sm:inline-flex btn-brand-gradient text-white ml-1"
                >
                  <LayoutDashboard className="h-4 w-4" />
                  {t("nav.dashboard")}
                </Button>
              ) : (
                <>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setView("login")}
                    className="hidden sm:inline-flex text-muted-foreground hover:text-foreground"
                  >
                    {t("nav.login")}
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => setView("register")}
                    className="hidden sm:inline-flex btn-brand-gradient text-white ml-1"
                  >
                    <Sparkles className="h-4 w-4" />
                    {t("nav.startFree")}
                  </Button>
                </>
              )}

              {/* Mobile menu toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg text-foreground hover:bg-muted/60 transition-colors"
                aria-label={t("nav.menu")}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-30 md:hidden"
          >
            <div
              className="absolute inset-0 bg-background/60 backdrop-blur-sm"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 26, stiffness: 220 }}
              className="absolute right-0 top-0 h-full w-[80vw] max-w-sm glass-strong shadow-2xl p-6 flex flex-col gap-2"
              aria-label="Mobile navigation"
            >
              <div className="flex items-center justify-between mb-4">
                <Logo size={32} />
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="h-9 w-9 inline-flex items-center justify-center rounded-lg hover:bg-muted/60"
                  aria-label={t("nav.close")}
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.section}
                  onClick={() => {
                    handleNav(item);
                    setMobileMenuOpen(false);
                  }}
                  className="text-left px-4 py-3 rounded-xl text-base font-medium text-foreground hover:bg-muted/60 transition-colors"
                >
                  {t(item.key)}
                </button>
              ))}
              <div className="h-px bg-border my-3" />
              {user ? (
                <Button onClick={() => { setView("dashboard"); setMobileMenuOpen(false); }} className="btn-brand-gradient text-white">
                  <LayoutDashboard className="h-4 w-4" />
                  {t("nav.dashboard")}
                </Button>
              ) : (
                <>
                  <Button variant="outline" onClick={() => { setView("login"); setMobileMenuOpen(false); }}>
                    {t("nav.login")}
                  </Button>
                  <Button onClick={() => { setView("register"); setMobileMenuOpen(false); }} className="btn-brand-gradient text-white">
                    <Sparkles className="h-4 w-4" />
                    {t("nav.startFree")}
                  </Button>
                </>
              )}
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function PortalNavbar() {
  const { t } = useI18n();
  const { setView, theme, toggleTheme } = useAppStore();
  const { user, logout } = useAuthStore();

  return (
    <header className="sticky top-0 z-40 glass-nav border-b border-border/40">
      <div className="mx-auto max-w-[1600px] px-4 md:px-6 h-14 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Logo size={30} onClick={() => setView("dashboard")} />
          <span className="hidden md:inline text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium">
            {user?.role === "admin" ? t("auth.role.admin") : t("auth.role.user")}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={() => setView("home")} className="text-muted-foreground">
            {t("portal.nav.backToSite")}
          </Button>
          <ThemeToggle theme={theme} toggle={toggleTheme} />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="inline-flex items-center gap-2 rounded-full pl-1 pr-3 py-1 hover:bg-muted/60 transition-colors">
                <span className="h-7 w-7 rounded-full bg-gradient-to-br from-sky-400 to-indigo-500 inline-flex items-center justify-center text-white text-xs font-bold">
                  {user?.fullName?.[0] ?? "U"}
                </span>
                <span className="hidden sm:inline text-sm font-medium text-foreground">{user?.fullName?.split(" ")[0]}</span>
                <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col">
                  <span className="text-sm font-medium">{user?.fullName}</span>
                  <span className="text-xs text-muted-foreground">{user?.email}</span>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => setView("profile")}>{t("portal.nav.profile")}</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setView("settings")}>{t("portal.nav.settings")}</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setView("support")}>{t("portal.nav.support")}</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() => {
                  logout();
                  setView("home");
                }}
                className="text-destructive focus:text-destructive"
              >
                {t("auth.logout")}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}

function LanguageSelector({
  locale,
  setLocale,
}: {
  locale: Locale;
  setLocale: (l: Locale) => void;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          className="inline-flex h-9 items-center gap-1 rounded-lg px-2.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors"
          aria-label="Select language"
        >
          <Globe className="h-4 w-4" />
          <span className="hidden sm:inline">{LOCALE_FLAGS[locale]}</span>
          <ChevronDown className="h-3 w-3" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[140px]">
        {LOCALES.map((l) => (
          <DropdownMenuItem
            key={l}
            onClick={() => setLocale(l)}
            className={cn("flex items-center justify-between", l === locale && "bg-accent")}
          >
            <span>{LOCALE_LABELS[l]}</span>
            <span className="text-xs text-muted-foreground">{LOCALE_FLAGS[l]}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function ThemeToggle({ theme, toggle }: { theme: "light" | "dark"; toggle: () => void }) {
  return (
    <button
      onClick={toggle}
      className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors"
      aria-label="Toggle theme"
    >
      <motion.span
        key={theme}
        initial={{ rotate: -90, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        transition={{ duration: 0.25 }}
      >
        {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
      </motion.span>
    </button>
  );
}
