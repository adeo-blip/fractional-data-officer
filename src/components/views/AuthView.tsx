"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail, Lock, User, Building2, Globe, ShieldCheck, ArrowRight, ArrowLeft,
  KeyRound, RefreshCw, AlertTriangle, Eye, EyeOff, CheckCircle2, Sparkles,
} from "lucide-react";
import { useI18n } from "@/i18n/useI18n";
import { useAppStore, useAuthStore } from "@/store";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { FlowingParticles } from "@/components/layout/FlowingParticles";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

type AuthViewType =
  | "login" | "register" | "forgot" | "reset" | "verify" | "expired" | "twofactor";

const COUNTRIES = ["Italy", "France", "Germany", "Spain", "Switzerland", "United Kingdom", "United States", "China", "Japan", "Brazil"];

export function AuthView({ view }: { view: AuthViewType }) {
  const { t } = useI18n();
  const { setView } = useAppStore();

  return (
    <div className="relative min-h-screen flex">
      {/* Left brand panel */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-aurora">
        <FlowingParticles className="absolute inset-0 h-full w-full opacity-60" />
        <div className="absolute inset-0 bg-grid bg-grid-fade opacity-50" />
        <div className="relative z-10 flex flex-col justify-between p-10 xl:p-14 w-full">
          <Logo size={40} onClick={() => setView("home")} />
          <div className="space-y-6">
            <h2 className="font-display text-4xl xl:text-5xl font-bold leading-tight text-balance">
              {t("hero.title1")} <span className="text-gradient-brand">{t("hero.title2")}</span>
            </h2>
            <p className="text-base text-muted-foreground max-w-md text-pretty">{t("hero.subtitle")}</p>
            <div className="grid grid-cols-3 gap-3 max-w-md pt-2">
              {[
                { label: t("stats.s1"), value: "+18%" },
                { label: t("stats.s2"), value: "-24%" },
                { label: t("stats.s3"), value: "7x" },
              ].map((s, i) => (
                <div key={i} className="glass-card rounded-xl p-3">
                  <div className="font-display text-xl font-bold text-gradient-cyan">{s.value}</div>
                  <div className="text-[10px] text-muted-foreground leading-tight mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
            GDPR · WCAG 2.2 AA · Two-factor authentication
          </div>
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center p-6 md:p-10 relative">
        <div className="absolute top-4 left-4 lg:hidden">
          <Logo size={32} showWordmark={false} onClick={() => setView("home")} />
        </div>
        <button
          onClick={() => setView("home")}
          className="absolute top-5 right-5 inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {t("portal.nav.backToSite")}
        </button>

        <div className="w-full max-w-md">
          <AnimatePresence mode="wait">
            <motion.div
              key={view}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.3 }}
            >
              {view === "login" && <LoginForm />}
              {view === "register" && <RegisterForm />}
              {view === "forgot" && <ForgotForm />}
              {view === "reset" && <ResetForm />}
              {view === "verify" && <VerifyForm />}
              {view === "expired" && <ExpiredForm />}
              {view === "twofactor" && <TwoFactorForm />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function FormCard({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <h1 className="font-display text-2xl md:text-3xl font-bold tracking-tight">{title}</h1>
        <p className="text-sm text-muted-foreground">{subtitle}</p>
      </div>
      {children}
    </div>
  );
}

function Field({ label, id, icon: Icon, children, type }: { label: string; id: string; icon?: any; children: React.ReactNode; type?: string }) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id} className="text-xs font-medium">{label}</Label>
      <div className="relative">
        {Icon && <Icon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />}
        <div className={cn(Icon && "ml-0")}>{children}</div>
      </div>
    </div>
  );
}

function PasswordInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
      <Input {...props} type={show ? "text" : "password"} className="pl-9 pr-9" />
      <button
        type="button"
        onClick={() => setShow(!show)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
        aria-label={show ? "Hide password" : "Show password"}
      >
        {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
      </button>
    </div>
  );
}

function DemoBanner() {
  const { t } = useI18n();
  return (
    <div className="rounded-lg bg-primary/5 border border-primary/20 px-3 py-2 text-[11px] text-muted-foreground flex items-start gap-2">
      <Sparkles className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
      <span>{t("auth.demoNotice")}</span>
    </div>
  );
}

/** Generate a random 6-digit verification code (demo replacement for email/TOTP). */
function generateCode(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

/** Displays the demo verification code so users can complete the flow without a real email backend. */
function DemoCodeBanner({ code, label, hint }: { code: string; label: string; hint: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }).catch(() => {});
  };
  return (
    <div className="rounded-xl bg-gradient-to-br from-sky-500/10 to-indigo-500/10 border border-primary/25 px-4 py-3">
      <div className="flex items-start gap-2">
        <Mail className="h-4 w-4 text-primary shrink-0 mt-0.5" />
        <div className="flex-1 min-w-0">
          <p className="text-[11px] text-muted-foreground leading-relaxed">{label}</p>
          <div className="flex items-center gap-2 mt-1">
            <code className="font-mono text-2xl font-bold tracking-[0.3em] text-gradient-brand select-all">{code}</code>
            <button
              type="button"
              onClick={copy}
              className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
              aria-label="Copy code"
            >
              {copied ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> : <KeyRound className="h-3.5 w-3.5" />}
            </button>
          </div>
          <p className="text-[10px] text-muted-foreground/70 mt-1.5 leading-relaxed">{hint}</p>
        </div>
      </div>
    </div>
  );
}

function LoginForm() {
  const { t } = useI18n();
  const { setView } = useAppStore();
  const { login } = useAuthStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email.includes("@")) { setError(t("auth.errorEmail")); return; }
    if (password.length < 8) { setError(t("auth.errorLength")); return; }
    setLoading(true);
    setTimeout(() => {
      const r = login(email, password);
      setLoading(false);
      if (r.needTwoFactor) { setView("twofactor"); return; }
      if (r.ok) { toast.success(t("auth.successLogin")); setView("dashboard"); return; }
      setError(t("auth.errorCredentials"));
    }, 700);
  };

  return (
    <FormCard title={t("auth.login.title")} subtitle={t("auth.login.subtitle")}>
      <DemoBanner />
      <form onSubmit={submit} className="space-y-4">
        <Field label={t("auth.email")} id="email" icon={Mail}>
          <Input id="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="pl-9" placeholder="you@company.com" />
        </Field>
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <Label htmlFor="password" className="text-xs font-medium">{t("auth.password")}</Label>
            <button type="button" onClick={() => setView("forgot")} className="text-xs text-primary hover:underline">
              {t("auth.forgotPassword")}
            </button>
          </div>
          <PasswordInput id="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
        </div>
        <label className="flex items-center gap-2 text-xs text-muted-foreground cursor-pointer">
          <input type="checkbox" className="rounded border-border" />
          {t("auth.rememberMe")}
        </label>
        {error && <p className="text-xs text-destructive flex items-center gap-1"><AlertTriangle className="h-3 w-3" />{error}</p>}
        <Button type="submit" disabled={loading} className="btn-brand-gradient text-white w-full h-11">
          {loading ? t("auth.signinLoading") : (<><ShieldCheck className="h-4 w-4" />{t("auth.signin")}</>)}
        </Button>
      </form>
      <p className="text-xs text-center text-muted-foreground">
        {t("auth.noAccount")}{" "}
        <button onClick={() => setView("register")} className="text-primary font-medium hover:underline">{t("auth.signupCta")}</button>
      </p>
    </FormCard>
  );
}

