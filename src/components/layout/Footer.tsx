"use client";

import { useState } from "react";
import {
  Twitter,
  Linkedin,
  Github,
  Youtube,
  Mail,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { useI18n } from "@/i18n/useI18n";
import { useAppStore } from "@/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

export function Footer() {
  const { t } = useI18n();
  const { setView, scrollToHomeSection } = useAppStore();
  const [email, setEmail] = useState("");

  const go = (section: string) => {
    if (["services", "pricing", "about", "contact"].includes(section)) {
      scrollToHomeSection(section);
    } else {
      setView(section as never);
    }
  };

  const subscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    toast.success(t("footer.newsletter.success"));
    setEmail("");
  };

  return (
    <footer className="relative mt-24 border-t border-border/60 bg-gradient-to-b from-background via-background to-muted/30">
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-16">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand + newsletter */}
          <div className="md:col-span-5 space-y-5">
            <Logo size={36} />
            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm text-pretty">
              {t("footer.tagline")}
            </p>
            <form onSubmit={subscribe} className="flex max-w-md gap-2">
              <Input
                type="email"
                required
                placeholder={t("footer.newsletter.placeholder")}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-background/60"
              />
              <Button type="submit" className="btn-brand-gradient text-white shrink-0">
                {t("footer.newsletter.subscribe")}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </form>
            <div className="flex items-center gap-2 pt-1">
              <SocialIcon href="#" label="Twitter"><Twitter className="h-4 w-4" /></SocialIcon>
              <SocialIcon href="#" label="LinkedIn"><Linkedin className="h-4 w-4" /></SocialIcon>
              <SocialIcon href="#" label="GitHub"><Github className="h-4 w-4" /></SocialIcon>
              <SocialIcon href="#" label="YouTube"><Youtube className="h-4 w-4" /></SocialIcon>
              <SocialIcon href="#" label="Email"><Mail className="h-4 w-4" /></SocialIcon>
            </div>
          </div>

          {/* Link columns */}
          <FooterCol
            title={t("footer.product")}
            links={[
              { label: t("nav.services"), onClick: () => go("services") },
              { label: t("nav.pricing"), onClick: () => go("pricing") },
              { label: t("nav.dashboard"), onClick: () => go("dashboard") },
              { label: t("ai.cta"), onClick: () => go("home") },
            ]}
          />
          <FooterCol
            title={t("footer.company")}
            links={[
              { label: t("nav.about"), onClick: () => go("about") },
              { label: t("nav.contact"), onClick: () => go("contact") },
              { label: t("nav.bookDemo"), onClick: () => go("contact") },
              { label: t("nav.startFree"), onClick: () => go("register") },
            ]}
          />
          <FooterCol
            title={t("footer.legal")}
            links={[
              { label: t("footer.privacy"), onClick: () => go("home") },
              { label: t("footer.cookies"), onClick: () => go("home") },
              { label: t("footer.gdpr"), onClick: () => go("home") },
              { label: t("footer.terms"), onClick: () => go("home") },
            ]}
          />
        </div>

        <div className="mt-12 pt-6 border-t border-border/60 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
            <span>© {new Date().getFullYear()} Patapo AI. {t("footer.rights")}</span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
              GDPR · WCAG 2.2 AA · SOC 2
            </span>
          </div>
          <span className="text-xs text-muted-foreground">{t("footer.madeWith")}</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: Array<{ label: string; onClick: () => void }>;
}) {
  return (
    <div className="md:col-span-2 space-y-3">
      <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground">{title}</h4>
      <ul className="space-y-2.5">
        {links.map((l, i) => (
          <li key={i}>
            <button
              onClick={l.onClick}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors text-left"
            >
              {l.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border/60 text-muted-foreground hover:text-foreground hover:border-primary/40 hover:bg-primary/5 transition-all"
    >
      {children}
    </a>
  );
}
