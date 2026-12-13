"use client";

import { motion } from "framer-motion";
import {
  LayoutDashboard, Target, Gauge, ClipboardCheck, TrendingUp, Sparkles,
  Mail, Phone, MapPin, MessageSquare, Send, Building2, Users, Shield,
  Rocket, Heart, Eye, Lightbulb, Globe, ArrowRight, CheckCircle2, RefreshCw,
} from "lucide-react";
import { useI18n } from "@/i18n/useI18n";
import { useAppStore } from "@/store";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CookieConsent } from "@/components/layout/CookieConsent";

type PublicViewType = "services" | "pricing" | "about" | "contact";

export function PublicPage({ view }: { view: PublicViewType }) {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        {view === "services" && <ServicesPage />}
        {view === "pricing" && <PricingPage />}
        {view === "about" && <AboutPage />}
        {view === "contact" && <ContactPage />}
      </main>
      <Footer />
      <CookieConsent />
    </>
  );
}

// =================== SERVICES PAGE ===================
const SERVICES = [
  { key: "s1", icon: LayoutDashboard, features: ["Real-time KPI dashboards", "Drag-and-drop widgets", "Share with management", "Mobile-responsive"] },
  { key: "s2", icon: Target, features: ["Custom KPI builder", "Strategic alignment", "Threshold alerts", "Historical tracking"] },
  { key: "s3", icon: Gauge, features: ["Availability analysis", "Performance tracking", "Quality metrics", "Benchmark by line/shift"] },
  { key: "s4", icon: ClipboardCheck, features: ["Automated reports", "Trend detection", "Root cause hints", "PDF / PNG export"] },
  { key: "s5", icon: TrendingUp, features: ["Shift comparison", "Day-over-day trends", "Anomaly surfacing", "Forecasting"] },
  { key: "s6", icon: Sparkles, features: ["Prioritized actions", "Context-aware", "Maintenance predictions", "Bottleneck forecasting"] },
];