function RegisterForm() {
  const { t } = useI18n();
  const { setView } = useAppStore();
  const { register } = useAuthStore();
  const [form, setForm] = useState({ fullName: "", email: "", password: "", confirm: "", company: "", country: "Italy", role: "user" as "user" | "admin" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.fullName) { setError(t("common.required") + ": " + t("auth.fullName")); return; }
    if (!form.email.includes("@")) { setError(t("auth.errorEmail")); return; }
    if (form.password.length < 8) { setError(t("auth.errorLength")); return; }
    if (form.password !== form.confirm) { setError(t("auth.errorMatch")); return; }
    setLoading(true);
    setTimeout(() => {
      register({ fullName: form.fullName, email: form.email, password: form.password, company: form.company, country: form.country, role: form.role });
      setLoading(false);
      toast.success(t("auth.successRegister"));
      setView("verify");
    }, 900);
  };

  return (
    <FormCard title={t("auth.register.title")} subtitle={t("auth.register.subtitle")}>
      <DemoBanner />
      <form onSubmit={submit} className="space-y-4">
        <Field label={t("auth.fullName")} id="fullName" icon={User}>
          <Input id="fullName" required value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} className="pl-9" placeholder="Marco Bellini" />
        </Field>
        <Field label={t("auth.email")} id="remail" icon={Mail}>
          <Input id="remail" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="pl-9" placeholder="you@company.com" />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label={t("auth.company")} id="company" icon={Building2}>
            <Input id="company" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="pl-9" placeholder="Bellini Meccanica" />
          </Field>
          <Field label={t("auth.country")} id="country" icon={Globe}>
            <Select value={form.country} onValueChange={(v) => setForm({ ...form, country: v })}>
              <SelectTrigger id="country" className="pl-9"><SelectValue /></SelectTrigger>
              <SelectContent>{COUNTRIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
            </Select>
          </Field>
        </div>
        <Field label={t("auth.password")} id="rpassword">
          <PasswordInput id="rpassword" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="••••••••" />
        </Field>
        <Field label={t("auth.confirmPassword")} id="confirm">
          <PasswordInput id="confirm" required value={form.confirm} onChange={(e) => setForm({ ...form, confirm: e.target.value })} placeholder="••••••••" />
        </Field>
        <Field label={t("auth.role")} id="role">
          <Select value={form.role} onValueChange={(v) => setForm({ ...form, role: v as "user" | "admin" })}>
            <SelectTrigger id="role"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="user">{t("auth.role.user")}</SelectItem>
              <SelectItem value="admin">{t("auth.role.admin")}</SelectItem>
            </SelectContent>
          </Select>
        </Field>
        {error && <p className="text-xs text-destructive flex items-center gap-1"><AlertTriangle className="h-3 w-3" />{error}</p>}
        <Button type="submit" disabled={loading} className="btn-brand-gradient text-white w-full h-11">
          {loading ? t("auth.signupLoading") : (<><Sparkles className="h-4 w-4" />{t("auth.signup")}</>)}
        </Button>
      </form>
      <p className="text-xs text-center text-muted-foreground">
        {t("auth.haveAccount")}{" "}
        <button onClick={() => setView("login")} className="text-primary font-medium hover:underline">{t("auth.signinCta")}</button>
      </p>
    </FormCard>
  );
}

