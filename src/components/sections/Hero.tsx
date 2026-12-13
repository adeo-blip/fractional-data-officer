"use client";

import { motion, useInView, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useEffect, useRef } from "react";
import { Sparkles, Calendar, ArrowRight, Play, Activity, Globe2 } from "lucide-react";
import { useI18n } from "@/i18n/useI18n";
import { useAppStore } from "@/store";
import { Button } from "@/components/ui/button";
import { ParticleGlobe } from "@/components/layout/ParticleGlobe";
import { FlowingParticles } from "@/components/layout/FlowingParticles";

export function Hero() {
  const { t } = useI18n();
  const { setView } = useAppStore();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="hero"
      ref={ref}
      className="relative min-h-[100svh] flex items-center pt-24 md:pt-28 pb-16 overflow-hidden"
    >
      {/* Backgrounds */}
      <div className="absolute inset-0 -z-30 bg-aurora" />
      <div className="absolute inset-0 -z-20 bg-grid bg-grid-fade opacity-60" />
      <FlowingParticles className="absolute inset-0 -z-10 h-full w-full opacity-70" />

      {/* Soft floating orbs */}
      <div className="absolute -z-20 top-1/3 -left-32 h-72 w-72 rounded-full bg-sky-300/30 blur-3xl animate-float-slow" />
      <div className="absolute -z-20 bottom-0 -right-24 h-80 w-80 rounded-full bg-indigo-300/30 blur-3xl animate-float" />
      <div className="absolute -z-20 top-10 right-1/3 h-56 w-56 rounded-full bg-cyan-200/30 blur-3xl animate-float-slow" />

      <div className="mx-auto max-w-7xl px-4 md:px-6 w-full grid lg:grid-cols-12 gap-10 items-center">
        {/* Left copy */}
        <div className="lg:col-span-6 space-y-7 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 text-xs font-medium text-muted-foreground"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-500" />
            </span>
            {t("hero.badge")}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="font-display text-4xl sm:text-5xl lg:text-[3.6rem] xl:text-6xl font-bold tracking-tight text-balance leading-[1.05]"
          >
            {t("hero.title1")}{" "}
            <span className="text-gradient-brand">{t("hero.title2")}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto lg:mx-0 text-pretty"
          >
            {t("hero.subtitle")}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start"
          >
            <Button
              size="lg"
              onClick={() => setView("register")}
              className="btn-brand-gradient text-white text-base h-12 px-7"
            >
              <Sparkles className="h-4 w-4" />
              {t("hero.cta.primary")}
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => setView("contact")}
              className="text-base h-12 px-7 glass border-primary/20 hover:border-primary/40"
            >
              <Calendar className="h-4 w-4" />
              {t("hero.cta.secondary")}
            </Button>
          </motion.div>

          {/* Stat ribbon */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="grid grid-cols-3 gap-3 pt-6 max-w-lg mx-auto lg:mx-0"
          >
            <HeroStat value={12.4} suffix="M+" label={t("hero.stat1")} />
            <HeroStat value={18} suffix="%" label={t("hero.stat2")} />
            <HeroStat value={9} suffix="h" label={t("hero.stat3")} />
          </motion.div>
        </div>

        {/* Right globe */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.2, 0.7, 0.2, 1] }}
          className="lg:col-span-6 relative"
        >
          <div className="relative aspect-square w-full max-w-[640px] mx-auto">
            {/* Concentric rings */}
            <div className="absolute inset-0 rounded-full border border-primary/10 animate-spin-slower" />
            <div className="absolute inset-[6%] rounded-full border border-primary/5 animate-spin-slow" />
            <div className="absolute inset-[14%] rounded-full border-2 border-dashed border-primary/10" />

            <ParticleGlobe className="absolute inset-0 h-full w-full" />

            {/* Floating glass chips */}
            <FloatingChip
              className="left-0 top-1/4"
              icon={<Activity className="h-3.5 w-3.5 text-cyan-500" />}
              title="OEE"
              value="78.4%"
              delta="+4.2%"
            />
            <FloatingChip
              className="right-0 top-1/3"
              icon={<Globe2 className="h-3.5 w-3.5 text-indigo-500" />}
              title="Lines"
              value="12"
              delta="live"
            />
            <FloatingChip
              className="left-1/4 bottom-4"
              icon={<Sparkles className="h-3.5 w-3.5 text-violet-500" />}
              title="AI insights"
              value="3 new"
              delta="today"
            />
          </div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: inView ? 1 : 0 }}
        transition={{ delay: 0.8 }}
        className="absolute left-1/2 -translate-x-1/2 bottom-6 flex flex-col items-center gap-1.5 text-xs text-muted-foreground"
      >
        <span>{t("hero.scroll")}</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.6 }}
          className="h-8 w-5 rounded-full border border-muted-foreground/40 flex items-start justify-center p-1"
        >
          <span className="h-2 w-1 rounded-full bg-muted-foreground/70" />
        </motion.span>
      </motion.div>
    </section>
  );
}

function HeroStat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { duration: 1500, bounce: 0 });
  const display = useTransform(spring, (v) => v.toFixed(value < 10 ? 1 : 0));

  useEffect(() => {
    if (inView) mv.set(value);
  }, [inView, value, mv]);

  return (
    <div ref={ref} className="glass-card rounded-xl px-3 py-3 text-center lg:text-left">
      <div className="font-display text-xl font-bold text-foreground">
        <motion.span>{display}</motion.span>
        <span className="text-gradient-cyan">{suffix}</span>
      </div>
      <p className="text-[11px] text-muted-foreground mt-0.5 leading-tight">{label}</p>
    </div>
  );
}

function FloatingChip({
  className,
  icon,
  title,
  value,
  delta,
}: {
  className?: string;
  icon: React.ReactNode;
  title: string;
  value: string;
  delta: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.6, duration: 0.4 }}
      className={`absolute ${className} glass-strong rounded-xl px-3 py-2 shadow-xl min-w-[120px]`}
    >
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
      >
        <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-muted-foreground">
          {icon}
          {title}
        </div>
        <div className="font-display text-lg font-bold text-foreground leading-tight">{value}</div>
        <div className="text-[10px] text-emerald-600 font-medium">{delta}</div>
      </motion.div>
    </motion.div>
  );
}
