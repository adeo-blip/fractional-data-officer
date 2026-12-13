"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cookie, X, Check, ShieldCheck } from "lucide-react";
import { useI18n } from "@/i18n/useI18n";
import { useAppStore } from "@/store";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { useHasMounted } from "@/hooks/use-has-mounted";

export function CookieConsent() {
  const { t } = useI18n();
  const { cookieConsent, setCookieConsent } = useAppStore();
  const mounted = useHasMounted();
  const [showPrefs, setShowPrefs] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  const [marketing, setMarketing] = useState(false);

  if (!mounted || cookieConsent !== null) return null;

  return (
    <>
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 80, opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.2, 0.7, 0.2, 1] }}
        className="fixed inset-x-3 bottom-3 md:inset-x-auto md:right-6 md:bottom-6 md:max-w-md z-50"
      >
        <div className="glass-strong rounded-2xl p-5 shadow-2xl border border-border/40">
          <div className="flex items-start gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary shrink-0">
              <Cookie className="h-5 w-5" />
            </span>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-semibold text-foreground">{t("cookie.title")}</h3>
              <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{t("cookie.body")}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Button size="sm" className="btn-brand-gradient text-white" onClick={() => setCookieConsent("accepted")}>
                  <Check className="h-3.5 w-3.5" />
                  {t("cookie.accept")}
                </Button>
                <Button size="sm" variant="outline" onClick={() => setCookieConsent("essential")}>
                  {t("cookie.reject")}
                </Button>
                <Button size="sm" variant="ghost" onClick={() => setShowPrefs(true)}>
                  {t("cookie.preferences")}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <Dialog open={showPrefs} onOpenChange={setShowPrefs}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-primary" />
              {t("cookie.preferences")}
            </DialogTitle>
            <DialogDescription>{t("cookie.body")}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <PrefRow title={t("cookie.necessary")} desc={t("cookie.necessary.desc")} disabled />
            <PrefRow
              title={t("cookie.analytics")}
              desc={t("cookie.analytics.desc")}
              checked={analytics}
              onChange={setAnalytics}
            />
            <PrefRow
              title={t("cookie.marketing")}
              desc={t("cookie.marketing.desc")}
              checked={marketing}
              onChange={setMarketing}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowPrefs(false)}>
              {t("common.cancel")}
            </Button>
            <Button
              className="btn-brand-gradient text-white"
              onClick={() => {
                setCookieConsent(analytics || marketing ? "accepted" : "essential");
                setShowPrefs(false);
              }}
            >
              {t("cookie.save")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

function PrefRow({
  title,
  desc,
  checked,
  onChange,
  disabled,
}: {
  title: string;
  desc: string;
  checked?: boolean;
  onChange?: (v: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <p className="text-sm font-medium">{title}</p>
        <p className="text-xs text-muted-foreground mt-0.5">{desc}</p>
      </div>
      <Switch checked={disabled ? true : checked} onCheckedChange={onChange} disabled={disabled} aria-label={title} />
    </div>
  );
}