function TwoFactorForm() {
  const { t } = useI18n();
  const { setView } = useAppStore();
  const { verifyTwoFactor } = useAuthStore();
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [generatedCode, setGeneratedCode] = useState(() => generateCode());

  const resend = () => {
    const newCode = generateCode();
    setGeneratedCode(newCode);
    setCode("");
    setError("");
    toast.success(t("auth.twoFactor.resent"));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.length !== 6) return;
    setError("");
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (code !== generatedCode) {
        setError(t("auth.twoFactor.invalid"));
        return;
      }
      const ok = verifyTwoFactor(code);
      if (ok) { toast.success(t("auth.successLogin")); setView("dashboard"); }
    }, 600);
  };

  return (
    <FormCard title={t("auth.twoFactor.title")} subtitle={t("auth.twoFactor.subtitle")}>
      <DemoCodeBanner
        code={generatedCode}
        label={t("auth.twoFactor.demoCode")}
        hint={t("auth.twoFactor.demoCodeHint")}
      />
      <div className="flex justify-center py-2">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <ShieldCheck className="h-7 w-7" />
        </span>
      </div>
      <form onSubmit={submit} className="space-y-4">
        <div className="flex justify-center">
          <InputOTP maxLength={6} value={code} onChange={(v) => { setCode(v); setError(""); }} >
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>
        </div>
        {error && <p className="text-xs text-destructive flex items-center gap-1 justify-center"><AlertTriangle className="h-3 w-3" />{error}</p>}
        <Button type="submit" disabled={loading || code.length !== 6} className="btn-brand-gradient text-white w-full h-11">
          {loading ? t("common.loading") : (<><ShieldCheck className="h-4 w-4" />{t("auth.twoFactor.verify")}</>)}
        </Button>
      </form>
      <button onClick={resend} className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1.5 mx-auto">
        <RefreshCw className="h-3 w-3" />{t("auth.twoFactor.resend")}
      </button>
    </FormCard>
  );
}

