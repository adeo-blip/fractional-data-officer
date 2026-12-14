"use client";

import { useState, useMemo, useRef } from "react";
import { motion } from "framer-motion";
import {
  LayoutDashboard, FolderKanban, Database, FileText, History, Bell,
  Receipt, UserCircle, KeyRound, Settings, LifeBuoy, Download, Trash2,
  Plus, Sparkles, RefreshCw, ArrowUpRight, ArrowDownRight, Cpu, Gauge, Upload,
  AlertTriangle, CheckCircle2, Clock, Copy, Network, Cloud, Layers, Globe,
  Radio, Cable, FileDown, Image as ImageIcon, Shield, ShieldCheck,
  Search, Filter, ChevronUp, ChevronDown, X, Send,
} from "lucide-react";
import { useI18n } from "@/i18n/useI18n";
import { useAppStore, useAuthStore, useNotificationStore } from "@/store";
import { PortalLayout, PageHeader } from "@/components/layout/PortalLayout";
import { AdminView } from "@/components/views/AdminView";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter,
} from "@/components/ui/dialog";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import {
  AreaChart, Area, LineChart, Line, BarChart, Bar, RadialBarChart, RadialBar,
  PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import {
  PRODUCTION_TREND_24H, PRODUCTION_TREND_7D, QUALITY_TREND_7D, DOWNTIME_CAUSES,
  MACHINE_UTILIZATION, SHIFT_OUTPUT, LINE_OUTPUT, KPI_SUMMARY, AI_INSIGHTS,
  DETECTED_FILES, PROJECTS, REPORTS, INVOICES, DASHBOARD_HISTORY, API_KEYS,
} from "@/lib/data/mockData";
import { useProductionData, type ProductionData } from "@/hooks/use-production-data";
import { useDataSourceStore } from "@/store/datasource";

type PortalViewType =
  | "dashboard" | "projects" | "datasets" | "reports" | "history"
  | "notifications" | "invoices" | "profile" | "apikeys" | "settings" | "support";

export function PortalView({ view }: { view: string }) {
  // Admin views delegate to AdminView
  if (view === "admin" || view.startsWith("admin-")) {
    return <AdminView view={view} />;
  }
  return (
    <PortalLayout>
      {view === "dashboard" && <DashboardView />}
      {view === "projects" && <ProjectsView />}
      {view === "datasets" && <DatasetsView />}
      {view === "reports" && <ReportsView />}
      {view === "history" && <HistoryView />}
      {view === "notifications" && <NotificationsView />}
      {view === "invoices" && <InvoicesView />}
      {view === "profile" && <ProfileView />}
      {view === "apikeys" && <ApiKeysView />}
      {view === "settings" && <SettingsView />}
      {view === "support" && <SupportView />}
    </PortalLayout>
  );
}

// =================================================================
// DASHBOARD VIEW
// =================================================================
function DashboardView() {
  const { t } = useI18n();
  const { setAiOpen } = useAppStore();
  const { folderPath } = useDataSourceStore();
  const { data, loading, refresh, loadedAt } = useProductionData(folderPath);
  const [range, setRange] = useState<"day" | "week" | "month" | "year">("day");
  const [refreshing, setRefreshing] = useState(false);

  const refreshAll = () => {
    setRefreshing(true);
    refresh().finally(() => {
      setRefreshing(false);
      toast.success(t("dash.ai.refresh"));
    });
  };

  // Format date as dd/mm/yyyy hh:mm
  const formatTimestamp = (d: Date) => {
    const dd = String(d.getDate()).padStart(2, "0");
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const yyyy = d.getFullYear();
    const hh = String(d.getHours()).padStart(2, "0");
    const min = String(d.getMinutes()).padStart(2, "0");
    return `${dd}/${mm}/${yyyy} ${hh}:${min}`;
  };

  if (loading) {
    return (
      <>
        <PageHeader title={t("dash.title")} subtitle={t("common.loading")} />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
          {[...Array(8)].map((_, i) => (
            <Card key={i} className="glass-card border-border/40">
              <CardContent className="p-4">
                <div className="h-8 w-8 rounded-lg bg-muted animate-pulse mb-2" />
                <div className="h-6 w-20 bg-muted animate-pulse rounded mb-1" />
                <div className="h-3 w-16 bg-muted animate-pulse rounded" />
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="grid lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <Card key={i} className="glass-card border-border/40 h-48">
              <CardContent className="p-4">
                <div className="h-4 w-32 bg-muted animate-pulse rounded mb-3" />
                <div className="h-32 w-full bg-muted animate-pulse rounded" />
              </CardContent>
            </Card>
          ))}
        </div>
      </>
    );
  }

  // If no real data, show empty state
  if (!data || data.totalRecords === 0) {
    return (
      <>
        <PageHeader title={t("dash.title")} subtitle={t("dash.ai.subtitle")} />
        <Card className="glass-card border-border/40">
          <CardContent className="py-16 text-center">
            <Database className="h-12 w-12 text-muted-foreground/40 mx-auto mb-4" />
            <h3 className="font-semibold text-lg mb-2">No production data yet</h3>
            <p className="text-sm text-muted-foreground max-w-md mx-auto mb-4">
              Upload your manufacturing data files (tab-separated .txt) to the upload folder, or connect a data source to start seeing real production analytics.
            </p>
            <Button className="btn-brand-gradient text-white" onClick={refreshAll} disabled={refreshing}>
              <RefreshCw className={cn("h-4 w-4", refreshing && "animate-spin")} />
              {t("dash.ai.refresh")}
            </Button>
          </CardContent>
        </Card>
      </>
    );
  }

  // Choose aggregation based on range
  const agg = range === "day" ? data.daily : range === "week" ? data.weekly : range === "month" ? data.monthly : data.yearly;
  const rangeKey = range === "day" ? "day" : range === "week" ? "week" : range === "month" ? "month" : "year";

  const kpiCards = [
    { label: t("dash.kpi.oee"), value: `${data.overallOEE}%`, icon: Gauge, color: "#0EA5E9", sub: `${data.overallAvailability}A × ${data.overallPerformance}P × ${data.overallQuality}Q` },
    { label: t("dash.kpi.quality"), value: `${data.overallQuality}%`, icon: ShieldCheck, color: "#8B5CF6", sub: `${data.totalGood.toLocaleString()} good parts` },
    { label: t("dash.kpi.scrap"), value: `${data.overallScrapRate}%`, icon: AlertTriangle, color: "#F59E0B", sub: `${data.totalScrap.toLocaleString()} scrapped` },
    { label: t("dash.kpi.quantity"), value: data.totalRecords.toLocaleString(), icon: LayoutDashboard, color: "#06B6D4", sub: `${data.products.length} product(s) · ${data.lines.length} line(s)` },
    { label: t("dash.kpi.availability"), value: `${data.overallAvailability}%`, icon: CheckCircle2, color: "#10B981", sub: `${data.daily.length} production days` },
    { label: t("dash.kpi.performance"), value: `${data.overallPerformance}%`, icon: Cpu, color: "#6366F1", sub: `avg cycle ~12min` },
    { label: t("dash.kpi.yield"), value: `${data.overallQuality}%`, icon: CheckCircle2, color: "#22D3EE", sub: `first-pass yield` },
    { label: "Data files", value: data.files.length, icon: Database, color: "#0EA5E9", sub: data.files[0]?.name?.slice(0, 20) ?? "—" },
  ];

  // Error breakdown colors
  const errorColors = ["#EF4444", "#F59E0B", "#8B5CF6", "#06B6D4", "#10B981", "#6366F1", "#EC4899", "#14B8A6"];
  const errorChartData = data.errorBreakdown.map((e, i) => ({
    name: `Phase ${e.phase}`,
    value: e.count,
    color: errorColors[i % errorColors.length],
    percentage: e.percentage,
  }));

  // Hourly distribution chart data
  const hourlyData = data.hourlyDistribution.map((h) => ({
    ...h,
    goodPct: h.total > 0 ? (h.good / h.total) * 100 : 0,
  }));

  return (
    <>
      <PageHeader
        title={t("dash.title")}
        subtitle={
          loadedAt
            ? `${t("dash.lastUpdate")}: ${formatTimestamp(loadedAt)} · ${data.dateRange ? `${data.dateRange.start} → ${data.dateRange.end}` : ""}`
            : t("common.loading")
        }
        action={
          <div className="flex items-center gap-2">
            <Tabs value={range} onValueChange={(v) => setRange(v as never)}>
              <TabsList className="h-9">
                <TabsTrigger value="day" className="text-xs px-3">{t("dash.range.day")}</TabsTrigger>
                <TabsTrigger value="week" className="text-xs px-3">{t("dash.range.week")}</TabsTrigger>
                <TabsTrigger value="month" className="text-xs px-3">{t("dash.range.month")}</TabsTrigger>
                <TabsTrigger value="year" className="text-xs px-3">Yearly</TabsTrigger>
              </TabsList>
            </Tabs>
            <Button variant="outline" size="sm" onClick={refreshAll} disabled={refreshing}>
              <RefreshCw className={cn("h-4 w-4", refreshing && "animate-spin")} />
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm"><Download className="h-4 w-4" />{t("dash.export")}</Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => toast.success(t("reports.generated"))}>
                  <FileText className="h-4 w-4" />{t("dash.exportPDF")}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => toast.success(t("common.exported"))}>
                  <ImageIcon className="h-4 w-4" />{t("dash.exportPNG")}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        }
      />

      {/* KPI cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        {kpiCards.map((k, i) => {
          const Icon = k.icon;
          return (
            <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}>
              <Card className="glass-card border-border/40 card-lift">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg" style={{ background: `${k.color}15`, color: k.color }}>
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="font-display text-2xl font-bold">{k.value}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{k.label}</div>
                  <div className="text-[10px] text-muted-foreground/70 mt-0.5 truncate">{k.sub}</div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Charts row 1: OEE gauge + Production output over time */}
      <div className="grid lg:grid-cols-3 gap-4 mb-4">
        <Card className="glass-card border-border/40">
          <CardHeader className="pb-2"><CardTitle className="text-sm flex items-center gap-2"><Gauge className="h-4 w-4 text-primary" />{t("dash.kpi.oee")}</CardTitle></CardHeader>
          <CardContent>
            <div className="relative h-44">
              <ResponsiveContainer width="100%" height="100%">
                <RadialBarChart innerRadius="68%" outerRadius="100%" data={[{ value: data.overallOEE, fill: "url(#oeeGrad2)" }]} startAngle={90} endAngle={90 - (data.overallOEE / 100) * 360}>
                  <defs>
                    <linearGradient id="oeeGrad2" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#0EA5E9" />
                      <stop offset="100%" stopColor="#6366F1" />
                    </linearGradient>
                  </defs>
                  <RadialBar dataKey="value" cornerRadius={20} background={{ fill: "rgba(14,165,233,0.08)" }} />
                </RadialBarChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display text-3xl font-bold text-gradient-brand">{data.overallOEE}%</span>
                <span className="text-[10px] text-muted-foreground">{data.overallAvailability}%A · {data.overallPerformance}%P · {data.overallQuality}%Q</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Production output over time (Total / Good / Scrap) */}
        <Card className="glass-card border-border/40 lg:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center justify-between">
              <span>{t("dash.charts.production")} — {rangeKey === "day" ? "Daily" : rangeKey === "week" ? "Weekly" : rangeKey === "month" ? "Monthly" : "Yearly"}</span>
              <div className="flex items-center gap-3 text-[10px]">
                <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-sky-500" />Total</span>
                <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-emerald-500" />Good</span>
                <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-amber-500" />Scrap</span>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={176}>
              <AreaChart data={agg} margin={{ top: 5, right: 5, bottom: 0, left: -10 }}>
                <defs>
                  <linearGradient id="gradTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0EA5E9" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#0EA5E9" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradGood" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10B981" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#10B981" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradScrap" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#F59E0B" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#F59E0B" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(14,165,233,0.08)" vertical={false} />
                <XAxis dataKey="dateLabel" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid rgba(14,165,233,0.2)", fontSize: 12 }} />
                <Area type="monotone" dataKey="total" stroke="#0EA5E9" strokeWidth={2} fill="url(#gradTotal)" name="Total" />
                <Area type="monotone" dataKey="good" stroke="#10B981" strokeWidth={2} fill="url(#gradGood)" name="Good" />
                <Area type="monotone" dataKey="scrap" stroke="#F59E0B" strokeWidth={2} fill="url(#gradScrap)" name="Scrap" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Charts row 2: OEE trend + Scrap rate trend + Error breakdown pie */}
      <div className="grid lg:grid-cols-3 gap-4 mb-4">
        <Card className="glass-card border-border/40">
          <CardHeader className="pb-2"><CardTitle className="text-sm">OEE Trend</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={160}>
              <LineChart data={agg} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(14,165,233,0.08)" vertical={false} />
                <XAxis dataKey="dateLabel" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid rgba(14,165,233,0.2)", fontSize: 12 }} />
                <Line type="monotone" dataKey="oee" stroke="#0EA5E9" strokeWidth={2.5} dot={{ r: 3 }} name="OEE" />
                <Line type="monotone" dataKey="availability" stroke="#10B981" strokeWidth={1.5} dot={false} name="Availability" />
                <Line type="monotone" dataKey="performance" stroke="#6366F1" strokeWidth={1.5} dot={false} name="Performance" />
                <Line type="monotone" dataKey="quality" stroke="#8B5CF6" strokeWidth={1.5} dot={false} name="Quality" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="glass-card border-border/40">
          <CardHeader className="pb-2"><CardTitle className="text-sm">Scrap Rate Trend</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={160}>
              <AreaChart data={agg} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
                <defs>
                  <linearGradient id="gradScrapRate" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#F59E0B" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#F59E0B" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(14,165,233,0.08)" vertical={false} />
                <XAxis dataKey="dateLabel" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid rgba(14,165,233,0.2)", fontSize: 12 }} formatter={(v: number) => `${v}%`} />
                <Area type="monotone" dataKey="scrapRate" stroke="#F59E0B" strokeWidth={2.5} fill="url(#gradScrapRate)" name="Scrap rate" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="glass-card border-border/40">
          <CardHeader className="pb-2"><CardTitle className="text-sm">Error Breakdown by Phase</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie data={errorChartData} dataKey="value" innerRadius={35} outerRadius={55} paddingAngle={2}>
                  {errorChartData.map((d, i) => <Cell key={i} fill={d.color} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid rgba(14,165,233,0.2)", fontSize: 12 }} formatter={(v: number, _n: string, p: any) => [`${v} (${p.payload.percentage}%)`, p.payload.name]} />
                <Legend wrapperStyle={{ fontSize: 9 }} formatter={(v) => v} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Charts row 3: Hourly distribution + Operator performance + Error details */}
      <div className="grid lg:grid-cols-3 gap-4">
        <Card className="glass-card border-border/40">
          <CardHeader className="pb-2"><CardTitle className="text-sm">Hourly Output Distribution</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={hourlyData} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(14,165,233,0.08)" vertical={false} />
                <XAxis dataKey="hour" tick={{ fontSize: 9, fill: "hsl(var(--muted-foreground))" }} interval={2} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid rgba(14,165,233,0.2)", fontSize: 12 }} />
                <Bar dataKey="good" stackId="a" fill="#10B981" radius={[0, 0, 0, 0]} name="Good" />
                <Bar dataKey="scrap" stackId="a" fill="#F59E0B" radius={[3, 3, 0, 0]} name="Scrap" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="glass-card border-border/40">
          <CardHeader className="pb-2"><CardTitle className="text-sm">Operator Performance</CardTitle></CardHeader>
          <CardContent className="max-h-[200px] overflow-y-auto no-scrollbar">
            <div className="space-y-1.5">
              {data.operators.slice(0, 8).map((op) => {
                const rate = op.count > 0 ? (op.good / op.count) * 100 : 0;
                return (
                  <div key={op.name} className="flex items-center gap-2 text-xs">
                    <span className="w-10 font-mono font-medium truncate">{op.name}</span>
                    <div className="flex-1 h-5 rounded bg-muted/40 overflow-hidden relative">
                      <div className="h-full bg-emerald-500/60" style={{ width: `${rate}%` }} />
                      <span className="absolute inset-0 flex items-center px-1.5 text-[10px] font-medium">{op.count} pcs · {rate.toFixed(0)}% good</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-border/40">
          <CardHeader className="pb-2 flex items-center justify-between">
            <CardTitle className="text-sm flex items-center gap-2"><Sparkles className="h-4 w-4 text-primary" />{t("dash.ai.title")}</CardTitle>
            <Button size="sm" variant="ghost" className="h-7 text-xs" onClick={() => setAiOpen(true)}>
              <Sparkles className="h-3 w-3" />Ask
            </Button>
          </CardHeader>
          <CardContent className="space-y-2 max-h-[200px] overflow-y-auto no-scrollbar">
            {data.errorBreakdown.slice(0, 3).map((e) => (
              <div key={e.phase} className="glass-card rounded-lg p-2.5">
                <div className="flex items-start gap-2">
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-amber-500/10 text-amber-600 text-xs">
                    <AlertTriangle className="h-3 w-3" />
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium leading-tight">Phase {e.phase} — {e.count} errors</p>
                    <p className="text-[11px] text-muted-foreground mt-0.5">{e.percentage}% of all scrap. Investigate root cause.</p>
                  </div>
                </div>
              </div>
            ))}
            {data.errorBreakdown.length === 0 && (
              <div className="text-xs text-muted-foreground text-center py-4">No errors detected 🎉</div>
            )}
            <Button size="sm" variant="outline" className="w-full text-xs" onClick={() => setAiOpen(true)}>
              <Sparkles className="h-3 w-3" />{t("ai.cta")}
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Data source info */}
      {data.files.length > 0 && (
        <Card className="glass-card border-border/40 mt-4">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Database className="h-3.5 w-3.5" />
              <span>Data source: {data.files.length} file(s) · {data.totalRecords.toLocaleString()} records · {data.products.join(", ") || "—"}</span>
            </div>
          </CardContent>
        </Card>
      )}
    </>
  );
}

// =================================================================
// PROJECTS VIEW
// =================================================================
function ProjectsView() {
  const { t } = useI18n();
  const [projects, setProjects] = useState(PROJECTS);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [newPlant, setNewPlant] = useState("");
  const [newDesc, setNewDesc] = useState("");

  const avgOee = projects.length > 0 ? (projects.reduce((s, p) => s + p.oee, 0) / projects.length).toFixed(1) : "0.0";
  const activeCount = projects.filter((p) => p.status === "active").length;
  const totalDatasets = projects.reduce((s, p) => s + p.datasets, 0);
  const plantCount = new Set(projects.map((p) => p.plant)).size;

  const create = () => {
    if (!newName) { toast.error(t("common.required")); return; }
    const newProject = {
      id: "p" + Date.now(),
      name: newName,
      plant: newPlant || "—",
      line: newName,
      status: "active",
      trend: "up",
      datasets: 0,
      oee: 0,
      availability: 0,
      performance: 0,
      quality: 0,
      updated: "Just now",
      color: "#0EA5E9",
      description: newDesc || "New project — upload manufacturing data to populate OEE metrics",
    };
    setProjects([newProject, ...projects]);
    setNewName(""); setNewPlant(""); setNewDesc(""); setDialogOpen(false);
    toast.success(t("projects.create"));
  };

  const oeeColor = (oee: number) => oee >= 85 ? "#10B981" : oee >= 70 ? "#F59E0B" : "#EF4444";

  return (
    <>
      <PageHeader title={t("projects.title")} subtitle={t("projects.subtitle")} action={
        <Button className="btn-brand-gradient text-white" onClick={() => setDialogOpen(true)}><Plus className="h-4 w-4" />{t("projects.new")}</Button>
      } />

      {/* Summary strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        <Card className="glass-card border-border/40"><CardContent className="p-4">
          <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Total projects</div>
          <div className="text-2xl font-bold mt-1">{projects.length}</div>
          <div className="text-[11px] text-muted-foreground mt-0.5">{activeCount} active</div>
        </CardContent></Card>
        <Card className="glass-card border-border/40"><CardContent className="p-4">
          <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Average OEE</div>
          <div className="text-2xl font-bold mt-1" style={{ color: oeeColor(Number(avgOee)) }}>{avgOee}%</div>
          <div className="text-[11px] text-muted-foreground mt-0.5">across all lines</div>
        </CardContent></Card>
        <Card className="glass-card border-border/40"><CardContent className="p-4">
          <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Datasets</div>
          <div className="text-2xl font-bold mt-1">{totalDatasets}</div>
          <div className="text-[11px] text-muted-foreground mt-0.5">uploaded files</div>
        </CardContent></Card>
        <Card className="glass-card border-border/40"><CardContent className="p-4">
          <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Plants</div>
          <div className="text-2xl font-bold mt-1">{plantCount}</div>
          <div className="text-[11px] text-muted-foreground mt-0.5">manufacturing sites</div>
        </CardContent></Card>
      </div>

      {projects.length === 0 ? (
        <Card className="glass-card border-border/40"><CardContent className="py-12 text-center text-muted-foreground">{t("projects.empty")}</CardContent></Card>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((p) => (
            <Card key={p.id} className="glass-card border-border/40 card-lift overflow-hidden">
              <div className="h-1" style={{ background: p.color }} />
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl" style={{ background: `${p.color}15`, color: p.color }}>
                    <FolderKanban className="h-5 w-5" />
                  </span>
                  <div className="flex items-center gap-1.5">
                    {p.trend === "up" ? (
                      <ArrowUpRight className="h-3.5 w-3.5 text-emerald-500" />
                    ) : (
                      <ArrowDownRight className="h-3.5 w-3.5 text-red-500" />
                    )}
                    <Badge className="text-[10px]" variant="secondary" style={{ color: oeeColor(p.oee) }}>
                      {p.oee > 0 ? `${p.oee}% OEE` : "New"}
                    </Badge>
                  </div>
                </div>
                <h3 className="font-semibold text-base leading-tight">{p.name}</h3>
                <p className="text-[11px] text-muted-foreground mt-1 leading-snug">{p.description}</p>

                {/* OEE breakdown mini-bars */}
                {p.oee > 0 && (
                  <div className="mt-3 space-y-1.5">
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="text-muted-foreground flex items-center gap-1"><Cpu className="h-3 w-3" /> Availability</span>
                      <span className="font-medium">{p.availability}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-muted/60 overflow-hidden">
                      <div className="h-full rounded-full transition-all" style={{ width: `${p.availability}%`, background: "#0EA5E9" }} />
                    </div>
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="text-muted-foreground flex items-center gap-1"><Layers className="h-3 w-3" /> Performance</span>
                      <span className="font-medium">{p.performance}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-muted/60 overflow-hidden">
                      <div className="h-full rounded-full transition-all" style={{ width: `${p.performance}%`, background: "#6366F1" }} />
                    </div>
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="text-muted-foreground flex items-center gap-1"><CheckCircle2 className="h-3 w-3" /> Quality</span>
                      <span className="font-medium">{p.quality}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-muted/60 overflow-hidden">
                      <div className="h-full rounded-full transition-all" style={{ width: `${p.quality}%`, background: "#10B981" }} />
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between mt-4 pt-3 border-t border-border/40">
                  <span className="text-xs text-muted-foreground">{p.datasets} datasets · {p.updated}</span>
                  <Button size="sm" variant="ghost" className="h-7 text-xs">Open</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t("projects.create")}</DialogTitle><DialogDescription>Create a new project to group datasets, dashboards and reports for a line or plant.</DialogDescription></DialogHeader>
          <div className="space-y-3 py-2">
            <div>
              <Label className="text-xs">{t("projects.column.name")}</Label>
              <Input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="e.g. Line D — Bologna plant" />
            </div>
            <div>
              <Label className="text-xs">Plant / site</Label>
              <Input value={newPlant} onChange={(e) => setNewPlant(e.target.value)} placeholder="e.g. Bologna, Modena, Turin" />
            </div>
            <div>
              <Label className="text-xs">Description</Label>
              <Input value={newDesc} onChange={(e) => setNewDesc(e.target.value)} placeholder="Short description of the line or process" />
            </div>
          </div>
          <DialogFooter><Button variant="outline" onClick={() => setDialogOpen(false)}>{t("common.cancel")}</Button><Button className="btn-brand-gradient text-white" onClick={create}>{t("projects.create")}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

// =================================================================
// DATASETS VIEW
// =================================================================
function DatasetsView() {
  const { t } = useI18n();
  const { folderPath, setFolderPath, recursive, setRecursive } = useDataSourceStore();
  const { data: prodData, refresh: refreshProd } = useProductionData(folderPath);
  const [path, setPath] = useState(folderPath);
  const [scanning, setScanning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [scanned, setScanned] = useState(false);
  const [scanningFolder, setScanningFolder] = useState(false);
  const [scanResult, setScanResult] = useState<any>(null);
  const [logExpanded, setLogExpanded] = useState<string | null>(null);

  const scan = () => {
    if (!path) { toast.error(t("common.required")); return; }
    setScanning(true); setProgress(0); setScanned(false);
    const iv = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(iv);
          setScanning(false);
          setScanned(true);
          toast.success("Scan complete");
          refreshProd();
          return 100;
        }
        return p + 10;
      });
    }, 150);
  };

  const connectors = [
    { key: "network", icon: Network },
    { key: "cloud", icon: Cloud },
    { key: "sql", icon: Database },
    { key: "erp", icon: Layers },
    { key: "opcua", icon: Radio },
    { key: "mqtt", icon: Cable },
  ];

  const logEntries = prodData && prodData.files.length > 0
    ? [
        { time: "—", msg: `Loaded ${prodData.files.length} production file(s) from upload folder`, type: "info" as const },
        { time: "—", msg: `Parsed ${prodData.totalRecords.toLocaleString()} total records`, type: "success" as const },
        { time: "—", msg: `Date range: ${prodData.dateRange?.start || "—"} → ${prodData.dateRange?.end || "—"}`, type: "info" as const },
        { time: "—", msg: `Products: ${prodData.products.join(", ") || "—"}`, type: "info" as const },
        { time: "—", msg: `Good parts: ${prodData.totalGood.toLocaleString()} (${prodData.overallQuality}%)`, type: "success" as const },
        { time: "—", msg: `Scrap parts: ${prodData.totalScrap.toLocaleString()} (${prodData.overallScrapRate}%)`, type: "warning" as const },
        { time: "—", msg: `OEE: ${prodData.overallOEE}% (A:${prodData.overallAvailability}% P:${prodData.overallPerformance}% Q:${prodData.overallQuality}%)`, type: "success" as const },
        { time: "—", msg: `Error phases: ${prodData.errorBreakdown.map((e) => `${e.phase}(${e.count})`).join(", ") || "none"}`, type: prodData.errorBreakdown.length > 0 ? "warning" as const : "info" as const },
        { time: "—", msg: "Dashboard ready", type: "success" as const },
      ]
    : [
        { time: "—", msg: "No production files found. Upload .txt files to the upload folder.", type: "info" as const },
      ];

  // Scan the configured folder for data files
  const scanDataFolder = async () => {
    if (!path) { toast.error("Please enter a folder path"); return; }
    setScanningFolder(true);
    try {
      const res = await globalThis.fetch(`/api/data/source?folder=${encodeURIComponent(path)}&recursive=${recursive}`);
      const json = await res.json();
      if (json.ok) {
        setScanResult(json);
        setFolderPath(path);
        toast.success(`Found ${json.totalFiles} files (${json.manufacturingFiles.length} manufacturing, ${json.otherFiles.length} other)`);
        refreshProd();
      } else {
        toast.error(`Scan failed: ${json.error}`);
      }
    } catch (e: any) {
      toast.error(`Error: ${e.message}`);
    } finally {
      setScanningFolder(false);
    }
  };

  return (
    <>
      <PageHeader title={t("datasets.title")} subtitle={t("datasets.subtitle")} />

      {/* Data Source Configuration — upload files from your computer */}
      <Card className="glass-card border-primary/30 mb-5 overflow-hidden">
        <div className="absolute top-0 right-0 px-2 py-0.5 bg-gradient-to-r from-sky-500 to-indigo-500 text-white text-[9px] font-bold uppercase tracking-wider rounded-bl-lg">Upload</div>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm flex items-center gap-2">
            <FolderKanban className="h-4 w-4 text-primary" />
            Data Source — Upload your data files
          </CardTitle>
          <CardDescription className="text-xs">
            The platform runs on a remote server and cannot directly access folders on your local computer. Upload your manufacturing (.txt, .xls) data files here — they will be parsed automatically and the OEE/KPI dashboard will update instantly.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* File Upload Dropzone */}
          <DataFileUpload onUploaded={() => { refreshProd(); toast.success("Files uploaded — dashboard updated"); }} />

          {/* Folder path info */}
          <div className="border-t border-border/40 pt-3">
            <Label className="text-xs font-medium mb-1.5 block">Folder path</Label>
            <div className="flex gap-2">
              <Input
                value={path}
                onChange={(e) => setPath(e.target.value)}
                placeholder="/home/user/production-data or /mnt/shared/manufacturing"
                className="font-mono text-sm"
              />
              <Button className="btn-brand-gradient text-white shrink-0" onClick={scanDataFolder} disabled={scanningFolder}>
                {scanningFolder ? <><RefreshCw className="h-4 w-4 animate-spin" />Scanning…</> : <><Search className="h-4 w-4" />Scan & Apply</>}
              </Button>
            </div>
            <p className="text-[11px] text-muted-foreground mt-1.5">
              Current source: <code className="bg-muted/60 px-1 py-0.5 rounded text-[10px]">{folderPath}</code>
            </p>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium">Scan subdirectories recursively</p>
              <p className="text-[11px] text-muted-foreground">Include data files from subfolders (up to 3 levels deep)</p>
            </div>
            <Switch checked={recursive} onCheckedChange={setRecursive} />
          </div>

          {/* Scan results */}
          {scanResult && (
            <div className="rounded-xl border border-border/40 p-4 space-y-3 bg-muted/20">
              <div className="flex items-center gap-2 text-sm font-medium">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                Scan Results — {scanResult.totalFiles} files found
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="glass-card rounded-lg p-2.5">
                  <div className="text-[10px] text-muted-foreground">Manufacturing files</div>
                  <div className="text-lg font-bold text-sky-600">{scanResult.manufacturingFiles?.length || 0}</div>
                  <div className="text-[10px] text-muted-foreground/70">.txt / .xls</div>
                </div>
                <div className="glass-card rounded-lg p-2.5">
                  <div className="text-[10px] text-muted-foreground">Other data files</div>
                  <div className="text-lg font-bold text-violet-600">{scanResult.otherFiles?.length || 0}</div>
                  <div className="text-[10px] text-muted-foreground/70">.csv / .xlsx</div>
                </div>
              </div>
              {scanResult.manufacturingFiles?.length > 0 && (
                <div>
                  <p className="text-[11px] font-medium text-muted-foreground mb-1">Manufacturing files detected:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {scanResult.manufacturingFiles.slice(0, 10).map((f: string, i: number) => (
                      <Badge key={i} variant="outline" className="text-[10px] font-mono">{f}</Badge>
                    ))}
                    {scanResult.manufacturingFiles.length > 10 && (
                      <Badge variant="secondary" className="text-[10px]">+{scanResult.manufacturingFiles.length - 10} more</Badge>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Folder scan simulation */}
          <div className="border-t border-border/40 pt-4">
            <Label className="text-xs font-medium mb-1.5 block">Quick scan simulation (with progress)</Label>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={scan} disabled={scanning}>
                {scanning ? <><RefreshCw className="h-3.5 w-3.5 animate-spin" />{t("datasets.scanning")}</> : <><Search className="h-3.5 w-3.5" />{t("datasets.scan")}</>}
              </Button>
              <Button variant="outline" size="sm" onClick={() => { refreshProd(); toast.success("Data refreshed from configured folder"); }}>
                <RefreshCw className="h-3.5 w-3.5" />Refresh dashboard
              </Button>
            </div>
            {scanning && <Progress value={progress} className="mt-3 h-1.5" />}
            {scanned && (
              <div className="mt-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 px-3 py-2 text-xs text-emerald-700 dark:text-emerald-400 flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4" /> Scan complete — dashboard updated with data from the configured folder.
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Other data sources */}
      <Card className="glass-card border-border/40 mb-5">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm flex items-center gap-2"><Network className="h-4 w-4 text-primary" />{t("datasets.connectors")}</CardTitle>
          <CardDescription className="text-xs">{t("datasets.connectors.subtitle")}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {connectors.map(({ key, icon: Icon }) => (
              <div key={key} className="glass-card rounded-xl p-3 text-center relative opacity-70 hover:opacity-100 transition-opacity">
                <Badge className="absolute top-1.5 right-1.5 text-[9px] px-1.5 py-0" variant="secondary">{t("common.comingSoon")}</Badge>
                <Icon className="h-6 w-6 mx-auto text-primary mb-1.5" />
                <p className="text-xs font-medium">{t(`datasets.conn.${key}`)}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Detected files */}
      <Card className="glass-card border-border/40 mb-5">
        <CardHeader className="pb-3"><CardTitle className="text-sm">{t("datasets.detected")}</CardTitle></CardHeader>
        <CardContent>
          <div className="max-h-[400px] overflow-y-auto rounded-lg border border-border/40">
            <Table>
              <TableHeader className="sticky top-0 bg-background/95 backdrop-blur z-10">
                <TableRow>
                  <TableHead className="text-xs">{t("reports.column.name")}</TableHead>
                  <TableHead className="text-xs">Records</TableHead>
                  <TableHead className="text-xs">Date range</TableHead>
                  <TableHead className="text-xs">{t("datasets.status.done")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {prodData && prodData.files.length > 0 ? (
                  prodData.files.map((f) => (
                    <TableRow key={f.name} className="hover:bg-muted/40">
                      <TableCell className="font-mono text-xs py-2">{f.name}</TableCell>
                      <TableCell className="text-xs text-muted-foreground">{f.records.toLocaleString()}</TableCell>
                      <TableCell className="text-xs text-muted-foreground">{f.dateRange}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-[10px] border-emerald-500/30 bg-emerald-500/10 text-emerald-600">Ready</Badge>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center text-xs text-muted-foreground py-8">
                      No files found. Upload .txt manufacturing data files via the Datasets page dropzone.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Processing log */}
      <div className="grid lg:grid-cols-2 gap-4">
        <Card className="glass-card border-border/40">
          <CardHeader className="pb-3"><CardTitle className="text-sm">{t("datasets.processing")}</CardTitle></CardHeader>
          <CardContent className="font-mono text-xs space-y-1 max-h-[260px] overflow-y-auto no-scrollbar">
            {logEntries.map((l, i) => (
              <div key={i} className="flex gap-2">
                <span className="text-muted-foreground shrink-0">[{l.time}]</span>
                <span className={cn(
                  l.type === "success" && "text-emerald-600",
                  l.type === "warning" && "text-amber-600",
                  l.type === "info" && "text-foreground",
                )}>{l.msg}</span>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card className="glass-card border-border/40">
          <CardHeader className="pb-3"><CardTitle className="text-sm">{t("datasets.cleaning")}</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <Stat label={t("datasets.rows")} value="48,230" />
              <Stat label={t("datasets.columns")} value="18" />
              <Stat label={t("datasets.duplicates")} value="142" color="text-amber-600" />
              <Stat label={t("datasets.anomalies")} value="23" color="text-red-500" />
              <Stat label={t("datasets.gaps")} value="8" color="text-sky-600" />
              <Stat label={t("datasets.validation")} value="✓ Pass" color="text-emerald-600" />
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}

function Stat({ label, value, color }: { label: string; value: string; color?: string }) {
  return (
    <div className="glass-card rounded-lg p-2.5">
      <div className="text-[10px] text-muted-foreground">{label}</div>
      <div className={cn("font-display text-lg font-bold", color)}>{value}</div>
    </div>
  );
}

// =================================================================
// REPORTS VIEW
// =================================================================
function ReportsView() {
  const { t } = useI18n();
  const [reports, setReports] = useState(REPORTS);
  const [genOpen, setGenOpen] = useState(false);
  const [genType, setGenType] = useState("exec");
  const [genFormat, setGenFormat] = useState("PDF");
  const [generating, setGenerating] = useState(false);

  const generate = () => {
    setGenerating(true);
    setTimeout(() => {
      const name = `${t(`reports.type.${genType}`)} — ${new Date().toLocaleDateString()}`;
      const newReport = {
        id: "r" + Date.now(),
        name,
        type: genType,
        date: new Date().toISOString().slice(0, 16).replace("T", " "),
        size: genFormat === "PDF" ? "1.2 MB" : "0.7 MB",
        format: genFormat,
      };
      setReports([newReport, ...reports]);
      setGenerating(false);
      setGenOpen(false);
      toast.success(t("reports.generated"));
    }, 1000);
  };

  const del = (id: string) => {
    setReports(reports.filter((r) => r.id !== id));
    toast.success(t("common.delete"));
  };

  return (
    <>
      <PageHeader title={t("reports.title")} subtitle={t("reports.subtitle")} action={
        <Button className="btn-brand-gradient text-white" onClick={() => setGenOpen(true)}><Plus className="h-4 w-4" />{t("reports.generate")}</Button>
      } />
      {reports.length === 0 ? (
        <Card className="glass-card border-border/40"><CardContent className="py-12 text-center text-muted-foreground">{t("reports.empty")}</CardContent></Card>
      ) : (
        <Card className="glass-card border-border/40">
          <CardContent className="p-0">
            <div className="max-h-[600px] overflow-y-auto">
              <Table>
                <TableHeader className="sticky top-0 bg-background/95 backdrop-blur z-10">
                  <TableRow>
                    <TableHead className="text-xs">{t("reports.column.name")}</TableHead>
                    <TableHead className="text-xs">{t("reports.column.type")}</TableHead>
                    <TableHead className="text-xs">{t("reports.column.date")}</TableHead>
                    <TableHead className="text-xs">{t("reports.column.size")}</TableHead>
                    <TableHead className="text-xs">{t("reports.column.format")}</TableHead>
                    <TableHead className="text-xs text-right">{t("reports.column.actions")}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {reports.map((r) => (
                    <TableRow key={r.id} className="hover:bg-muted/40">
                      <TableCell className="text-sm py-2.5 font-medium">{r.name}</TableCell>
                      <TableCell><Badge variant="outline" className="text-[10px]">{t(`reports.type.${r.type}`)}</Badge></TableCell>
                      <TableCell className="text-xs text-muted-foreground">{r.date}</TableCell>
                      <TableCell className="text-xs text-muted-foreground">{r.size}</TableCell>
                      <TableCell><Badge variant={r.format === "PDF" ? "secondary" : "outline"} className="text-[10px]">{r.format}</Badge></TableCell>
                      <TableCell className="text-right">
                        <div className="flex gap-1 justify-end">
                          <Button size="sm" variant="ghost" className="h-7 w-7 p-0" onClick={() => toast.success(t("common.exported"))}><Download className="h-3.5 w-3.5" /></Button>
                          <Button size="sm" variant="ghost" className="h-7 w-7 p-0 text-destructive hover:text-destructive" onClick={() => del(r.id)}><Trash2 className="h-3.5 w-3.5" /></Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      )}
      <Dialog open={genOpen} onOpenChange={setGenOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t("reports.generate")}</DialogTitle></DialogHeader>
          <div className="space-y-3 py-2">
            <div>
              <Label className="text-xs">{t("reports.column.type")}</Label>
              <Select value={genType} onValueChange={setGenType}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="exec">{t("reports.type.exec")}</SelectItem>
                  <SelectItem value="weekly">{t("reports.type.weekly")}</SelectItem>
                  <SelectItem value="quality">{t("reports.type.quality")}</SelectItem>
                  <SelectItem value="oee">{t("reports.type.oee")}</SelectItem>
                  <SelectItem value="maintenance">{t("reports.type.maintenance")}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-xs">{t("reports.column.format")}</Label>
              <Select value={genFormat} onValueChange={setGenFormat}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="PDF">PDF</SelectItem>
                  <SelectItem value="PNG">PNG</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter><Button variant="outline" onClick={() => setGenOpen(false)}>{t("common.cancel")}</Button><Button className="btn-brand-gradient text-white" onClick={generate} disabled={generating}>{generating ? t("common.loading") : t("reports.generate")}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

// =================================================================
// HISTORY VIEW
// =================================================================
function HistoryView() {
  const { t } = useI18n();
  return (
    <>
      <PageHeader title={t("portal.nav.history")} subtitle="Restore any previous dashboard version" />
      <div className="grid sm:grid-cols-2 gap-4">
        {DASHBOARD_HISTORY.map((h) => (
          <Card key={h.id} className="glass-card border-border/40 card-lift">
            <CardContent className="p-5 flex items-center gap-4">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary"><History className="h-6 w-6" /></span>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-sm">{h.name}</h3>
                <p className="text-xs text-muted-foreground mt-0.5">{h.date} · {h.author} · {h.snapshots} snapshots</p>
              </div>
              <Button size="sm" variant="outline">Restore</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
}

// =================================================================
// NOTIFICATIONS VIEW
// =================================================================
function NotificationsView() {
  const { t } = useI18n();
  const { items, markAllRead, markRead } = useNotificationStore();
  return (
    <>
      <PageHeader title={t("notifications.title")} action={
        <Button variant="outline" size="sm" onClick={markAllRead}><CheckCircle2 className="h-4 w-4" />{t("notifications.markAllRead")}</Button>
      } />
      {items.length === 0 ? (
        <Card className="glass-card border-border/40"><CardContent className="py-12 text-center text-muted-foreground">{t("notifications.empty")}</CardContent></Card>
      ) : (
        <div className="space-y-2">
          {items.map((n) => (
            <Card key={n.id} className={cn("glass-card border-border/40 card-lift cursor-pointer", !n.read && "ring-1 ring-primary/20")} onClick={() => markRead(n.id)}>
              <CardContent className="p-4 flex items-start gap-3">
                <span className={cn(
                  "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
                  n.type === "warning" && "bg-amber-500/10 text-amber-600",
                  n.type === "success" && "bg-emerald-500/10 text-emerald-600",
                  n.type === "info" && "bg-sky-500/10 text-sky-600",
                  n.type === "error" && "bg-red-500/10 text-red-600",
                )}>
                  {n.type === "warning" ? <AlertTriangle className="h-4 w-4" /> : n.type === "success" ? <CheckCircle2 className="h-4 w-4" /> : <Bell className="h-4 w-4" />}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold">{n.title}</p>
                    {!n.read && <span className="h-2 w-2 rounded-full bg-primary" />}
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">{n.body}</p>
                  <p className="text-[10px] text-muted-foreground/70 mt-1">{n.time}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </>
  );
}

// =================================================================
// INVOICES VIEW
// =================================================================
function InvoicesView() {
  const { t } = useI18n();
  return (
    <>
      <PageHeader title={t("invoices.title")} subtitle={t("invoices.subtitle")} />
      <Card className="glass-card border-border/40">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-xs">{t("invoices.column.number")}</TableHead>
                <TableHead className="text-xs">{t("invoices.column.date")}</TableHead>
                <TableHead className="text-xs">{t("invoices.column.amount")}</TableHead>
                <TableHead className="text-xs">{t("invoices.column.status")}</TableHead>
                <TableHead className="text-xs text-right">{t("invoices.column.actions")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {INVOICES.map((inv) => (
                <TableRow key={inv.number} className="hover:bg-muted/40">
                  <TableCell className="font-mono text-xs py-2.5">{inv.number}</TableCell>
                  <TableCell className="text-xs text-muted-foreground">{inv.date}</TableCell>
                  <TableCell className="text-sm font-medium">{inv.amount}</TableCell>
                  <TableCell><Badge variant="outline" className="text-[10px] border-emerald-500/30 bg-emerald-500/10 text-emerald-600">{t("invoices.status.paid")}</Badge></TableCell>
                  <TableCell className="text-right"><Button size="sm" variant="ghost" className="h-7 w-7 p-0" onClick={() => toast.success(t("common.exported"))}><Download className="h-3.5 w-3.5" /></Button></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}

// =================================================================
// PROFILE VIEW
// =================================================================
function ProfileView() {
  const { t } = useI18n();
  const { user, updateUser, toggleTwoFactor } = useAuthStore();
  const [form, setForm] = useState({
    fullName: user?.fullName ?? "",
    email: user?.email ?? "",
    company: user?.company ?? "",
    phone: "+39 366 378 6189",
    country: user?.country ?? "Italy",
    language: user?.language ?? "en",
    timezone: "Europe/Rome",
  });

  if (!user) return null;
  const daysToExpire = Math.max(0, Math.ceil((new Date(user.passwordExpiresAt).getTime() - Date.now()) / (1000 * 60 * 60 * 24)));

  const save = () => {
    updateUser({ fullName: form.fullName, email: form.email, company: form.company, country: form.country, language: form.language });
    toast.success(t("profile.saved"));
  };

  return (
    <>
      <PageHeader title={t("profile.title")} subtitle={t("profile.subtitle")} />
      {daysToExpire < 30 && (
        <div className="rounded-lg bg-amber-500/10 border border-amber-500/20 px-3 py-2 text-xs text-amber-700 dark:text-amber-400 flex items-center gap-2 mb-4">
          <AlertTriangle className="h-4 w-4" />{t("profile.passwordExpired", { days: daysToExpire })}
        </div>
      )}
      <div className="grid lg:grid-cols-3 gap-5">
        <Card className="glass-card border-border/40">
          <CardContent className="p-5 text-center">
            <Avatar className="h-24 w-24 mx-auto mb-3"><AvatarFallback className="bg-gradient-to-br from-sky-400 to-indigo-500 text-white text-2xl font-bold">{user.fullName?.[0]}</AvatarFallback></Avatar>
            <h3 className="font-semibold">{user.fullName}</h3>
            <p className="text-xs text-muted-foreground">{user.email}</p>
            <Badge className="mt-2" variant="secondary">{user.role === "admin" ? t("auth.role.admin") : t("auth.role.user")}</Badge>
            <Button variant="outline" size="sm" className="w-full mt-3"><FileText className="h-4 w-4" />{t("profile.upload")}</Button>
          </CardContent>
        </Card>
        <Card className="glass-card border-border/40 lg:col-span-2">
          <CardContent className="p-5 space-y-4">
            <div className="grid sm:grid-cols-2 gap-3">
              <Field label={t("profile.fullName")}><Input value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} /></Field>
              <Field label={t("profile.email")}><Input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></Field>
              <Field label={t("auth.company")}><Input value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} /></Field>
              <Field label={t("profile.phone")}><Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></Field>
              <Field label={t("profile.country")}><Input value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} /></Field>
              <Field label={t("profile.timezone")}><Input value={form.timezone} onChange={(e) => setForm({ ...form, timezone: e.target.value })} /></Field>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-border/40">
              <div>
                <p className="text-sm font-medium">{t("profile.twoFactor")}</p>
                <p className="text-xs text-muted-foreground">{user.twoFactorEnabled ? t("common.enabled") : t("common.disabled")}</p>
              </div>
              <Switch checked={user.twoFactorEnabled} onCheckedChange={() => { toggleTwoFactor(); toast.success(user.twoFactorEnabled ? "2FA disabled" : "2FA enabled"); }} />
            </div>
            <Button className="btn-brand-gradient text-white" onClick={save}>{t("profile.save")}</Button>
          </CardContent>
        </Card>
      </div>
    </>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <div><Label className="text-xs font-medium mb-1.5 block">{label}</Label>{children}</div>;
}

// =================================================================
// API KEYS VIEW
// =================================================================
function ApiKeysView() {
  const { t } = useI18n();
  const [keys, setKeys] = useState(API_KEYS);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");

  const create = () => {
    if (!name) return;
    const newKey = { id: "k" + Date.now(), name, key: "ptp_live_" + Math.random().toString(36).slice(2, 26), created: new Date().toISOString().slice(0, 10), lastUsed: "Never" };
    setKeys([newKey, ...keys]);
    setName(""); setOpen(false);
    toast.success(t("apiKeys.copied"));
    navigator.clipboard?.writeText(newKey.key).catch(() => {});
  };
  const revoke = (id: string) => { setKeys(keys.filter((k) => k.id !== id)); toast.success("Key revoked"); };

  return (
    <>
      <PageHeader title={t("apiKeys.title")} subtitle={t("apiKeys.subtitle")} action={
        <Button className="btn-brand-gradient text-white" onClick={() => setOpen(true)}><Plus className="h-4 w-4" />{t("apiKeys.create")}</Button>
      } />
      {keys.length === 0 ? (
        <Card className="glass-card border-border/40"><CardContent className="py-12 text-center text-muted-foreground">{t("apiKeys.empty")}</CardContent></Card>
      ) : (
        <div className="space-y-2">
          {keys.map((k) => (
            <Card key={k.id} className="glass-card border-border/40 card-lift">
              <CardContent className="p-4 flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary"><KeyRound className="h-4 w-4" /></span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">{k.name}</p>
                  <p className="text-xs font-mono text-muted-foreground truncate">{k.key.slice(0, 16)}••••••••••••</p>
                  <p className="text-[10px] text-muted-foreground/70 mt-0.5">{t("apiKeys.created")}: {k.created} · {t("apiKeys.lastUsed")}: {k.lastUsed}</p>
                </div>
                <Button size="sm" variant="ghost" className="h-8 w-8 p-0" onClick={() => { navigator.clipboard?.writeText(k.key); toast.success(t("apiKeys.copied")); }}><Copy className="h-3.5 w-3.5" /></Button>
                <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-destructive hover:text-destructive" onClick={() => revoke(k.id)}><Trash2 className="h-3.5 w-3.5" /></Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t("apiKeys.create")}</DialogTitle></DialogHeader>
          <div className="py-2"><Label className="text-xs">{t("apiKeys.name")}</Label><Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Production sync" /></div>
          <DialogFooter><Button variant="outline" onClick={() => setOpen(false)}>{t("common.cancel")}</Button><Button className="btn-brand-gradient text-white" onClick={create}>{t("apiKeys.create")}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

// =================================================================
// SETTINGS VIEW
// =================================================================
function SettingsView() {
  const { t, locale, setLocale } = useI18n();
  const { theme, toggleTheme } = useAppStore();
  const { user, toggleTwoFactor } = useAuthStore();
  const { folderPath, setFolderPath, recursive, setRecursive } = useDataSourceStore();
  const [settings, setSettings] = useState({
    sessionTimeout: "30",
    retention: "90",
    emailNotif: true,
    pushNotif: true,
    weeklyDigest: true,
    anomalyAlerts: true,
  });
  const [dsPath, setDsPath] = useState(folderPath);

  const save = () => {
    setFolderPath(dsPath);
    toast.success(t("settings.saved"));
  };

  return (
    <>
      <PageHeader title={t("settings.title")} subtitle={t("settings.subtitle")} action={<Button className="btn-brand-gradient text-white" onClick={save}>{t("common.save")}</Button>} />
      <div className="grid lg:grid-cols-2 gap-4">
        {/* Data Source Configuration */}
        <Card className="glass-card border-primary/30 lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2">
              <FolderKanban className="h-4 w-4 text-primary" />
              Data Source Configuration
            </CardTitle>
            <CardDescription className="text-xs">
              Specify where your manufacturing (.txt, .xls) data files are located on the server. The platform reads from this folder to build the OEE/KPI dashboard. For files on your local computer, use the upload dropzone on the Datasets page instead.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <Label className="text-xs font-medium mb-1.5 block">Folder path</Label>
              <Input value={dsPath} onChange={(e) => setDsPath(e.target.value)} placeholder="/home/user/production-data or /mnt/shared/manufacturing" className="font-mono text-sm" />
            </div>
            <div className="flex items-center justify-between">
              <div><p className="text-sm font-medium">Scan subdirectories</p><p className="text-xs text-muted-foreground">Include files from subfolders</p></div>
              <Switch checked={recursive} onCheckedChange={setRecursive} />
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-border/40">
          <CardHeader><CardTitle className="text-sm flex items-center gap-2"><Shield className="h-4 w-4 text-primary" />{t("settings.security")}</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <div><p className="text-sm font-medium">{t("settings.sessionTimeout")}</p></div>
              <Select value={settings.sessionTimeout} onValueChange={(v) => setSettings({ ...settings, sessionTimeout: v })}>
                <SelectTrigger className="w-32 h-8 text-xs"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="15">{t("settings.sessionTimeout.15")}</SelectItem>
                  <SelectItem value="30">{t("settings.sessionTimeout.30")}</SelectItem>
                  <SelectItem value="60">{t("settings.sessionTimeout.60")}</SelectItem>
                  <SelectItem value="240">{t("settings.sessionTimeout.240")}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between">
              <div><p className="text-sm font-medium">{t("profile.twoFactor")}</p><p className="text-xs text-muted-foreground">{user?.twoFactorEnabled ? t("common.enabled") : t("common.disabled")}</p></div>
              <Switch checked={user?.twoFactorEnabled ?? false} onCheckedChange={() => { toggleTwoFactor(); toast.success("Updated"); }} />
            </div>
            <div className="rounded-lg bg-muted/40 p-3 text-xs text-muted-foreground">
              <p className="font-medium text-foreground mb-1">{t("settings.passwordRotation")}</p>
              <p>{t("settings.passwordRotation.desc")}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-border/40">
          <CardHeader><CardTitle className="text-sm flex items-center gap-2"><Bell className="h-4 w-4 text-primary" />{t("settings.notifications")}</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <ToggleRow label={t("settings.emailNotif")} checked={settings.emailNotif} onChange={(v) => setSettings({ ...settings, emailNotif: v })} />
            <ToggleRow label={t("settings.pushNotif")} checked={settings.pushNotif} onChange={(v) => setSettings({ ...settings, pushNotif: v })} />
            <ToggleRow label={t("settings.weeklyDigest")} checked={settings.weeklyDigest} onChange={(v) => setSettings({ ...settings, weeklyDigest: v })} />
            <ToggleRow label={t("settings.anomalyAlerts")} checked={settings.anomalyAlerts} onChange={(v) => setSettings({ ...settings, anomalyAlerts: v })} />
          </CardContent>
        </Card>

        <Card className="glass-card border-border/40">
          <CardHeader><CardTitle className="text-sm flex items-center gap-2"><Sparkles className="h-4 w-4 text-primary" />{t("settings.appearance")}</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <ToggleRow label={t("settings.darkMode")} checked={theme === "dark"} onChange={toggleTheme} />
            <div>
              <p className="text-sm font-medium mb-2">{t("settings.language")}</p>
              <div className="grid grid-cols-3 gap-2">
                {(["en", "it", "fr"] as const).map((l) => (
                  <button key={l} onClick={() => setLocale(l)} className={cn("rounded-lg p-2 text-xs font-medium border transition-colors", l === locale ? "border-primary bg-primary/10 text-primary" : "border-border hover:bg-muted/40")}>
                    {l === "en" ? "English" : l === "it" ? "Italiano" : "Français"}
                  </button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-border/40">
          <CardHeader><CardTitle className="text-sm flex items-center gap-2"><Database className="h-4 w-4 text-primary" />{t("settings.data")}</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <div><p className="text-sm font-medium">{t("settings.retention")}</p></div>
              <Select value={settings.retention} onValueChange={(v) => setSettings({ ...settings, retention: v })}>
                <SelectTrigger className="w-32 h-8 text-xs"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="30">{t("settings.retention.30")}</SelectItem>
                  <SelectItem value="90">{t("settings.retention.90")}</SelectItem>
                  <SelectItem value="365">{t("settings.retention.365")}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}

function ToggleRow({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between">
      <p className="text-sm font-medium">{label}</p>
      <Switch checked={checked} onCheckedChange={onChange} />
    </div>
  );
}

// =================================================================
// DATA FILE UPLOAD COMPONENT
// =================================================================
function DataFileUpload({ onUploaded }: { onUploaded: () => void }) {
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadResults, setUploadResults] = useState<Array<{ name: string; size: number; saved: boolean; error?: string }>>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = async (files: FileList | File[]) => {
    const fileArr = Array.from(files);
    if (fileArr.length === 0) return;

    setUploading(true);
    try {
      const formData = new FormData();
      for (const f of fileArr) {
        formData.append("files", f);
      }
      const res = await globalThis.fetch("/api/data/upload", {
        method: "POST",
        body: formData,
      });
      const json = await res.json();
      if (json.ok) {
        setUploadResults(json.results || []);
        if (json.uploaded > 0) {
          toast.success(`Uploaded ${json.uploaded} file(s) successfully`);
          onUploaded();
        }
        const failed = (json.results || []).filter((r: any) => !r.saved);
        if (failed.length > 0) {
          toast.error(`${failed.length} file(s) failed to upload`);
        }
      } else {
        toast.error(`Upload failed: ${json.error}`);
      }
    } catch (e: any) {
      toast.error(`Upload error: ${e.message}`);
    } finally {
      setUploading(false);
    }
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        multiple
        accept=".txt,.xls,.xlsx,.csv,.json"
        className="hidden"
        onChange={(e) => {
          if (e.target.files && e.target.files.length > 0) {
            handleFiles(e.target.files);
            e.target.value = "";
          }
        }}
      />
      {/* Dropzone */}
      <div
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            handleFiles(e.dataTransfer.files);
          }
        }}
        onClick={() => inputRef.current?.click()}
        className={cn(
          "relative rounded-2xl border-2 border-dashed p-8 text-center cursor-pointer transition-all",
          dragging
            ? "border-primary bg-primary/5 scale-[1.01]"
            : "border-border/60 hover:border-primary/40 hover:bg-muted/30"
        )}
      >
        {uploading ? (
          <div className="flex flex-col items-center gap-2">
            <RefreshCw className="h-8 w-8 animate-spin text-primary" />
            <p className="text-sm font-medium">Uploading files…</p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <span className={cn(
              "inline-flex h-12 w-12 items-center justify-center rounded-2xl transition-colors",
              dragging ? "bg-primary/15 text-primary" : "bg-primary/10 text-primary"
            )}>
              <Upload className="h-6 w-6" />
            </span>
            <p className="text-sm font-medium">
              {dragging ? "Drop files here" : "Drag & drop files or click to browse"}
            </p>
            <p className="text-[11px] text-muted-foreground">
              Supported: .txt, .xls, .xlsx, .csv — Max 50 MB per file
            </p>
            <p className="text-[10px] text-muted-foreground/70 mt-1">
              Select files from your computer
            </p>
          </div>
        )}
      </div>

      {/* Upload results */}
      {uploadResults.length > 0 && (
        <div className="mt-3 space-y-1.5">
          <p className="text-[11px] font-medium text-muted-foreground">Upload results:</p>
          {uploadResults.map((r, i) => (
            <div key={i} className={cn(
              "flex items-center gap-2 rounded-lg px-3 py-2 text-xs",
              r.saved ? "bg-emerald-500/10 border border-emerald-500/20" : "bg-red-500/10 border border-red-500/20"
            )}>
              {r.saved ? (
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
              ) : (
                <AlertTriangle className="h-3.5 w-3.5 text-red-500 shrink-0" />
              )}
              <span className="font-mono flex-1 truncate">{r.name}</span>
              <span className="text-muted-foreground">{formatSize(r.size)}</span>
              {r.error && <span className="text-red-500 text-[10px]">{r.error}</span>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// =================================================================
// SUPPORT VIEW
// =================================================================
function SupportView() {
  const { t } = useI18n();
  const { setAiOpen } = useAppStore();
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => { setSending(false); setSubject(""); setMessage(""); toast.success(t("support.sent")); }, 800);
  };

  const faqs = [
    { q: "How do I connect a production folder?", a: "Navigate to Datasets, enter your folder path (e.g. /home/user/production-data) and click Scan. Patapo AI will detect files, clean data and build dashboards automatically." },
    { q: "Can I export reports to PDF?", a: "Yes. Go to Reports and click Generate, then choose PDF format. Executive summaries, OEE reports and weekly reports are all available." },
    { q: "How does the AI assistant work?", a: "The AI assistant uses your production data to answer natural-language questions, generate summaries and recommend improvements. Click the sparkle icon in the bottom-right corner." },
    { q: "Is my data secure?", a: "Yes. We use encrypted credentials, 2FA, session timeouts, role-based access, audit logging and full GDPR compliance. Passwords must be rotated every 365 days." },
  ];

  return (
    <>
      <PageHeader title={t("support.title")} subtitle={t("support.subtitle")} />
      <div className="grid lg:grid-cols-3 gap-4">
        <Card className="glass-card border-border/40">
          <CardHeader><CardTitle className="text-sm flex items-center gap-2"><LifeBuoy className="h-4 w-4 text-primary" />{t("support.kb")}</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            {faqs.map((f, i) => (
              <details key={i} className="group rounded-lg glass-card p-2.5">
                <summary className="text-xs font-medium cursor-pointer list-none flex items-center justify-between">{f.q}<Plus className="h-3 w-3 group-open:rotate-45 transition-transform" /></summary>
                <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </CardContent>
        </Card>
        <Card className="glass-card border-border/40 lg:col-span-2">
          <CardHeader><CardTitle className="text-sm">{t("support.ticket")}</CardTitle></CardHeader>
          <CardContent>
            <form onSubmit={submit} className="space-y-3">
              <Field label={t("support.subject")}><Input value={subject} onChange={(e) => setSubject(e.target.value)} required /></Field>
              <Field label={t("support.message")}><Textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={5} required /></Field>
              <div className="flex gap-2">
                <Button type="submit" disabled={sending} className="btn-brand-gradient text-white"><Send className="h-4 w-4" />{sending ? t("common.loading") : t("support.send")}</Button>
                <Button type="button" variant="outline" onClick={() => setAiOpen(true)}><Sparkles className="h-4 w-4" />{t("support.chat")}</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
