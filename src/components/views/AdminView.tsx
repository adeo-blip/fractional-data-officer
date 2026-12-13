"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  Users, Database, FileText, Activity, Server, Shield, Bell, BarChart3,
  HardDrive, Cpu, Search, Download, MoreHorizontal, Trash2, KeyRound,
  CheckCircle2, XCircle, AlertTriangle, ArrowUpRight, ArrowDownRight,
  Plus, Filter, ChevronUp, ChevronDown, Ban, Power, Globe, Clock,
  TrendingUp, DollarSign, Zap, Send, Sparkles,
} from "lucide-react";
import { useI18n } from "@/i18n/useI18n";
import { useAuthStore } from "@/store";
import { PortalLayout, PageHeader } from "@/components/layout/PortalLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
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
  ADMIN_USERS, AUDIT_LOGS, LOGIN_HISTORY, ACTIVE_SESSIONS, SUBSCRIPTIONS,
  SYSTEM_ANALYTICS, PLATFORM_HEALTH, DETECTED_FILES, REPORTS,
} from "@/lib/data/mockData";

type AdminViewType =
  | "admin" | "admin-users" | "admin-datasets" | "admin-audit" | "admin-logins"
  | "admin-sessions" | "admin-subscriptions" | "admin-notifications"
  | "admin-analytics" | "admin-storage" | "admin-ai" | "admin-health";

export function AdminView({ view }: { view: string }) {
  return (
    <PortalLayout isAdmin>
      {view === "admin" && <AdminOverview />}
      {view === "admin-users" && <AdminUsers />}
      {view === "admin-datasets" && <AdminDatasets />}
      {view === "admin-audit" && <AdminAudit />}
      {view === "admin-logins" && <AdminLogins />}
      {view === "admin-sessions" && <AdminSessions />}
      {view === "admin-subscriptions" && <AdminSubscriptions />}
      {view === "admin-notifications" && <AdminNotifications />}
      {view === "admin-analytics" && <AdminAnalytics />}
      {view === "admin-storage" && <AdminStorage />}
      {view === "admin-ai" && <AdminAI />}
      {view === "admin-health" && <AdminHealth />}
    </PortalLayout>
  );
}