function ForgotForm() {
  const { t } = useI18n();
  const { setView } = useAppStore();
  const { resetPassword } = useAuthStore();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      resetPassword(email);
      setLoading(false);
      toast.success(t("auth.successForgot"));
      setView("reset");
    }, 800);
  };

  return (
    <FormCard title={t("auth.forgot.title")} subtitle={t("auth.forgot.subtitle")}>
      <form onSubmit={submit} className="space-y-4">
        <Field label={t("auth.email")} id="femail" icon={Mail}>
          <Input id="femail" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="pl-9" placeholder="you@company.com" />
        </Field>
        <Button type="submit" disabled={loading} className="btn-brand-gradient text-white w-full h-11">
          {loading ? t("common.loading") : (<><KeyRound className="h-4 w-4" />{t("auth.forgot.send")}</>)}
        </Button>
      </form>
      <button onClick={() => setView("login")} className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1.5 mx-auto">
        <ArrowLeft className="h-3 w-3" />{t("auth.forgot.back")}
      </button>
    </FormCard>
  );
}

function ResetForm() {
  const { t } = useI18n();
  const { setView } = useAppStore();
  const { confirmPasswordReset } = useAuthStore();
  const [pwd, setPwd] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (pwd.length < 8) { setError(t("auth.errorLength")); return; }
    if (pwd !== confirm) { setError(t("auth.errorMatch")); return; }
    setLoading(true);
    setTimeout(() => {
      confirmPasswordReset(pwd);
      setLoading(false);
      toast.success(t("auth.successReset"));
      setView("login");
    }, 700);
  };

  return (
    <FormCard title={t("auth.reset.title")} subtitle={t("auth.reset.subtitle")}>
      <form onSubmit={submit} className="space-y-4">
        <Field label={t("auth.password")} id="rspwd"><PasswordInput id="rspwd" required value={pwd} onChange={(e) => setPwd(e.target.value)} placeholder="••••••••" /></Field>
        <Field label={t("auth.confirmPassword")} id="rsconfirm"><PasswordInput id="rsconfirm" required value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="••••••••" /></Field>
        {error && <p className="text-xs text-destructive flex items-center gap-1"><AlertTriangle className="h-3 w-3" />{error}</p>}
        <Button type="submit" disabled={loading} className="btn-brand-gradient text-white w-full h-11">
          {loading ? t("common.loading") : (<><CheckCircle2 className="h-4 w-4" />{t("auth.reset.confirm")}</>)}
        </Button>
      </form>
    </FormCard>
  );
}

