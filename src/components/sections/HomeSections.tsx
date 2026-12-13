"use client";

import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  LayoutDashboard, Target, Gauge, ClipboardCheck, TrendingUp, Sparkles,
  ArrowRight, FolderSearch, ShieldCheck, FileText, BarChart3, Zap,
  Brain, Clock, CheckCircle2, AlertTriangle, Quote, Plus, Minus,
  Star, Mail, Phone, MapPin, MessageSquare, Building2, Cpu, Database,
  Network, Cloud, HardDrive, Calendar,
} from "lucide-react";
import { useI18n } from "@/i18n/useI18n";
import { useAppStore } from "@/store";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  AreaChart, Area, LineChart, Line, BarChart, Bar, RadialBarChart, RadialBar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie, Legend,
} from "recharts";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

// ---------- Reveal-on-scroll wrapper ----------
function Reveal({
  children, delay = 0, y = 24, className,
}: { children: React.ReactNode; delay?: number; y?: number; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay, ease: [0.2, 0.7, 0.2, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionTitle({
  eyebrow, title, subtitle, center = true,
}: { eyebrow?: string; title: string; subtitle?: string; center?: boolean }) {
  return (
    <div className={cn("max-w-2xl", center && "mx-auto text-center")}>
      {eyebrow && (
        <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-3">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-balance">{title}</h2>
      {subtitle && <p className="mt-3 text-base md:text-lg text-muted-foreground text-pretty">{subtitle}</p>}
    </div>
  );
}

// =================================================================
// TRUSTED BY
// =================================================================
const MANUFACTURERS = [
  "Bellini Meccanica", "Laurent Industrie", "Chen Precision", "Müller Bauteile",
  "Rossi Imballaggi", "Nakamura Tech", "Andersen Foods", "Petrov Engineering",
  "Olivieri Cucine", "Schmidt Werkzeug",
];

export function TrustedBy() {
  const { t } = useI18n();
  return (
    <section id="services-top" className="py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <Reveal>
          <p className="text-center text-sm font-medium text-muted-foreground">
            {t("trusted.title")}
          </p>
          <p className="text-center text-xs text-muted-foreground/70 mt-1 mb-8">
            {t("trusted.subtitle")}
          </p>
        </Reveal>
        <div className="relative overflow-hidden mask-fade">
          <div className="flex gap-8 animate-marquee w-max">
            {[...MANUFACTURERS, ...MANUFACTURERS].map((m, i) => (
              <div
                key={i}
                className="flex items-center gap-2 text-base font-semibold text-muted-foreground/60 whitespace-nowrap"
              >
                <Building2 className="h-4 w-4" />
                {m}
              </div>
            ))}
          </div>
          <style>{`.mask-fade { -webkit-mask-image: linear-gradient(to right, transparent, black 12%, black 88%, transparent); mask-image: linear-gradient(to right, transparent, black 12%, black 88%, transparent); }`}</style>
        </div>
      </div>
    </section>
  );
}

// =================================================================
// SERVICES
// =================================================================
const SERVICE_ICONS = [LayoutDashboard, Target, Gauge, ClipboardCheck, TrendingUp, Sparkles];
const SERVICE_KEYS = ["s1", "s2", "s3", "s4", "s5", "s6"];

export function Services() {
  const { t } = useI18n();
  const { setView } = useAppStore();
  return (
    <section id="services" className="py-16 md:py-24 relative">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <Reveal>
          <SectionTitle eyebrow="Services" title={t("services.title")} subtitle={t("services.subtitle")} />
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICE_KEYS.map((key, i) => {
            const Icon = SERVICE_ICONS[i];
            return (
              <Reveal key={key} delay={i * 0.05}>
                <Card className="group relative overflow-hidden glass-card card-lift h-full border-border/40">
                  <div className="absolute inset-0 -z-10 bg-gradient-to-br from-sky-500/0 via-cyan-500/0 to-indigo-500/0 group-hover:from-sky-500/[0.06] group-hover:via-cyan-500/[0.04] group-hover:to-indigo-500/[0.08] transition-all duration-500" />
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:scale-110 group-hover:bg-primary/15 transition-transform">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground/60">
                        0{i + 1}
                      </span>
                    </div>
                    <CardTitle className="text-lg mt-3">{t(`services.${key}.title`)}</CardTitle>
                    <CardDescription className="text-sm leading-relaxed">{t(`services.${key}.desc`)}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <button
                      onClick={() => setView("register")}
                      className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:gap-2 transition-all"
                    >
                      {t("services.cta")}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </CardContent>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// =================================================================
// HOW IT WORKS
// =================================================================
const STEPS = [
  { num: "01", key: "step1", icon: ShieldCheck },
  { num: "02", key: "step2", icon: FileText },
  { num: "03", key: "step3", icon: FolderSearch },
  { num: "04", key: "step4", icon: Sparkles },
];

export function HowItWorks() {
  const { t } = useI18n();
  return (
    <section id="how" className="py-16 md:py-24 relative bg-gradient-to-b from-muted/30 via-background to-background">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <Reveal>
          <SectionTitle eyebrow="Process" title={t("how.title")} subtitle={t("how.subtitle")} />
        </Reveal>
        <div className="mt-12 grid gap-6 lg:grid-cols-4">
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.key} delay={i * 0.08}>
                <div className="relative">
                  {/* Connector line */}
                  {i < STEPS.length - 1 && (
                    <div className="absolute top-7 left-[60px] right-0 h-px bg-gradient-to-r from-primary/40 to-transparent hidden lg:block" />
                  )}
                  <Card className="glass-card border-border/40 h-full">
                    <CardContent className="pt-6">
                      <div className="flex items-center gap-3 mb-4">
                        <span className="relative inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500/15 to-indigo-500/15 text-primary">
                          <Icon className="h-6 w-6" />
                          <span className="absolute -top-2 -right-2 text-[10px] font-mono font-bold bg-foreground text-background rounded-full h-5 w-5 flex items-center justify-center">
                            {step.num}
                          </span>
                        </span>
                      </div>
                      <h3 className="font-display font-semibold text-base mb-1.5">{t(`how.${step.key}.title`)}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{t(`how.${step.key}.desc`)}</p>
                      {step.key === "step4" && (
                        <ul className="mt-3 space-y-1.5">
                          {["bullet1", "bullet2", "bullet3", "bullet4", "bullet5"].map((b) => (
                            <li key={b} className="flex items-start gap-2 text-xs text-muted-foreground">
                              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                              {t(`how.step4.${b}`)}
                            </li>
                          ))}
                        </ul>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// =================================================================
// AI FEATURES
// =================================================================
export function AIFeatures() {
  const { t } = useI18n();
  const { setAiOpen } = useAppStore();
  const questions = ["ai.q1", "ai.q2", "ai.q3", "ai.q4", "ai.q5", "ai.q6", "ai.q7", "ai.q8", "ai.q9", "ai.q10", "ai.q11"];

  return (
    <section id="ai" className="py-16 md:py-24 relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-aurora opacity-60" />
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <Reveal>
            <SectionTitle eyebrow="AI Assistant" title={t("ai.title")} subtitle={t("ai.subtitle")} center={false} />
            <div className="mt-7 grid sm:grid-cols-2 gap-2">
              {questions.map((q) => (
                <button
                  key={q}
                  onClick={() => setAiOpen(true)}
                  className="group flex items-center gap-2 text-left text-sm px-3 py-2.5 rounded-xl glass-card hover:border-primary/40 transition-all card-lift"
                >
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary text-xs font-mono">
                    <Brain className="h-3.5 w-3.5" />
                  </span>
                  <span className="flex-1 text-muted-foreground group-hover:text-foreground transition-colors">{t(q)}</span>
                  <ArrowRight className="h-3 w-3 text-muted-foreground/50 group-hover:text-primary transition-colors" />
                </button>
              ))}
            </div>
            <Button onClick={() => setAiOpen(true)} className="btn-brand-gradient text-white mt-6">
              <Sparkles className="h-4 w-4" />
              {t("ai.cta")}
            </Button>
          </Reveal>

          {/* Mock chat */}
          <Reveal delay={0.15}>
            <Card className="glass-strong border-border/40 overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-border/40 bg-gradient-to-r from-sky-500/10 to-indigo-500/10">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg btn-brand-gradient text-white">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div className="text-sm font-semibold">Patapo Assistant</div>
                <span className="ml-auto text-[11px] text-emerald-600 inline-flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Online
                </span>
              </div>
              <CardContent className="p-4 space-y-3">
                <ChatMock role="user" text={t("ai.q1")} />
                <ChatMock role="assistant" text={
                  "OEE dropped from 82.1% to 78.4% yesterday, driven by a 2.8pt Performance loss.\n\n• Root cause: CNC-03 worn tooling, 14:00–16:00\n• Impact: 41 min downtime + 18% scrap spike\n• OEE loss: −0.8pt directly attributable\n\nRecommendation: schedule CNC-03 tooling replacement today; expected OEE recovery +1.4pt."
                } />
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex-1 h-9 rounded-lg glass-card flex items-center px-3 text-xs text-muted-foreground">
                    {t("aiAssistant.placeholder")}
                  </div>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg btn-brand-gradient text-white">
                    <Zap className="h-4 w-4" />
                  </span>
                </div>
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ChatMock({ role, text }: { role: "user" | "assistant"; text: string }) {
  const isUser = role === "user";
  return (
    <div className={cn("flex items-start gap-2", isUser && "flex-row-reverse")}>
      <span className={cn(
        "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg",
        isUser ? "bg-foreground text-background" : "bg-primary/10 text-primary"
      )}>
        {isUser ? "U" : <Sparkles className="h-3.5 w-3.5" />}
      </span>
      <div className={cn(
        "max-w-[80%] rounded-2xl px-3 py-2 text-xs whitespace-pre-wrap leading-relaxed",
        isUser ? "bg-foreground text-background rounded-tr-sm" : "glass-card rounded-tl-sm"
      )}>
        {text}
      </div>
    </div>
  );
}

// =================================================================
// DASHBOARD PREVIEW
// =================================================================
const PRODUCTION_TREND = Array.from({ length: 24 }, (_, i) => ({
  hour: `${i}:00`,
  units: 400 + Math.sin(i / 3) * 120 + Math.random() * 60,
  target: 550,
}));
const QUALITY_TREND = Array.from({ length: 7 }, (_, i) => ({
  day: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i],
  quality: 92 + Math.random() * 6,
  scrap: 2 + Math.random() * 3,
}));
const DOWNTIME_DATA = [
  { name: "Changeover", value: 52, color: "#0EA5E9" },
  { name: "Micro-stops", value: 38, color: "#06B6D4" },
  { name: "Tooling", value: 28, color: "#6366F1" },
  { name: "Maintenance", value: 14, color: "#8B5CF6" },
  { name: "Other", value: 10, color: "#22D3EE" },
];

export function DashboardPreview() {
  const { t } = useI18n();
  const { setView } = useAppStore();
  const oee = 78.4;

  return (
    <section id="preview" className="py-16 md:py-24 relative">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <Reveal>
          <SectionTitle eyebrow="Live preview" title={t("preview.title")} subtitle={t("preview.subtitle")} />
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-12 relative">
            <div className="absolute -inset-2 -z-10 bg-gradient-to-r from-sky-500/10 via-cyan-500/10 to-indigo-500/10 rounded-3xl blur-2xl" />
            <Card className="glass-strong border-border/40 overflow-hidden">
              {/* Toolbar */}
              <div className="flex items-center justify-between px-5 py-3 border-b border-border/40 bg-background/40">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-400/60" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/60" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/60" />
                  </div>
                  <span className="ml-3 text-xs text-muted-foreground font-mono">app.patapo.ai/dashboard</span>
                </div>
                <Badge className="bg-emerald-500/10 text-emerald-600 border-emerald-500/20">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 mr-1 animate-pulse" />
                  {t("preview.live")}
                </Badge>
              </div>
              <CardContent className="p-5 grid gap-4 lg:grid-cols-12">
                {/* OEE gauge */}
                <div className="lg:col-span-4 glass-card rounded-xl p-4 flex flex-col items-center justify-center">
                  <p className="text-xs text-muted-foreground mb-1">{t("preview.oee")}</p>
                  <div className="relative h-40 w-40">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadialBarChart innerRadius="70%" outerRadius="100%" data={[{ value: oee, fill: "url(#oeeGrad)" }]} startAngle={90} endAngle={90 - (oee / 100) * 360}>
                        <defs>
                          <linearGradient id="oeeGrad" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor="#0EA5E9" />
                            <stop offset="100%" stopColor="#6366F1" />
                          </linearGradient>
                        </defs>
                        <RadialBar dataKey="value" cornerRadius={20} background={{ fill: "rgba(14,165,233,0.08)" }} />
                      </RadialBarChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="font-display text-4xl font-bold text-gradient-brand">{oee}%</span>
                      <span className="text-[10px] text-emerald-600 font-medium">+4.2pt</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-1 w-full mt-3 text-center">
                    <Mini label={t("dash.kpi.availability")} value="89.1%" />
                    <Mini label={t("dash.kpi.performance")} value="91.2%" />
                    <Mini label={t("dash.kpi.quality")} value="96.6%" />
                  </div>
                </div>

                {/* Production trend */}
                <div className="lg:col-span-8 glass-card rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-medium">{t("preview.trend")}</p>
                    <span className="text-xs text-muted-foreground">24h · 12,840 units</span>
                  </div>
                  <ResponsiveContainer width="100%" height={170}>
                    <AreaChart data={PRODUCTION_TREND} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
                      <defs>
                        <linearGradient id="prodGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#0EA5E9" stopOpacity={0.5} />
                          <stop offset="100%" stopColor="#0EA5E9" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(14,165,233,0.08)" vertical={false} />
                      <XAxis dataKey="hour" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} interval={3} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid rgba(14,165,233,0.2)", fontSize: 12 }} />
                      <Area type="monotone" dataKey="units" stroke="#0EA5E9" strokeWidth={2} fill="url(#prodGrad)" />
                      <Line type="monotone" dataKey="target" stroke="#6366F1" strokeWidth={1.5} strokeDasharray="4 4" dot={false} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                {/* KPI cards */}
                <KpiCard label={t("preview.utilization")} value="84.7%" delta="+2.1%" icon={Cpu} />
                <KpiCard label={t("preview.scrap")} value="3.4%" delta="-0.6%" icon={AlertTriangle} positive={false} />
                <KpiCard label={t("preview.yield")} value="96.6%" delta="+1.2%" icon={CheckCircle2} />
                <KpiCard label={t("preview.downtime")} value="142m" delta="-18m" icon={Clock} positive={false} />

                {/* Quality trend + downtime pie */}
                <div className="lg:col-span-7 glass-card rounded-xl p-4">
                  <p className="text-sm font-medium mb-2">{t("preview.quality")}</p>
                  <ResponsiveContainer width="100%" height={140}>
                    <LineChart data={QUALITY_TREND} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(14,165,233,0.08)" vertical={false} />
                      <XAxis dataKey="day" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                      <YAxis domain={[85, 100]} tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid rgba(14,165,233,0.2)", fontSize: 12 }} />
                      <Line type="monotone" dataKey="quality" stroke="#06B6D4" strokeWidth={2.5} dot={{ r: 3 }} />
                      <Line type="monotone" dataKey="scrap" stroke="#F59E0B" strokeWidth={2} dot={{ r: 3 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <div className="lg:col-span-5 glass-card rounded-xl p-4">
                  <p className="text-sm font-medium mb-2">{t("preview.downtime")}</p>
                  <ResponsiveContainer width="100%" height={140}>
                    <PieChart>
                      <Pie data={DOWNTIME_DATA} dataKey="value" innerRadius={35} outerRadius={55} paddingAngle={2}>
                        {DOWNTIME_DATA.map((d, i) => <Cell key={i} fill={d.color} />)}
                      </Pie>
                      <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid rgba(14,165,233,0.2)", fontSize: 12 }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
            <div className="text-center mt-5">
              <Button onClick={() => setView("register")} className="btn-brand-gradient text-white">
                {t("nav.startFree")}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Mini({ label, value }: { label: string; value: string }) {
  return (
    <div className="glass-card rounded-lg px-1.5 py-1.5">
      <div className="text-[10px] text-muted-foreground truncate">{label}</div>
      <div className="text-xs font-bold">{value}</div>
    </div>
  );
}

function KpiCard({
  label, value, delta, icon: Icon, positive = true,
}: { label: string; value: string; delta: string; icon: any; positive?: boolean }) {
  return (
    <div className="lg:col-span-3 glass-card rounded-xl p-4 card-lift">
      <div className="flex items-center justify-between">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Icon className="h-4 w-4" />
        </span>
        <span className={cn("text-xs font-medium", positive ? "text-emerald-600" : "text-emerald-600")}>{delta}</span>
      </div>
      <div className="mt-2 font-display text-2xl font-bold">{value}</div>
      <div className="text-xs text-muted-foreground">{label}</div>
    </div>
  );
}

// =================================================================
// STATISTICS (count up)
// =================================================================
const STATS = [
  { key: "s1", value: 18, suffix: "%", decimals: 0 },
  { key: "s2", value: 24, suffix: "%", decimals: 0 },
  { key: "s3", value: 7, suffix: "x", decimals: 0 },
  { key: "s4", value: 12, suffix: "h", decimals: 0 },
];

export function Statistics() {
  const { t } = useI18n();
  return (
    <section className="py-16 md:py-20 relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-brand-gradient-soft" />
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <Reveal>
          <SectionTitle eyebrow="Outcomes" title={t("stats.title")} subtitle={t("stats.subtitle")} />
        </Reveal>
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {STATS.map((s, i) => (
            <Reveal key={s.key} delay={i * 0.08}>
              <div className="glass-card rounded-2xl p-6 text-center card-lift">
                <div className="font-display text-4xl md:text-5xl font-bold text-gradient-brand">
                  <Counter value={s.value} decimals={s.decimals} />
                  <span className="text-gradient-cyan">{s.suffix}</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{t(`stats.${s.key}`)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Counter({ value, decimals = 0 }: { value: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { duration: 1500, bounce: 0 });
  const display = useTransform(spring, (v) => v.toFixed(decimals));
  useEffect(() => { if (inView) mv.set(value); }, [inView, value, mv]);
  return <motion.span ref={ref}>{display}</motion.span>;
}

// =================================================================
// PRICING PREVIEW
// =================================================================
export function PricingPreview() {
  const { t } = useI18n();
  const { setView } = useAppStore();
  const hourlyFeatures = ["f1", "f2", "f3", "f5", "f9"];
  const monthlyFeatures = ["f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "f10"];

  return (
    <section id="pricing" className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <Reveal>
          <SectionTitle eyebrow="Pricing" title={t("pricing.title")} subtitle={t("pricing.subtitle")} />
        </Reveal>
        <div className="mt-12 grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {/* Hourly */}
          <Reveal delay={0.05}>
            <Card className="glass-card border-border/40 h-full card-lift">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl">{t("pricing.hourly")}</CardTitle>
                  <Clock className="h-5 w-5 text-muted-foreground" />
                </div>
                <CardDescription>{t("pricing.hourly.desc")}</CardDescription>
                <div className="mt-3">
                  <span className="font-display text-3xl font-bold">{t("pricing.hourly.price")}</span>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-xs uppercase tracking-wider text-muted-foreground mb-3">{t("pricing.consulting.includes")}</p>
                <ul className="space-y-2">
                  {hourlyFeatures.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                      {t(`pricing.${f}`)}
                    </li>
                  ))}
                </ul>
                <Button variant="outline" className="w-full mt-5" onClick={() => setView("contact")}>
                  {t("pricing.cta")}
                </Button>
              </CardContent>
            </Card>
          </Reveal>

          {/* Monthly — recommended */}
          <Reveal delay={0.12}>
            <Card className="relative glass-strong border-primary/30 h-full card-lift overflow-hidden">
              <div className="absolute -inset-px -z-10 bg-gradient-to-br from-sky-500/20 to-indigo-500/20 rounded-2xl" />
              <div className="absolute top-0 right-0 px-3 py-1 bg-gradient-to-r from-sky-500 to-indigo-500 text-white text-[10px] font-bold uppercase tracking-wider rounded-bl-xl">
                {t("pricing.monthly")}
              </div>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl">Monthly Subscription</CardTitle>
                  <Sparkles className="h-5 w-5 text-primary" />
                </div>
                <CardDescription>{t("pricing.subscription.desc")}</CardDescription>
                <div className="mt-3">
                  <span className="font-display text-3xl font-bold">{t("pricing.subscription.price")}</span>
                  <span className="text-sm text-muted-foreground ml-1">{t("pricing.billed")}</span>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-xs uppercase tracking-wider text-muted-foreground mb-3">{t("pricing.subscription.includes")}</p>
                <ul className="space-y-2">
                  {monthlyFeatures.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                      {t(`pricing.${f}`)}
                    </li>
                  ))}
                </ul>
                <Button className="btn-brand-gradient text-white w-full mt-5" onClick={() => setView("register")}>
                  {t("pricing.cta")}
                </Button>
                <p className="text-[11px] text-center text-muted-foreground mt-2">{t("pricing.guarantee")}</p>
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// =================================================================
// TESTIMONIALS
// =================================================================
export function Testimonials() {
  const { t } = useI18n();
  const items = ["t1", "t2", "t3"];
  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-background via-muted/20 to-background">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <Reveal>
          <SectionTitle eyebrow="Testimonials" title={t("testimonials.title")} subtitle={t("testimonials.subtitle")} />
        </Reveal>
        <div className="mt-12 grid md:grid-cols-3 gap-5">
          {items.map((k, i) => (
            <Reveal key={k} delay={i * 0.08}>
              <Card className="glass-card border-border/40 h-full card-lift">
                <CardContent className="pt-6">
                  <Quote className="h-7 w-7 text-primary/30 mb-3" />
                  <div className="flex gap-0.5 mb-3">
                    {Array.from({ length: 5 }).map((_, s) => <Star key={s} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />)}
                  </div>
                  <p className="text-sm leading-relaxed text-foreground/90 italic">"{t(`testimonials.${k}.quote`)}"</p>
                  <div className="mt-5 flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-indigo-500 text-white font-bold text-sm">
                      {t(`testimonials.${k}.name`).split(" ").map((w) => w[0]).slice(0, 2).join("")}
                    </span>
                    <div>
                      <div className="text-sm font-semibold">{t(`testimonials.${k}.name`)}</div>
                      <div className="text-xs text-muted-foreground">{t(`testimonials.${k}.role`)}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// =================================================================
// FAQ
// =================================================================
export function FAQ() {
  const { t } = useI18n();
  const items = ["q1", "q2", "q3", "q4", "q5", "q6", "q7"];
  return (
    <section id="faq" className="py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-4 md:px-6">
        <Reveal>
          <SectionTitle eyebrow="FAQ" title={t("faq.title")} subtitle={t("faq.subtitle")} />
        </Reveal>
        <Reveal delay={0.1}>
          <Accordion type="single" collapsible className="mt-10 space-y-2">
            {items.map((q) => (
              <AccordionItem key={q} value={q} className="glass-card border border-border/40 rounded-xl px-4 mb-2">
                <AccordionTrigger className="text-left font-medium hover:no-underline">
                  {t(`faq.${q}`)}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                  {t(`faq.a${q.slice(1)}`)}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}

// =================================================================
// CONTACT CTA
// =================================================================
export function ContactCTA() {
  const { t } = useI18n();
  const { setView } = useAppStore();
  return (
    <section id="contact" className="py-16 md:py-24 relative overflow-hidden">
      <div className="mx-auto max-w-5xl px-4 md:px-6">
        <Reveal>
          <div className="relative rounded-3xl overflow-hidden glass-strong border border-border/40 p-8 md:p-14 text-center">
            <div className="absolute inset-0 -z-10 bg-aurora opacity-80" />
            <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-sky-300/30 blur-3xl animate-float-slow" />
            <div className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-indigo-300/30 blur-3xl animate-float" />
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-balance">
              {t("contactCta.title")}
            </h2>
            <p className="mt-3 text-base md:text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              {t("contactCta.subtitle")}
            </p>
            <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
              <Button size="lg" onClick={() => setView("register")} className="btn-brand-gradient text-white h-12 px-7">
                <Sparkles className="h-4 w-4" />
                {t("contactCta.primary")}
              </Button>
              <Button size="lg" variant="outline" onClick={() => setView("contact")} className="glass border-primary/20 h-12 px-7">
                <Calendar className="h-4 w-4" />
                {t("contactCta.secondary")}
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