function ServicesPage() {
  const { t } = useI18n();
  const { setView } = useAppStore();
  return (
    <div className="py-12 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-3">Services</span>
          <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-balance">{t("services.title")}</h1>
          <p className="mt-4 text-base md:text-lg text-muted-foreground text-pretty">{t("services.subtitle")}</p>
        </motion.div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div key={s.key} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                <Card className="glass-card border-border/40 h-full card-lift">
                  <CardHeader>
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary mb-2">
                      <Icon className="h-5 w-5" />
                    </span>
                    <CardTitle className="text-lg">{t(`services.${s.key}.title`)}</CardTitle>
                    <CardDescription className="text-sm">{t(`services.${s.key}.desc`)}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-1.5 mb-4">
                      {s.features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-xs text-muted-foreground">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <Button size="sm" variant="outline" className="w-full" onClick={() => setView("register")}>
                      {t("services.cta")}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// =================== PRICING PAGE ===================
function PricingPage() {
  const { t } = useI18n();
  const { setView } = useAppStore();
  const hourlyFeatures = ["f1", "f2", "f3", "f5", "f9"];
  const monthlyFeatures = ["f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "f10"];

  return (
    <div className="py-12 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl mx-auto text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-3">Pricing</span>
          <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-balance">{t("pricing.title")}</h1>
          <p className="mt-4 text-base md:text-lg text-muted-foreground text-pretty">{t("pricing.subtitle")}</p>
        </motion.div>
        <div className="mt-12 grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <Card className="glass-card border-border/40 h-full card-lift">
            <CardHeader>
              <CardTitle className="text-xl flex items-center gap-2">{t("pricing.hourly")}</CardTitle>
              <CardDescription>{t("pricing.hourly.desc")}</CardDescription>
              <div className="mt-3">
                <span className="font-display text-3xl font-bold">{t("pricing.hourly.price")}</span>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-xs uppercase tracking-wider text-muted-foreground mb-3">{t("pricing.consulting.includes")}</p>
              <ul className="space-y-2 mb-5">
                {hourlyFeatures.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                    {t(`pricing.${f}`)}
                  </li>
                ))}
              </ul>
              <Button variant="outline" className="w-full" onClick={() => setView("contact")}>{t("pricing.cta")}</Button>
            </CardContent>
          </Card>
          <Card className="relative glass-strong border-primary/30 h-full card-lift overflow-hidden">
            <div className="absolute top-0 right-0 px-3 py-1 bg-gradient-to-r from-sky-500 to-indigo-500 text-white text-[10px] font-bold uppercase tracking-wider rounded-bl-xl">
              {t("pricing.monthly")}
            </div>
            <CardHeader>
              <CardTitle className="text-xl">Monthly Subscription</CardTitle>
              <CardDescription>{t("pricing.subscription.desc")}</CardDescription>
              <div className="mt-3">
                <span className="font-display text-3xl font-bold">{t("pricing.subscription.price")}</span>
                <span className="text-sm text-muted-foreground ml-1">{t("pricing.billed")}</span>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-xs uppercase tracking-wider text-muted-foreground mb-3">{t("pricing.subscription.includes")}</p>
              <ul className="space-y-2 mb-5">
                {monthlyFeatures.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                    {t(`pricing.${f}`)}
                  </li>
                ))}
              </ul>
              <Button className="btn-brand-gradient text-white w-full" onClick={() => setView("register")}>{t("pricing.cta")}</Button>
              <p className="text-[11px] text-center text-muted-foreground mt-2">{t("pricing.guarantee")}</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

// =================== ABOUT PAGE ===================
function AboutPage() {
  const { t } = useI18n();
  return (
    <div className="py-12 md:py-20">
      <div className="mx-auto max-w-5xl px-4 md:px-6">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-3">About</span>
          <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-balance">{t("about.title")}</h1>
          <p className="mt-4 text-base md:text-lg text-muted-foreground text-pretty">{t("about.subtitle")}</p>
        </motion.div>

        <div className="mt-12 grid md:grid-cols-2 gap-6">
          <Card className="glass-card border-border/40">
            <CardHeader>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary mb-2"><Rocket className="h-5 w-5" /></span>
              <CardTitle>{t("about.mission.title")}</CardTitle>
            </CardHeader>
            <CardContent><p className="text-sm text-muted-foreground leading-relaxed">{t("about.mission.body")}</p></CardContent>
          </Card>
          <Card className="glass-card border-border/40">
            <CardHeader>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary mb-2"><Eye className="h-5 w-5" /></span>
              <CardTitle>{t("about.vision.title")}</CardTitle>
            </CardHeader>
            <CardContent><p className="text-sm text-muted-foreground leading-relaxed">{t("about.vision.body")}</p></CardContent>
          </Card>
        </div>

        <h2 className="mt-16 font-display text-2xl md:text-3xl font-bold">{t("about.values.title")}</h2>
        <div className="mt-6 grid sm:grid-cols-2 gap-4">
          {[
            { k: "v1", icon: Building2 },
            { k: "v2", icon: Shield },
            { k: "v3", icon: Heart },
            { k: "v4", icon: Globe },
          ].map(({ k, icon: Icon }) => (
            <Card key={k} className="glass-card border-border/40 card-lift">
              <CardContent className="pt-6">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary mb-3"><Icon className="h-5 w-5" /></span>
                <h3 className="font-semibold mb-1.5">{t(`about.values.${k}.title`)}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{t(`about.values.${k}.body`)}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <h2 className="mt-16 font-display text-2xl md:text-3xl font-bold">{t("about.why.title")}</h2>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { k: "w1", icon: Users },
            { k: "w2", icon: Rocket },
            { k: "w3", icon: Building2 },
            { k: "w4", icon: Shield },
          ].map(({ k, icon: Icon }) => (
            <Card key={k} className="glass-card border-border/40 card-lift h-full">
              <CardContent className="pt-6">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary mb-3"><Icon className="h-5 w-5" /></span>
                <h3 className="font-semibold text-sm mb-1.5">{t(`about.why.${k}.title`)}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{t(`about.why.${k}.body`)}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { k: "s1", value: "240+", icon: Building2 },
            { k: "s2", value: "1.2M+", icon: TrendingUp },
            { k: "s3", value: "85K+", icon: Sparkles },
            { k: "s4", value: "3", icon: Globe },
          ].map(({ k, value, icon: Icon }) => (
            <div key={k} className="glass-card rounded-2xl p-5 text-center">
              <Icon className="h-5 w-5 text-primary mx-auto mb-2" />
              <div className="font-display text-2xl font-bold text-gradient-brand">{value}</div>
              <div className="text-xs text-muted-foreground mt-1">{t(`about.stats.${k}`)}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// =================== CONTACT PAGE ===================
function ContactPage() {
  const { t } = useI18n();
  const { setAiOpen } = useAppStore();
  const [sending, setSending] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      toast.success(t("contact.form.success"));
      (e.target as HTMLFormElement).reset();
    }, 1100);
  };

  return (
    <div className="py-12 md:py-20 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 -z-10 bg-aurora opacity-50" />
      <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-sky-300/20 blur-3xl animate-float-slow -z-10" />
      <div className="absolute -bottom-20 -right-20 h-80 w-80 rounded-full bg-indigo-300/20 blur-3xl animate-float -z-10" />

      <div className="mx-auto max-w-7xl px-4 md:px-6">
        {/* Hero header */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl mb-10">
          <span className="inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 text-xs font-medium text-muted-foreground mb-4">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-500" />
            </span>
            Contact
          </span>
          <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-balance">
            {t("contact.title")}
          </h1>
          <p className="mt-4 text-base md:text-lg text-muted-foreground text-pretty">{t("contact.subtitle")}</p>
        </motion.div>

        {/* Prominent Adeo Turatsinze contact banner */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-8">
          <Card className="glass-strong border-primary/30 overflow-hidden">
            <div className="absolute top-0 right-0 px-3 py-1 bg-gradient-to-r from-sky-500 to-indigo-500 text-white text-[10px] font-bold uppercase tracking-wider rounded-bl-lg">
              Direct contact
            </div>
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row items-start md:items-center gap-5">
                {/* Avatar */}
                <div className="shrink-0">
                  <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-sky-400 to-indigo-500 flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                    AT
                  </div>
                </div>
                {/* Name + role */}
                <div className="flex-1 min-w-0">
                  <h2 className="font-display text-xl font-bold">Adeo Turatsinze</h2>
                  <p className="text-sm text-muted-foreground mt-0.5">Founder & Administrator — Patapo AI</p>
                  <p className="text-xs text-muted-foreground/70 mt-2">For any question, contact Adeo Turatsinze directly:</p>
                </div>
                {/* Contact actions */}
                <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
                  <a href="mailto:adeopatapo@gmail.com" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl btn-brand-gradient text-white text-sm font-medium glow-hover">
                    <Mail className="h-4 w-4" />
                    <span className="flex flex-col items-start leading-tight">
                      <span className="text-[10px] opacity-80 uppercase tracking-wider">Email</span>
                      <span>adeopatapo@gmail.com</span>
                    </span>
                  </a>
                  <a href="tel:+393663786189" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl glass-card border-border/40 text-sm font-medium hover:border-primary/40 transition-colors">
                    <Phone className="h-4 w-4 text-primary" />
                    <span className="flex flex-col items-start leading-tight">
                      <span className="text-[10px] text-muted-foreground uppercase tracking-wider">Phone</span>
                      <span>+39 366 378 6189</span>
                    </span>
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Form — optimized */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="lg:col-span-2">
            <Card className="glass-card border-border/40 h-full">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Send className="h-4 w-4 text-primary" />
                  Send us a message
                </CardTitle>
                <CardDescription className="text-xs">
                  Fill out the form below and we'll get back to you within one business day.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={submit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label={t("contact.form.name")} id="name" required><Input id="name" required placeholder="Your full name" /></Field>
                    <Field label={t("contact.form.email")} id="email" required><Input id="email" type="email" required placeholder="you@company.com" /></Field>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label={t("contact.form.company")} id="company"><Input id="company" placeholder="Company name" /></Field>
                    <Field label={t("contact.form.size")} id="size">
                      <Select><SelectTrigger id="size"><SelectValue placeholder={t("contact.form.size")} /></SelectTrigger><SelectContent>
                        <SelectItem value="small">{t("contact.form.size.small")}</SelectItem>
                        <SelectItem value="medium">{t("contact.form.size.medium")}</SelectItem>
                        <SelectItem value="large">{t("contact.form.size.large")}</SelectItem>
                        <SelectItem value="enterprise">{t("contact.form.size.enterprise")}</SelectItem>
                      </SelectContent></Select>
                    </Field>
                  </div>
                  <Field label={t("contact.form.subject")} id="subject" required><Input id="subject" required placeholder="How can we help?" /></Field>
                  <Field label={t("contact.form.message")} id="message" required><Textarea id="message" rows={5} required placeholder="Tell us about your project, your production data, or any question you have…" /></Field>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                    <Button type="submit" disabled={sending} className="btn-brand-gradient text-white">
                      {sending ? (<><RefreshCw className="h-4 w-4 animate-spin" />{t("contact.form.sending")}</>) : (<><Send className="h-4 w-4" />{t("contact.form.send")}</>)}
                    </Button>
                    <p className="text-[11px] text-muted-foreground">
                      We typically reply within <span className="font-medium text-foreground">2 business hours</span>.
                    </p>
                  </div>
                </form>
              </CardContent>
            </Card>
          </motion.div>

          {/* Channels + Map — optimized */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="space-y-4">
            <Card className="glass-card border-border/40">
              <CardHeader className="pb-3"><CardTitle className="text-base">{t("contact.channels.title")}</CardTitle></CardHeader>
              <CardContent className="space-y-2">
                <Channel icon={Mail} label={t("contact.channels.email")} value="adeopatapo@gmail.com" href="mailto:adeopatapo@gmail.com" />
                <Channel icon={Phone} label={t("contact.channels.phone")} value="+39 366 378 6189" href="tel:+393663786189" />
                <Channel icon={MessageSquare} label={t("contact.channels.chat")} value="Live chat 9–18 CET" onClick={() => setAiOpen(true)} />
                <Channel icon={MapPin} label={t("contact.channels.office")} value="Strada Piana 6, Piasco (CN), Italia" />
              </CardContent>
            </Card>

            {/* Map card */}
            <Card className="glass-card border-border/40 overflow-hidden">
              <div className="relative h-44 bg-gradient-to-br from-sky-100 to-indigo-100 dark:from-sky-950/40 dark:to-indigo-950/40">
                <div className="absolute inset-0 bg-grid opacity-40" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/15 text-primary mb-2 pulse-ring relative">
                      <MapPin className="h-6 w-6" />
                    </span>
                    <p className="text-sm font-semibold">{t("contact.map.title")}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">Piasco (CN), Italia</p>
                  </div>
                </div>
                {/* Decorative roads */}
                <svg className="absolute inset-0 w-full h-full opacity-30" preserveAspectRatio="none">
                  <path d="M0,60 Q100,80 200,40 T400,80" stroke="#0EA5E9" strokeWidth="1.5" fill="none" />
                  <path d="M0,120 L150,140 L300,110 L400,140" stroke="#6366F1" strokeWidth="1.5" fill="none" />
                  <path d="M50,0 L80,80 L120,160" stroke="#22D3EE" strokeWidth="1" fill="none" opacity="0.5" />
                </svg>
              </div>
            </Card>

            {/* Response time card */}
            <Card className="glass-card border-border/40">
              <CardContent className="p-4 flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 shrink-0">
                  <CheckCircle2 className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-medium">Fast response guarantee</p>
                  <p className="text-xs text-muted-foreground mt-0.5">All messages are reviewed personally by Adeo Turatsinze.</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, id, required, children }: { label: string; id: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <Label htmlFor={id} className="text-xs font-medium mb-1.5 block">
        {label}{required && <span className="text-destructive ml-0.5">*</span>}
      </Label>
      {children}
    </div>
  );
}

function Channel({ icon: Icon, label, value, onClick, href }: { icon: any; label: string; value: string; onClick?: () => void; href?: string }) {
  const content = (
    <>
      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary shrink-0"><Icon className="h-4 w-4" /></span>
      <div className="min-w-0">
        <div className="text-[11px] text-muted-foreground">{label}</div>
        <div className="text-sm font-medium truncate">{value}</div>
      </div>
    </>
  );
  const className = "flex items-center gap-3 text-left w-full hover:bg-muted/40 rounded-lg p-2 -m-2 transition-colors";
  if (href) {
    return <a href={href} className={className}>{content}</a>;
  }
  return <button onClick={onClick} className={className}>{content}</button>;
}