function VerifyForm() {
  const { t } = useI18n();
  const { setView } = useAppStore();
  const { verifyEmail } = useAuthStore();
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [generatedCode, setGeneratedCode] = useState(() => generateCode());

  const resend = () => {
    const newCode = generateCode();
    setGeneratedCode(newCode);
    setCode("");
    setError("");
    toast.success(t("auth.verify.resent"));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.length !== 6) return;
    setError("");
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (code !== generatedCode) {
        setError(t("auth.verify.invalid"));
        return;
      }
      verifyEmail(code);
      toast.success(t("auth.successVerify"));
      setView("dashboard");
    }, 600);
  };

  return (
    <FormCard title={t("auth.verify.title")} subtitle={t("auth.verify.subtitle")}>
      <DemoCodeBanner
        code={generatedCode}
        label={t("auth.verify.demoCode")}
        hint={t("auth.verify.demoCodeHint")}
      />
      <div className="flex justify-center py-2">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <Mail className="h-7 w-7" />
        </span>
      </div>
      <form onSubmit={submit} className="space-y-4">
        <div className="flex justify-center">
          <InputOTP maxLength={6} value={code} onChange={(v) => { setCode(v); setError(""); }}>
            <InputOTPGroup>
              <InputOTPSlot index={0} /><InputOTPSlot index={1} /><InputOTPSlot index={2} />
              <InputOTPSlot index={3} /><InputOTPSlot index={4} /><InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>
        </div>
        {error && <p className="text-xs text-destructive flex items-center gap-1 justify-center"><AlertTriangle className="h-3 w-3" />{error}</p>}
        <Button type="submit" disabled={loading || code.length !== 6} className="btn-brand-gradient text-white w-full h-11">
          {loading ? t("common.loading") : (<><CheckCircle2 className="h-4 w-4" />{t("auth.verify.confirm")}</>)}
        </Button>
      </form>
      <div className="flex items-center justify-between text-xs">
        <button onClick={resend} className="text-muted-foreground hover:text-foreground flex items-center gap-1.5"><RefreshCw className="h-3 w-3" />{t("auth.verify.resend")}</button>
        <button onClick={() => setView("register")} className="text-muted-foreground hover:text-foreground">{t("auth.verify.different")}</button>
      </div>
    </FormCard>
  );
}

function ExpiredForm() {
  const { t } = useI18n();
  const { setView } = useAppStore();
  const { renewExpiredPassword } = useAuthStore();
  const [pwd, setPwd] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (pwd.length < 8) { setError(t("auth.errorLength")); return; }
    if (pwd !== confirm) { setError(t("auth.errorMatch")); return; }
    setLoading(true);
    setTimeout(() => {
      renewExpiredPassword(pwd);
      setLoading(false);
      toast.success(t("auth.successReset"));
      setView("dashboard");
    }, 700);
  };

  return (
    <FormCard title={t("auth.expired.title")} subtitle={t("auth.expired.subtitle")}>
      <div className="rounded-lg bg-amber-500/10 border border-amber-500/20 px-3 py-2 text-[11px] text-amber-700 dark:text-amber-400 flex items-start gap-2">
        <AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
        <span>Password policy: rotation every 365 days.</span>
      </div>
      <form onSubmit={submit} className="space-y-4">
        <Field label={t("auth.password")} id="epwd"><PasswordInput id="epwd" required value={pwd} onChange={(e) => setPwd(e.target.value)} placeholder="••••••••" /></Field>
        <Field label={t("auth.confirmPassword")} id="econfirm"><PasswordInput id="econfirm" required value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="••••••••" /></Field>
        {error && <p className="text-xs text-destructive flex items-center gap-1"><AlertTriangle className="h-3 w-3" />{error}</p>}
        <Button type="submit" disabled={loading} className="btn-brand-gradient text-white w-full h-11">
          {loading ? t("common.loading") : (<><RefreshCw className="h-4 w-4" />{t("auth.expired.confirm")}</>)}
        </Button>
      </form>
    </FormCard>
  );
}