function StatCard({ label, value, delta, deltaUp = true, icon: Icon, color = "#0EA5E9" }: { label: string; value: string | number; delta?: string; deltaUp?: boolean; icon: any; color?: string }) {
  return (
    <Card className="glass-card border-border/40 card-lift">
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg" style={{ background: `${color}15`, color }}>
            <Icon className="h-4 w-4" />
          </span>
          {delta && (
            <span className={cn("text-xs font-medium flex items-center gap-0.5", deltaUp ? "text-emerald-600" : "text-red-500")}>
              {deltaUp ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
              {delta}
            </span>
          )}
        </div>
        <div className="font-display text-2xl font-bold">{value}</div>
        <div className="text-xs text-muted-foreground mt-0.5">{label}</div>
      </CardContent>
    </Card>
  );
}

// =================================================================
// ADMIN OVERVIEW
// =================================================================
function AdminOverview() {
  const { t } = useI18n();
  const totalDatasets = DETECTED_FILES.filter((f) => f.status === "done").length;
  const operational = PLATFORM_HEALTH.filter((p) => p.status === "operational").length;
  const allHealthy = operational === PLATFORM_HEALTH.length;

  return (
    <>
      <PageHeader title={t("admin.title")} subtitle={t("admin.subtitle")} />
      <div className={cn("rounded-xl p-4 mb-4 flex items-center gap-3", allHealthy ? "bg-emerald-500/10 border border-emerald-500/20" : "bg-amber-500/10 border border-amber-500/20")}>
        <span className={cn("inline-flex h-9 w-9 items-center justify-center rounded-lg", allHealthy ? "bg-emerald-500/20 text-emerald-600" : "bg-amber-500/20 text-amber-600")}>
          {allHealthy ? <CheckCircle2 className="h-5 w-5" /> : <AlertTriangle className="h-5 w-5" />}
        </span>
        <div>
          <p className="text-sm font-semibold">{allHealthy ? "All systems operational" : "Degraded performance detected"}</p>
          <p className="text-xs text-muted-foreground">{operational}/{PLATFORM_HEALTH.length} services operational · Last check: just now</p>
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        <StatCard label={t("admin.stat.users")} value={ADMIN_USERS.length} delta="+3" icon={Users} />
        <StatCard label={t("admin.stat.active")} value="8" delta="+2" icon={Activity} color="#10B981" />
        <StatCard label={t("admin.stat.datasets")} value={totalDatasets} delta="+5" icon={Database} color="#6366F1" />
        <StatCard label={t("admin.stat.reports")} value={REPORTS.length} delta="+1" icon={FileText} color="#8B5CF6" />
      </div>
      <div className="grid lg:grid-cols-3 gap-4">
        <Card className="glass-card border-border/40 lg:col-span-2">
          <CardHeader className="pb-2"><CardTitle className="text-sm">30-day platform activity</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={SYSTEM_ANALYTICS} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(14,165,233,0.08)" vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} interval={5} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid rgba(14,165,233,0.2)", fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Line type="monotone" dataKey="logins" stroke="#0EA5E9" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="datasets" stroke="#06B6D4" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="reports" stroke="#6366F1" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="aiQueries" stroke="#8B5CF6" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card className="glass-card border-border/40">
          <CardHeader className="pb-2"><CardTitle className="text-sm">{t("admin.nav.health")}</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            {PLATFORM_HEALTH.slice(0, 5).map((h) => (
              <div key={h.service} className="flex items-center justify-between text-xs">
                <span className="font-medium">{h.service}</span>
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground">{h.uptime}%</span>
                  <span className={cn("h-2 w-2 rounded-full", h.status === "operational" ? "bg-emerald-500" : h.status === "degraded" ? "bg-amber-500" : "bg-red-500")} />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
      <Card className="glass-card border-border/40 mt-4">
        <CardHeader className="pb-2"><CardTitle className="text-sm">Recent activity</CardTitle></CardHeader>
        <CardContent className="space-y-2 max-h-[280px] overflow-y-auto no-scrollbar">
          {AUDIT_LOGS.slice(0, 6).map((a) => (
            <div key={a.id} className="flex items-center gap-3 text-xs py-1.5 border-b border-border/40 last:border-b-0">
              <Avatar className="h-7 w-7"><AvatarFallback className="text-[10px] bg-primary/10 text-primary">{a.user.split(" ").map((w) => w[0]).slice(0, 2).join("")}</AvatarFallback></Avatar>
              <div className="flex-1 min-w-0">
                <p className="truncate"><span className="font-medium">{a.user}</span> <span className="text-muted-foreground">{a.action}</span> <code className="text-[10px] bg-muted/60 px-1 py-0.5 rounded">{a.target}</code></p>
              </div>
              <span className="text-[10px] text-muted-foreground/70 shrink-0">{a.time.split(" ")[1]}</span>
            </div>
          ))}
        </CardContent>
      </Card>
    </>
  );
}

// =================================================================
// ADMIN USERS
// =================================================================
type SortKey = "fullName" | "role" | "status" | "registered" | "lastLogin" | "pwdExpires";

function AdminUsers() {
  const { t } = useI18n();
  const [users, setUsers] = useState(ADMIN_USERS);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortKey, setSortKey] = useState<SortKey>("registered");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [page, setPage] = useState(0);
  const [deleteTarget, setDeleteTarget] = useState<typeof ADMIN_USERS[0] | null>(null);
  const pageSize = 10;

  const filtered = useMemo(() => {
    let r = users.filter((u) =>
      (u.fullName.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())) &&
      (roleFilter === "all" || u.role === roleFilter) &&
      (statusFilter === "all" || u.status === statusFilter)
    );
    r = [...r].sort((a, b) => {
      const av = String(a[sortKey]);
      const bv = String(b[sortKey]);
      return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
    });
    return r;
  }, [users, search, roleFilter, statusFilter, sortKey, sortDir]);

  const paged = filtered.slice(page * pageSize, (page + 1) * pageSize);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir(sortDir === "asc" ? "desc" : "asc");
    else { setSortKey(key); setSortDir("asc"); }
  };

  const exportCSV = () => {
    const headers = ["Full Name", "Email", "Role", "Status", "Country", "Language", "2FA", "Registered", "Registered Time", "Last Login", "Password Expires"];
    const rows = filtered.map((u) => [u.fullName, u.email, u.role, u.status, u.country, u.language, u.twoFactor ? "Yes" : "No", u.registered, u.registeredTime, u.lastLogin, u.pwdExpires]);
    const csv = [headers, ...rows].map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "patapo-users.csv"; a.click();
    URL.revokeObjectURL(url);
    toast.success(t("common.exported"));
  };

  const resetPwd = (u: typeof ADMIN_USERS[0]) => toast.success(t("admin.users.resetSent") + ` → ${u.email}`);
  const toggleStatus = (u: typeof ADMIN_USERS[0]) => {
    setUsers(users.map((x) => x.id === u.id ? { ...x, status: x.status === "active" ? "suspended" : "active" } : x));
    toast.success(u.status === "active" ? t("admin.users.suspend") : t("admin.users.activate"));
  };
  const confirmDelete = () => {
    if (!deleteTarget) return;
    setUsers(users.filter((u) => u.id !== deleteTarget.id));
    toast.success(t("admin.users.deleted"));
    setDeleteTarget(null);
  };

  const SortHeader = ({ k, label }: { k: SortKey; label: string }) => (
    <TableHead className="text-xs" aria-sort={sortKey === k ? (sortDir === "asc" ? "ascending" : "descending") : "none"}>
      <button onClick={() => toggleSort(k)} className="inline-flex items-center gap-1 hover:text-foreground">
        {label}
        {sortKey === k && (sortDir === "asc" ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />)}
      </button>
    </TableHead>
  );

  return (
    <>
      <PageHeader title={t("admin.nav.users")} action={
        <Button variant="outline" onClick={exportCSV}><Download className="h-4 w-4" />{t("admin.users.exportCSV")}</Button>
      } />
      <Card className="glass-card border-border/40 mb-4">
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-2">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input value={search} onChange={(e) => { setSearch(e.target.value); setPage(0); }} placeholder={t("admin.users.search")} className="pl-9" />
            </div>
            <Select value={roleFilter} onValueChange={(v) => { setRoleFilter(v); setPage(0); }}>
              <SelectTrigger className="w-32"><SelectValue placeholder={t("admin.users.role")} /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("common.all")}</SelectItem>
                <SelectItem value="admin">{t("auth.role.admin")}</SelectItem>
                <SelectItem value="user">{t("auth.role.user")}</SelectItem>
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={(v) => { setStatusFilter(v); setPage(0); }}>
              <SelectTrigger className="w-36"><SelectValue placeholder={t("admin.users.status")} /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("common.all")}</SelectItem>
                <SelectItem value="active">{t("common.active")}</SelectItem>
                <SelectItem value="suspended">{t("common.suspended")}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>
      <Card className="glass-card border-border/40">
        <CardContent className="p-0">
          <div className="max-h-[600px] overflow-y-auto">
            <Table>
              <TableHeader className="sticky top-0 bg-background/95 backdrop-blur z-10">
                <TableRow>
                  <TableHead className="text-xs">{t("auth.fullName")}</TableHead>
                  <SortHeader k="role" label={t("admin.users.role")} />
                  <SortHeader k="status" label={t("admin.users.status")} />
                  <TableHead className="text-xs">{t("admin.users.country")}</TableHead>
                  <TableHead className="text-xs">{t("admin.users.lang")}</TableHead>
                  <TableHead className="text-xs">{t("admin.users.2fa")}</TableHead>
                  <SortHeader k="registered" label={t("admin.users.registered")} />
                  <SortHeader k="lastLogin" label={t("admin.users.lastLogin")} />
                  <SortHeader k="pwdExpires" label={t("admin.users.pwdExpires")} />
                  <TableHead className="text-xs text-right">{t("common.edit")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paged.map((u) => {
                  const daysToExpire = Math.ceil((new Date(u.pwdExpires).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
                  return (
                    <TableRow key={u.id} className="hover:bg-muted/40">
                      <TableCell className="py-2">
                        <div className="flex items-center gap-2">
                          <Avatar className="h-7 w-7"><AvatarFallback className="text-[10px] bg-gradient-to-br from-sky-400 to-indigo-500 text-white">{u.fullName.split(" ").map((w) => w[0]).slice(0, 2).join("")}</AvatarFallback></Avatar>
                          <div><p className="text-xs font-medium">{u.fullName}</p><p className="text-[10px] text-muted-foreground">{u.email}</p></div>
                        </div>
                      </TableCell>
                      <TableCell><Badge variant="outline" className={cn("text-[10px]", u.role === "admin" ? "border-primary/30 bg-primary/10 text-primary" : "")}>{u.role === "admin" ? t("auth.role.admin") : t("auth.role.user")}</Badge></TableCell>
                      <TableCell><Badge variant="outline" className={cn("text-[10px]", u.status === "active" ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-600" : "border-amber-500/30 bg-amber-500/10 text-amber-600")}>{u.status === "active" ? t("common.active") : t("common.suspended")}</Badge></TableCell>
                      <TableCell className="text-xs text-muted-foreground">{u.country}</TableCell>
                      <TableCell className="text-xs font-mono uppercase">{u.language}</TableCell>
                      <TableCell>{u.twoFactor ? <Shield className="h-3.5 w-3.5 text-emerald-600" /> : <span className="text-muted-foreground text-xs">—</span>}</TableCell>
                      <TableCell className="text-xs text-muted-foreground"><div>{u.registered}</div><div className="text-[10px]">{u.registeredTime}</div></TableCell>
                      <TableCell className="text-xs text-muted-foreground">{u.lastLogin}</TableCell>
                      <TableCell className={cn("text-xs", daysToExpire < 14 ? "text-red-500 font-medium" : "text-muted-foreground")}>{u.pwdExpires}</TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild><Button size="sm" variant="ghost" className="h-7 w-7 p-0"><MoreHorizontal className="h-3.5 w-3.5" /></Button></DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => resetPwd(u)}><KeyRound className="h-3.5 w-3.5" />{t("admin.users.resetPassword")}</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => toggleStatus(u)}>{u.status === "active" ? <><Ban className="h-3.5 w-3.5" />{t("admin.users.suspend")}</> : <><Power className="h-3.5 w-3.5" />{t("admin.users.activate")}</>}</DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-destructive focus:text-destructive" onClick={() => setDeleteTarget(u)}><Trash2 className="h-3.5 w-3.5" />{t("admin.users.delete")}</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
      <div className="flex items-center justify-between mt-3 text-xs text-muted-foreground">
        <span>Showing {page * pageSize + 1}–{Math.min((page + 1) * pageSize, filtered.length)} of {filtered.length}</span>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" disabled={page === 0} onClick={() => setPage(page - 1)}>Previous</Button>
          <Button size="sm" variant="outline" disabled={(page + 1) * pageSize >= filtered.length} onClick={() => setPage(page + 1)}>Next</Button>
        </div>
      </div>

      <Dialog open={!!deleteTarget} onOpenChange={(o) => !o && setDeleteTarget(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle className="flex items-center gap-2"><AlertTriangle className="h-5 w-5 text-destructive" />{t("admin.users.delete")}</DialogTitle><DialogDescription>{t("admin.users.confirmDelete")}</DialogDescription></DialogHeader>
          {deleteTarget && <p className="text-sm">{deleteTarget.fullName} · {deleteTarget.email}</p>}
          <DialogFooter><Button variant="outline" onClick={() => setDeleteTarget(null)}>{t("common.cancel")}</Button><Button variant="destructive" onClick={confirmDelete}>{t("common.delete")}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

// =================================================================
// ADMIN DATASETS
// =================================================================
function AdminDatasets() {
  const { t } = useI18n();
  const totalRows = DETECTED_FILES.reduce((s, f) => s + f.rows, 0);
  const totalAnomalies = DETECTED_FILES.reduce((s, f) => s + f.anomalies, 0);
  const totalDups = DETECTED_FILES.reduce((s, f) => s + f.dups, 0);
  const owners = ADMIN_USERS.slice(2, 9);

  return (
    <>
      <PageHeader title={t("admin.nav.datasets")} subtitle="All datasets across all users" />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
        <StatCard label="Total datasets" value={DETECTED_FILES.length} icon={Database} />
        <StatCard label="Rows processed" value={totalRows.toLocaleString()} icon={BarChart3} color="#06B6D4" />
        <StatCard label="Anomalies flagged" value={totalAnomalies} icon={AlertTriangle} color="#F59E0B" />
        <StatCard label="Duplicates removed" value={totalDups} icon={CheckCircle2} color="#10B981" />
      </div>
      <Card className="glass-card border-border/40">
        <CardContent className="p-0">
          <div className="max-h-[600px] overflow-y-auto">
            <Table>
              <TableHeader className="sticky top-0 bg-background/95 backdrop-blur z-10">
                <TableRow>
                  <TableHead className="text-xs">File</TableHead>
                  <TableHead className="text-xs">Owner</TableHead>
                  <TableHead className="text-xs">Size</TableHead>
                  <TableHead className="text-xs">Rows</TableHead>
                  <TableHead className="text-xs">Status</TableHead>
                  <TableHead className="text-xs">Scanned</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {DETECTED_FILES.map((f, i) => (
                  <TableRow key={f.name} className="hover:bg-muted/40">
                    <TableCell className="font-mono text-xs py-2">{f.name}</TableCell>
                    <TableCell className="text-xs">{owners[i % owners.length].fullName}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">{f.size}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">{f.rows > 0 ? f.rows.toLocaleString() : "—"}</TableCell>
                    <TableCell><Badge variant="outline" className={cn("text-[10px]", f.status === "done" ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-600" : f.status === "queued" ? "border-muted-foreground/30 bg-muted/40 text-muted-foreground" : "")}>{t(`datasets.status.${f.status}`)}</Badge></TableCell>
                    <TableCell className="text-xs text-muted-foreground">2025-07-0{7 - (i % 6)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </>
  );
}

// =================================================================
// ADMIN AUDIT LOGS
// =================================================================
function AdminAudit() {
  const { t } = useI18n();
  const [actionFilter, setActionFilter] = useState("all");
  const actions = [...new Set(AUDIT_LOGS.map((a) => a.action.split(".")[0]))];
  const filtered = AUDIT_LOGS.filter((a) => actionFilter === "all" || a.action.startsWith(actionFilter));

  return (
    <>
      <PageHeader title={t("admin.audit.title")} action={
        <Select value={actionFilter} onValueChange={setActionFilter}>
          <SelectTrigger className="w-40"><SelectValue placeholder={t("common.filter")} /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("common.all")}</SelectItem>
            {actions.map((a) => <SelectItem key={a} value={a}>{a}</SelectItem>)}
          </SelectContent>
        </Select>
      } />
      {filtered.length === 0 ? (
        <Card className="glass-card border-border/40"><CardContent className="py-12 text-center text-muted-foreground">{t("admin.audit.empty")}</CardContent></Card>
      ) : (
        <Card className="glass-card border-border/40">
          <CardContent className="p-0">
            <div className="max-h-[600px] overflow-y-auto">
              <Table>
                <TableHeader className="sticky top-0 bg-background/95 backdrop-blur z-10">
                  <TableRow>
                    <TableHead className="text-xs">{t("admin.audit.time")}</TableHead>
                    <TableHead className="text-xs">{t("admin.audit.user")}</TableHead>
                    <TableHead className="text-xs">{t("admin.audit.action")}</TableHead>
                    <TableHead className="text-xs">{t("admin.audit.target")}</TableHead>
                    <TableHead className="text-xs">{t("admin.audit.ip")}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((a) => (
                    <TableRow key={a.id} className="hover:bg-muted/40">
                      <TableCell className="text-xs text-muted-foreground py-2 font-mono">{a.time}</TableCell>
                      <TableCell className="text-xs">{a.user}</TableCell>
                      <TableCell><code className="text-[10px] bg-primary/10 text-primary px-1.5 py-0.5 rounded">{a.action}</code></TableCell>
                      <TableCell className="text-xs font-mono text-muted-foreground">{a.target}</TableCell>
                      <TableCell className="text-xs text-muted-foreground font-mono">{a.ip}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      )}
    </>
  );
}

// =================================================================
// ADMIN LOGIN HISTORY
// =================================================================
function AdminLogins() {
  const { t } = useI18n();
  const total = LOGIN_HISTORY.length;
  const success = LOGIN_HISTORY.filter((l) => l.success).length;
  const failed = total - success;
  const uniqueIPs = new Set(LOGIN_HISTORY.map((l) => l.ip)).size;

  return (
    <>
      <PageHeader title={t("admin.logins.title")} />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
        <StatCard label="Logins today" value={total} icon={Activity} />
        <StatCard label="Success rate" value={`${Math.round((success / total) * 100)}%`} icon={CheckCircle2} color="#10B981" />
        <StatCard label="Failed attempts" value={failed} icon={XCircle} color="#EF4444" />
        <StatCard label="Unique IPs" value={uniqueIPs} icon={Globe} color="#6366F1" />
      </div>
      <Card className="glass-card border-border/40">
        <CardContent className="p-0">
          <div className="max-h-[600px] overflow-y-auto">
            <Table>
              <TableHeader className="sticky top-0 bg-background/95 backdrop-blur z-10">
                <TableRow>
                  <TableHead className="text-xs">Time</TableHead>
                  <TableHead className="text-xs">User</TableHead>
                  <TableHead className="text-xs">IP</TableHead>
                  <TableHead className="text-xs">Country</TableHead>
                  <TableHead className="text-xs">2FA</TableHead>
                  <TableHead className="text-xs">Result</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {LOGIN_HISTORY.map((l, i) => (
                  <TableRow key={i} className="hover:bg-muted/40">
                    <TableCell className="text-xs font-mono text-muted-foreground py-2">{l.time}</TableCell>
                    <TableCell><div><p className="text-xs font-medium">{l.user}</p><p className="text-[10px] text-muted-foreground">{l.email}</p></div></TableCell>
                    <TableCell className="text-xs font-mono text-muted-foreground">{l.ip}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">{l.country}</TableCell>
                    <TableCell>{l.twoFactor ? <Shield className="h-3.5 w-3.5 text-emerald-600" /> : <span className="text-muted-foreground text-xs">—</span>}</TableCell>
                    <TableCell>{l.success ? <Badge variant="outline" className="text-[10px] border-emerald-500/30 bg-emerald-500/10 text-emerald-600">Success</Badge> : <Badge variant="outline" className="text-[10px] border-red-500/30 bg-red-500/10 text-red-600">Failed</Badge>}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </>
  );
}

// =================================================================
// ADMIN SESSIONS
// =================================================================
function AdminSessions() {
  const { t } = useI18n();
  const [sessions, setSessions] = useState(ACTIVE_SESSIONS);
  const revoke = (i: number) => { setSessions(sessions.filter((_, idx) => idx !== i)); toast.success(t("admin.sessions.revoked")); };
  const revokeAll = () => { setSessions([]); toast.success("All sessions revoked"); };

  return (
    <>
      <PageHeader title={t("admin.sessions.title")} action={<Button variant="outline" onClick={revokeAll}><Ban className="h-4 w-4" />Revoke all</Button>} />
      <div className="space-y-2">
        {sessions.map((s, i) => (
          <Card key={i} className="glass-card border-border/40 card-lift">
            <CardContent className="p-4 flex items-center gap-3">
              <Avatar className="h-9 w-9"><AvatarFallback className="text-xs bg-gradient-to-br from-sky-400 to-indigo-500 text-white">{s.user.split(" ").map((w) => w[0]).slice(0, 2).join("")}</AvatarFallback></Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">{s.user}</p>
                <p className="text-xs text-muted-foreground">{s.device} · {s.location} · {s.ip} · since {s.started}</p>
              </div>
              <Button size="sm" variant="ghost" className="text-destructive hover:text-destructive" onClick={() => revoke(i)}><Ban className="h-3.5 w-3.5" />{t("admin.sessions.revoke")}</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
}

// =================================================================
// ADMIN SUBSCRIPTIONS
// =================================================================
function AdminSubscriptions() {
  const { t } = useI18n();
  const monthly = SUBSCRIPTIONS.filter((s) => s.plan === "Monthly" && s.status === "active").length;
  const mrr = monthly * 490;
  const trial = SUBSCRIPTIONS.filter((s) => s.status === "trial").length;

  return (
    <>
      <PageHeader title={t("admin.subscriptions.title")} />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
        <StatCard label="MRR" value={`€${mrr.toLocaleString()}`} delta="+8%" icon={DollarSign} color="#10B981" />
        <StatCard label="Active subs" value={SUBSCRIPTIONS.filter((s) => s.status === "active").length} icon={TrendingUp} />
        <StatCard label="Trials" value={trial} icon={Clock} color="#F59E0B" />
        <StatCard label="Churned (30d)" value="1" deltaUp={false} delta="-1" icon={ArrowDownRight} color="#EF4444" />
      </div>
      <Card className="glass-card border-border/40">
        <CardContent className="p-0">
          <Table>
            <TableHeader><TableRow>
              <TableHead className="text-xs">User</TableHead>
              <TableHead className="text-xs">Plan</TableHead>
              <TableHead className="text-xs">Amount</TableHead>
              <TableHead className="text-xs">Status</TableHead>
              <TableHead className="text-xs">Since</TableHead>
              <TableHead className="text-xs">Renewal</TableHead>
            </TableRow></TableHeader>
            <TableBody>
              {SUBSCRIPTIONS.map((s, i) => (
                <TableRow key={i} className="hover:bg-muted/40">
                  <TableCell className="py-2"><div><p className="text-xs font-medium">{s.user}</p><p className="text-[10px] text-muted-foreground">{s.email}</p></div></TableCell>
                  <TableCell><Badge variant="outline" className={cn("text-[10px]", s.plan === "Monthly" ? "border-sky-500/30 bg-sky-500/10 text-sky-600" : s.plan === "Hourly" ? "border-violet-500/30 bg-violet-500/10 text-violet-600" : "border-amber-500/30 bg-amber-500/10 text-amber-600")}>{s.plan}</Badge></TableCell>
                  <TableCell className="text-xs font-medium">{s.amount}</TableCell>
                  <TableCell><Badge variant="outline" className={cn("text-[10px]", s.status === "active" ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-600" : s.status === "trial" ? "border-amber-500/30 bg-amber-500/10 text-amber-600" : "border-red-500/30 bg-red-500/10 text-red-600")}>{s.status}</Badge></TableCell>
                  <TableCell className="text-xs text-muted-foreground">{s.since}</TableCell>
                  <TableCell className="text-xs text-muted-foreground">{s.renewal}</TableCell>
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
// ADMIN NOTIFICATIONS (send)
// =================================================================
function AdminNotifications() {
  const { t } = useI18n();
  const [form, setForm] = useState({ title: "", body: "", audience: "all", priority: "info" });
  const [sent, setSent] = useState([
    { title: "Platform maintenance scheduled", body: "Brief downtime on Sunday 02:00–02:30 CET.", time: "2 hours ago", audience: "All users" },
    { title: "New AI feature: anomaly predictions", body: "AI can now predict anomalies up to 24h ahead.", time: "Yesterday", audience: "All users" },
    { title: "Security advisory", body: "Please rotate API keys created before June 2025.", time: "3 days ago", audience: "Admins" },
  ]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent([{ title: form.title, body: form.body, time: "Just now", audience: form.audience === "all" ? "All users" : form.audience === "admins" ? "Admins" : "Active" }, ...sent]);
    setForm({ title: "", body: "", audience: "all", priority: "info" });
    toast.success(`Notification sent to ${form.audience === "all" ? "all users" : form.audience}`);
  };

  return (
    <>
      <PageHeader title={t("admin.nav.notifications")} subtitle="Send platform-wide notifications to users" />
      <div className="grid lg:grid-cols-2 gap-4">
        <Card className="glass-card border-border/40">
          <CardHeader><CardTitle className="text-sm">Compose notification</CardTitle></CardHeader>
          <CardContent>
            <form onSubmit={submit} className="space-y-3">
              <div><Label className="text-xs">Title</Label><Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required /></div>
              <div><Label className="text-xs">Body</Label><Textarea value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} rows={4} required /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><Label className="text-xs">Audience</Label>
                  <Select value={form.audience} onValueChange={(v) => setForm({ ...form, audience: v })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent><SelectItem value="all">All users</SelectItem><SelectItem value="admins">Admins</SelectItem><SelectItem value="active">Active</SelectItem><SelectItem value="suspended">Suspended</SelectItem></SelectContent>
                  </Select>
                </div>
                <div><Label className="text-xs">Priority</Label>
                  <Select value={form.priority} onValueChange={(v) => setForm({ ...form, priority: v })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent><SelectItem value="info">Info</SelectItem><SelectItem value="warning">Warning</SelectItem><SelectItem value="success">Success</SelectItem><SelectItem value="error">Error</SelectItem></SelectContent>
                  </Select>
                </div>
              </div>
              <Button type="submit" className="btn-brand-gradient text-white w-full"><Send className="h-4 w-4" />Send notification</Button>
            </form>
          </CardContent>
        </Card>
        <Card className="glass-card border-border/40">
          <CardHeader><CardTitle className="text-sm">Recently sent</CardTitle></CardHeader>
          <CardContent className="space-y-2 max-h-[400px] overflow-y-auto no-scrollbar">
            {sent.map((n, i) => (
              <div key={i} className="glass-card rounded-lg p-3">
                <div className="flex items-start justify-between gap-2"><p className="text-sm font-medium">{n.title}</p><span className="text-[10px] text-muted-foreground shrink-0">{n.time}</span></div>
                <p className="text-xs text-muted-foreground mt-1">{n.body}</p>
                <Badge variant="secondary" className="text-[9px] mt-1.5">{n.audience}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </>
  );
}

// =================================================================
// ADMIN ANALYTICS
// =================================================================
function AdminAnalytics() {
  const { t } = useI18n();
  const totalLogins = SYSTEM_ANALYTICS.reduce((s, d) => s + d.logins, 0);
  const totalDatasets = SYSTEM_ANALYTICS.reduce((s, d) => s + d.datasets, 0);
  const totalReports = SYSTEM_ANALYTICS.reduce((s, d) => s + d.reports, 0);
  const totalAI = SYSTEM_ANALYTICS.reduce((s, d) => s + d.aiQueries, 0);

  return (
    <>
      <PageHeader title={t("admin.analytics.title")} />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
        <StatCard label="Logins (30d)" value={totalLogins.toLocaleString()} icon={Users} />
        <StatCard label="Datasets (30d)" value={totalDatasets.toLocaleString()} icon={Database} color="#06B6D4" />
        <StatCard label="Reports (30d)" value={totalReports.toLocaleString()} icon={FileText} color="#6366F1" />
        <StatCard label="AI queries (30d)" value={totalAI.toLocaleString()} icon={Sparkles} color="#8B5CF6" />
      </div>
      <div className="grid lg:grid-cols-2 gap-4">
        {[
          { title: "Logins", key: "logins", color: "#0EA5E9", chart: "area" },
          { title: "Datasets processed", key: "datasets", color: "#06B6D4", chart: "bar" },
          { title: "Reports generated", key: "reports", color: "#6366F1", chart: "line" },
          { title: "AI queries", key: "aiQueries", color: "#8B5CF6", chart: "area" },
        ].map((c) => (
          <Card key={c.key} className="glass-card border-border/40">
            <CardHeader className="pb-2"><CardTitle className="text-sm">{c.title}</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={180}>
                {c.chart === "area" ? (
                  <AreaChart data={SYSTEM_ANALYTICS} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
                    <defs><linearGradient id={`g-${c.key}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={c.color} stopOpacity={0.5} /><stop offset="100%" stopColor={c.color} stopOpacity={0} /></linearGradient></defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(14,165,233,0.08)" vertical={false} />
                    <XAxis dataKey="day" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} interval={6} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid rgba(14,165,233,0.2)", fontSize: 12 }} />
                    <Area type="monotone" dataKey={c.key} stroke={c.color} strokeWidth={2} fill={`url(#g-${c.key})`} />
                  </AreaChart>
                ) : c.chart === "bar" ? (
                  <BarChart data={SYSTEM_ANALYTICS} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(14,165,233,0.08)" vertical={false} />
                    <XAxis dataKey="day" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} interval={6} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid rgba(14,165,233,0.2)", fontSize: 12 }} />
                    <Bar dataKey={c.key} fill={c.color} radius={[3, 3, 0, 0]} />
                  </BarChart>
                ) : (
                  <LineChart data={SYSTEM_ANALYTICS} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(14,165,233,0.08)" vertical={false} />
                    <XAxis dataKey="day" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} interval={6} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid rgba(14,165,233,0.2)", fontSize: 12 }} />
                    <Line type="monotone" dataKey={c.key} stroke={c.color} strokeWidth={2} dot={false} />
                  </LineChart>
                )}
              </ResponsiveContainer>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
}

// =================================================================
// ADMIN STORAGE
// =================================================================
function AdminStorage() {
  const { t } = useI18n();
  const used = 248;
  const quota = 500;
  const pct = (used / quota) * 100;
  const breakdown = [
    { name: "Datasets", value: 140, color: "#0EA5E9" },
    { name: "Reports", value: 38, color: "#06B6D4" },
    { name: "Snapshots", value: 24, color: "#6366F1" },
    { name: "Logs", value: 12, color: "#8B5CF6" },
    { name: "Other", value: 34, color: "#22D3EE" },
  ];

  return (
    <>
      <PageHeader title={t("admin.storage.title")} />
      <div className="grid lg:grid-cols-3 gap-4">
        <Card className="glass-card border-border/40">
          <CardHeader className="pb-2"><CardTitle className="text-sm">Storage used</CardTitle></CardHeader>
          <CardContent>
            <div className="relative h-44">
              <ResponsiveContainer width="100%" height="100%">
                <RadialBarChart innerRadius="68%" outerRadius="100%" data={[{ value: pct, fill: "url(#storageGrad)" }]} startAngle={90} endAngle={90 - (pct / 100) * 360}>
                  <defs><linearGradient id="storageGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#0EA5E9" /><stop offset="100%" stopColor="#6366F1" /></linearGradient></defs>
                  <RadialBar dataKey="value" cornerRadius={20} background={{ fill: "rgba(14,165,233,0.08)" }} />
                </RadialBarChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display text-2xl font-bold text-gradient-brand">{used} GB</span>
                <span className="text-[10px] text-muted-foreground">of {quota} GB · {pct.toFixed(1)}%</span>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card border-border/40 lg:col-span-2">
          <CardHeader className="pb-2"><CardTitle className="text-sm">Breakdown by type</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={breakdown} dataKey="value" innerRadius={40} outerRadius={65} paddingAngle={2}>
                  {breakdown.map((d, i) => <Cell key={i} fill={d.color} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid rgba(14,165,233,0.2)", fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
      <Card className="glass-card border-border/40 mt-4">
        <CardHeader className="pb-2"><CardTitle className="text-sm">Recent uploads</CardTitle></CardHeader>
        <CardContent>
          <Table>
            <TableHeader><TableRow>
              <TableHead className="text-xs">File</TableHead>
              <TableHead className="text-xs">Owner</TableHead>
              <TableHead className="text-xs">Size</TableHead>
              <TableHead className="text-xs">Uploaded</TableHead>
            </TableRow></TableHeader>
            <TableBody>
              {DETECTED_FILES.slice(0, 5).map((f, i) => (
                <TableRow key={f.name}>
                  <TableCell className="font-mono text-xs py-2">{f.name}</TableCell>
                  <TableCell className="text-xs">{ADMIN_USERS[(i + 2) % ADMIN_USERS.length].fullName}</TableCell>
                  <TableCell className="text-xs text-muted-foreground">{f.size}</TableCell>
                  <TableCell className="text-xs text-muted-foreground">2025-07-0{7 - i}</TableCell>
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
// ADMIN AI USAGE
// =================================================================
function AdminAI() {
  const { t } = useI18n();
  const topQuestions = [
    { q: "Why did OEE drop yesterday?", count: 482 },
    { q: "Generate an executive summary", count: 367 },
    { q: "Explain production losses", count: 289 },
    { q: "Show biggest quality issues", count: 214 },
    { q: "Predict maintenance opportunities", count: 168 },
  ];
  const models = [
    { name: "GPT-4", value: 60, color: "#0EA5E9" },
    { name: "GPT-3.5", value: 30, color: "#06B6D4" },
    { name: "Claude", value: 10, color: "#6366F1" },
  ];

  return (
    <>
      <PageHeader title={t("admin.ai.title")} />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
        <StatCard label={t("admin.ai.queries")} value="4,820" delta="+12%" icon={Sparkles} />
        <StatCard label={t("admin.ai.tokens")} value="1.2M" delta="+8%" icon={Cpu} color="#06B6D4" />
        <StatCard label="Avg response" value="1.4s" delta="-0.2s" icon={Clock} color="#10B981" />
        <StatCard label="Cost (month)" value="€48" delta="+€4" icon={DollarSign} color="#8B5CF6" />
      </div>
      <div className="grid lg:grid-cols-3 gap-4">
        <Card className="glass-card border-border/40 lg:col-span-2">
          <CardHeader className="pb-2"><CardTitle className="text-sm">AI queries — 30 days</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={SYSTEM_ANALYTICS} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
                <defs><linearGradient id="aiGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8B5CF6" stopOpacity={0.5} /><stop offset="100%" stopColor="#8B5CF6" stopOpacity={0} /></linearGradient></defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(14,165,233,0.08)" vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} interval={5} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid rgba(14,165,233,0.2)", fontSize: 12 }} />
                <Area type="monotone" dataKey="aiQueries" stroke="#8B5CF6" strokeWidth={2} fill="url(#aiGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card className="glass-card border-border/40">
          <CardHeader className="pb-2"><CardTitle className="text-sm">Model usage</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={models} dataKey="value" innerRadius={40} outerRadius={65} paddingAngle={2}>
                  {models.map((m, i) => <Cell key={i} fill={m.color} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid rgba(14,165,233,0.2)", fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
      <Card className="glass-card border-border/40 mt-4">
        <CardHeader className="pb-2"><CardTitle className="text-sm">Top user questions</CardTitle></CardHeader>
        <CardContent className="space-y-2">
          {topQuestions.map((q, i) => (
            <div key={i} className="flex items-center gap-3">
              <span className="text-xs font-mono text-muted-foreground w-6">{i + 1}.</span>
              <span className="text-sm flex-1">{q.q}</span>
              <div className="w-32"><Progress value={(q.count / 482) * 100} className="h-1.5" /></div>
              <span className="text-xs font-medium w-12 text-right">{q.count}</span>
            </div>
          ))}
        </CardContent>
      </Card>
    </>
  );
}

// =================================================================
// ADMIN HEALTH
// =================================================================
function AdminHealth() {
  const { t } = useI18n();
  const allHealthy = PLATFORM_HEALTH.every((p) => p.status === "operational");
  const incidents = [
    { date: "2025-06-28", duration: "12 min", service: "AI engine", status: "resolved" },
    { date: "2025-06-15", duration: "34 min", service: "Webhooks", status: "resolved" },
    { date: "2025-05-30", duration: "8 min", service: "Database", status: "resolved" },
  ];
  const uptimeData = Array.from({ length: 30 }, (_, i) => ({ day: `D${i + 1}`, uptime: 99.5 + Math.random() * 0.5 }));

  return (
    <>
      <PageHeader title={t("admin.health.title")} />
      <div className={cn("rounded-xl p-4 mb-4 flex items-center gap-3", allHealthy ? "bg-emerald-500/10 border border-emerald-500/20" : "bg-amber-500/10 border border-amber-500/20")}>
        <span className={cn("inline-flex h-10 w-10 items-center justify-center rounded-lg", allHealthy ? "bg-emerald-500/20 text-emerald-600" : "bg-amber-500/20 text-amber-600")}>
          {allHealthy ? <CheckCircle2 className="h-6 w-6" /> : <AlertTriangle className="h-6 w-6" />}
        </span>
        <div><p className="text-sm font-semibold">{allHealthy ? "All systems operational" : "Some services degraded"}</p><p className="text-xs text-muted-foreground">{PLATFORM_HEALTH.filter((p) => p.status === "operational").length} of {PLATFORM_HEALTH.length} services operational</p></div>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-4">
        {PLATFORM_HEALTH.map((h) => (
          <Card key={h.service} className="glass-card border-border/40 card-lift">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">{h.service}</span>
                <span className={cn("h-2.5 w-2.5 rounded-full", h.status === "operational" ? "bg-emerald-500" : h.status === "degraded" ? "bg-amber-500" : "bg-red-500")} />
              </div>
              <div className="flex items-center justify-between text-xs">
                <div><span className="text-muted-foreground">Latency: </span><span className="font-medium">{h.latency}</span></div>
                <div><span className="text-muted-foreground">{t("admin.health.uptime")}: </span><span className="font-medium">{h.uptime}%</span></div>
              </div>
              <div className="mt-2"><Progress value={h.uptime} className="h-1" /></div>
            </CardContent>
          </Card>
        ))}
      </div>
      <Card className="glass-card border-border/40 mb-4">
        <CardHeader className="pb-2"><CardTitle className="text-sm">{t("admin.health.uptime")}</CardTitle></CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={140}>
            <LineChart data={uptimeData} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(14,165,233,0.08)" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} interval={5} axisLine={false} tickLine={false} />
              <YAxis domain={[99, 100]} tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid rgba(14,165,233,0.2)", fontSize: 12 }} />
              <Line type="monotone" dataKey="uptime" stroke="#10B981" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
      <Card className="glass-card border-border/40">
        <CardHeader className="pb-2"><CardTitle className="text-sm">Incident history</CardTitle></CardHeader>
        <CardContent className="space-y-2">
          {incidents.map((inc, i) => (
            <div key={i} className="flex items-center justify-between text-xs py-2 border-b border-border/40 last:border-b-0">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600"><AlertTriangle className="h-3.5 w-3.5" /></span>
                <div><p className="font-medium">{inc.service} · {inc.duration} downtime</p><p className="text-[10px] text-muted-foreground">{inc.date}</p></div>
              </div>
              <Badge variant="outline" className="text-[10px] border-emerald-500/30 bg-emerald-500/10 text-emerald-600">Resolved</Badge>
            </div>
          ))}
        </CardContent>
      </Card>
    </>
  );
}
