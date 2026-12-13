// Mock manufacturing data for dashboard, reports, admin, etc.

export const PRODUCTION_TREND_24H = Array.from({ length: 24 }, (_, i) => {
  const base = 480 + Math.sin((i - 6) / 3) * 140 + Math.sin(i / 2) * 60;
  const noisy = base + (Math.random() - 0.5) * 80;
  return {
    hour: `${String(i).padStart(2, "0")}:00`,
    units: Math.max(200, Math.round(noisy)),
    target: 550,
    scrap: Math.round(Math.max(2, 3.5 + (Math.random() - 0.5) * 2) * 100) / 100,
    oee: Math.round((70 + Math.sin(i / 4) * 10 + (Math.random() - 0.5) * 6) * 10) / 10,
  };
});

export const PRODUCTION_TREND_7D = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, i) => ({
  day,
  units: 11000 + Math.round(Math.sin(i / 1.5) * 1200 + Math.random() * 800),
  target: 13200,
  scrap: Math.round((2.5 + Math.random() * 1.5) * 100) / 100,
  oee: Math.round((74 + Math.sin(i / 1.5) * 6 + Math.random() * 3) * 10) / 10,
}));

export const PRODUCTION_TREND_30D = Array.from({ length: 30 }, (_, i) => ({
  day: `D${i + 1}`,
  units: 11000 + Math.round(Math.sin(i / 4) * 1500 + Math.random() * 1000),
  oee: Math.round((75 + Math.sin(i / 4) * 7 + (Math.random() - 0.5) * 4) * 10) / 10,
}));

export const QUALITY_TREND_7D = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => ({
  day,
  quality: Math.round((93 + Math.random() * 5) * 10) / 10,
  scrap: Math.round((2 + Math.random() * 2.5) * 100) / 100,
  yield: Math.round((94 + Math.random() * 4) * 10) / 10,
}));

export const DOWNTIME_CAUSES = [
  { name: "Changeover", value: 52, color: "#0EA5E9" },
  { name: "Micro-stops", value: 38, color: "#06B6D4" },
  { name: "Tooling", value: 28, color: "#6366F1" },
  { name: "Maintenance", value: 14, color: "#8B5CF6" },
  { name: "Other", value: 10, color: "#22D3EE" },
];

export const MACHINE_UTILIZATION = [
  { machine: "CNC-01", utilization: 92 },
  { machine: "CNC-02", utilization: 87 },
  { machine: "CNC-03", utilization: 64 },
  { machine: "CNC-04", utilization: 91 },
  { machine: "CNC-05", utilization: 88 },
  { machine: "CNC-06", utilization: 79 },
  { machine: "PRESS-01", utilization: 84 },
  { machine: "PRESS-02", utilization: 76 },
];

export const SHIFT_OUTPUT = [
  { shift: "Morning", units: 4820, scrap: 142 },
  { shift: "Afternoon", units: 4520, scrap: 168 },
  { shift: "Night", units: 3500, scrap: 119 },
];

export const LINE_OUTPUT = [
  { line: "Line A", units: 3120, oee: 82.1 },
  { line: "Line B", units: 2840, oee: 78.4 },
  { line: "Line C", units: 2680, oee: 76.2 },
  { line: "Line D", units: 2410, oee: 74.8 },
  { line: "Line E", units: 1790, oee: 71.3 },
];

export const KPI_SUMMARY = {
  oee: 78.4,
  availability: 89.1,
  performance: 91.2,
  quality: 96.6,
  utilization: 84.7,
  scrap: 3.4,
  yield: 96.6,
  downtime: 142,
  quantity: 12840,
  target: 13200,
};

export const AI_INSIGHTS = [
  {
    id: "i1",
    type: "warning",
    title: "OEE dropped 4.2pt yesterday",
    body: "CNC-03 had a 41-min performance drop between 14:00–16:00 due to worn tooling. OEE impact: −0.8pt. Scrap rose 18% during the same window.",
    action: "Schedule tooling replacement on CNC-03 today.",
  },
  {
    id: "i2",
    type: "success",
    title: "Line A hit 92% utilization",
    body: "Line A outperformed by 7pt vs. 7-day average. The new changeover SOP rolled out Monday is showing measurable impact.",
    action: "Roll out the same SOP to Line B and Line C.",
  },
  {
    id: "i3",
    type: "info",
    title: "Maintenance opportunity: PRESS-02",
    body: "Vibration signatures on PRESS-02 suggest bearing wear. Predicted failure window: 9–14 days. Cost of preventive fix: ~€420 vs. €3,800 if run-to-failure.",
    action: "Schedule preventive maintenance in next 5 days.",
  },
  {
    id: "i4",
    type: "warning",
    title: "Scrap rate above target on Line D",
    body: "Line D scrap at 4.8% vs. < 3% target. Root cause: material lot #22847 out of spec on dimensions. Affects 240 units.",
    action: "Quarantine lot #22847 and trigger supplier NCR.",
  },
];

export const DETECTED_FILES = [
  { name: "production_2025_07_06.csv", size: "2.4 MB", rows: 48230, status: "done", cols: 18, dups: 142, anomalies: 23 },
  { name: "production_2025_07_05.csv", size: "2.6 MB", rows: 48980, status: "done", cols: 18, dups: 168, anomalies: 19 },
  { name: "oee_log_line_a.xlsx", size: "1.1 MB", rows: 12480, status: "done", cols: 12, dups: 12, anomalies: 4 },
  { name: "oee_log_line_b.xlsx", size: "1.2 MB", rows: 12640, status: "done", cols: 12, dups: 9, anomalies: 6 },
  { name: "quality_reports_q2.pdf", size: "0.8 MB", rows: 0, status: "queued", cols: 0, dups: 0, anomalies: 0 },
  { name: "downtime_events.json", size: "0.4 MB", rows: 8240, status: "done", cols: 9, dups: 0, anomalies: 38 },
  { name: "maintenance_log.csv", size: "0.6 MB", rows: 1820, status: "done", cols: 7, dups: 4, anomalies: 2 },
];

export const PROJECTS = [
  { id: "p1", name: "Line A — Bologna plant", plant: "Bologna", line: "Line A", status: "active", trend: "up", datasets: 7, oee: 82.1, availability: 88.4, performance: 91.2, quality: 96.8, updated: "2 hours ago", color: "#0EA5E9", description: "CNC machining line for precision aluminium components" },
  { id: "p2", name: "Line B — Bologna plant", plant: "Bologna", line: "Line B", status: "active", trend: "down", datasets: 5, oee: 78.4, availability: 84.1, performance: 89.5, quality: 95.2, updated: "5 hours ago", color: "#06B6D4", description: "Assembly line for electro-mechanical subassemblies" },
  { id: "p3", name: "Line C — Bologna plant", plant: "Bologna", line: "Line C", status: "active", trend: "up", datasets: 4, oee: 76.2, availability: 81.0, performance: 88.7, quality: 94.1, updated: "Yesterday", color: "#6366F1", description: "Finishing and packaging line" },
  { id: "p4", name: "Press shop — Modena", plant: "Modena", line: "Press shop", status: "active", trend: "down", datasets: 6, oee: 74.8, availability: 79.3, performance: 86.4, quality: 92.9, updated: "2 days ago", color: "#8B5CF6", description: "Hydraulic press shop for stamped metal parts" },
  { id: "p5", name: "Welding cell — Modena", plant: "Modena", line: "Welding cell", status: "active", trend: "up", datasets: 3, oee: 79.5, availability: 85.2, performance: 90.1, quality: 95.8, updated: "3 days ago", color: "#8B5CF6", description: "Robotic MIG welding cell for steel frames" },
  { id: "p6", name: "Quality lab — Bologna", plant: "Bologna", line: "Quality lab", status: "active", trend: "up", datasets: 2, oee: 71.3, availability: 76.8, performance: 84.5, quality: 93.7, updated: "4 days ago", color: "#0EA5E9", description: "In-process quality control and metrology" },
];

export const REPORTS = [
  { id: "r1", name: "Executive summary — Week 27", type: "exec", date: "2025-07-07 09:12", size: "1.4 MB", format: "PDF" },
  { id: "r2", name: "OEE report — June 2025", type: "oee", date: "2025-07-01 16:45", size: "2.1 MB", format: "PDF" },
  { id: "r3", name: "Quality report — Line A", type: "quality", date: "2025-07-06 18:30", size: "0.8 MB", format: "PDF" },
  { id: "r4", name: "Weekly report — Week 26", type: "weekly", date: "2025-06-30 10:00", size: "1.7 MB", format: "PDF" },
  { id: "r5", name: "Dashboard snapshot — Line B", type: "exec", date: "2025-07-07 14:20", size: "0.6 MB", format: "PNG" },
  { id: "r6", name: "Maintenance report — Q2 2025", type: "maintenance", date: "2025-07-04 11:30", size: "1.2 MB", format: "PDF" },
];

export const INVOICES = [
  { number: "INV-2025-006", date: "2025-07-01", amount: "€490.00", status: "paid" },
  { number: "INV-2025-005", date: "2025-06-01", amount: "€490.00", status: "paid" },
  { number: "INV-2025-004", date: "2025-05-01", amount: "€490.00", status: "paid" },
  { number: "INV-2025-003", date: "2025-04-01", amount: "€490.00", status: "paid" },
  { number: "INV-2025-002", date: "2025-03-01", amount: "€240.00", status: "paid" },
  { number: "INV-2025-001", date: "2025-02-01", amount: "€240.00", status: "paid" },
];

export const DASHBOARD_HISTORY = [
  { id: "h1", name: "Executive dashboard v3", date: "2025-07-07 09:12", author: "Adeo Turatsinze", snapshots: 14 },
  { id: "h2", name: "Line A real-time", date: "2025-07-06 16:48", author: "Marco Bellini", snapshots: 8 },
  { id: "h3", name: "Weekly OEE summary", date: "2025-07-05 11:30", author: "Adeo Turatsinze", snapshots: 6 },
  { id: "h4", name: "Quality deep-dive — Line C", date: "2025-07-03 14:22", author: "Marco Bellini", snapshots: 4 },
];

export const API_KEYS = [
  { id: "k1", name: "Production sync", key: "ptp_live_2j8f3k9sQwErTyUiOpAsDfGh", created: "2025-06-12", lastUsed: "2 minutes ago" },
  { id: "k2", name: "BI export", key: "ptp_live_XyZ12345AbCdEfGhIjKlMnOpQrSt", created: "2025-05-04", lastUsed: "Yesterday" },
  { id: "k3", name: "Slack bot (legacy)", key: "ptp_live_legacy_9m8n7b6v5c4x3z2a1s", created: "2025-02-18", lastUsed: "23 days ago" },
];

// ===== Admin data =====
export const ADMIN_USERS = [
  { id: "u-admin-001", fullName: "Adeo Turatsinze", email: "adeo@patapo.ai", country: "Italy", role: "admin", status: "active", twoFactor: true, language: "en", registered: "2024-09-12", registeredTime: "08:30", lastLogin: "2025-07-07 14:22", pwdExpires: "2026-03-04" },
  { id: "u-user-002", fullName: "Marco Bellini", email: "marco@bellinimeccanica.it", country: "Italy", role: "user", status: "active", twoFactor: false, language: "it", registered: "2025-02-04", registeredTime: "14:12", lastLogin: "2025-07-07 11:48", pwdExpires: "2025-11-04" },
  { id: "u-user-003", fullName: "Sophie Laurent", email: "sophie@laurentindustrie.fr", country: "France", role: "user", status: "active", twoFactor: true, language: "fr", registered: "2025-03-15", registeredTime: "09:45", lastLogin: "2025-07-06 17:32", pwdExpires: "2025-12-15" },
  { id: "u-user-004", fullName: "David Chen", email: "david@chenprecision.com", country: "United States", role: "user", status: "active", twoFactor: false, language: "en", registered: "2025-01-22", registeredTime: "16:08", lastLogin: "2025-07-05 22:14", pwdExpires: "2025-09-22" },
  { id: "u-user-005", fullName: "Lukas Müller", email: "lukas@mullerbauteile.de", country: "Germany", role: "user", status: "active", twoFactor: true, language: "en", registered: "2025-04-08", registeredTime: "11:20", lastLogin: "2025-07-07 08:55", pwdExpires: "2026-01-08" },
  { id: "u-user-006", fullName: "Yuki Nakamura", email: "yuki@nakamuratech.jp", country: "Japan", role: "user", status: "suspended", twoFactor: true, language: "en", registered: "2024-11-30", registeredTime: "23:45", lastLogin: "2025-06-22 04:18", pwdExpires: "2025-08-30" },
  { id: "u-user-007", fullName: "Carlo Olivieri", email: "carlo@oliviericucine.it", country: "Italy", role: "user", status: "active", twoFactor: false, language: "it", registered: "2025-05-14", registeredTime: "10:30", lastLogin: "2025-07-04 13:42", pwdExpires: "2026-02-14" },
  { id: "u-user-008", fullName: "Anna Schmidt", email: "anna@schmidtwerkzeug.de", country: "Germany", role: "user", status: "active", twoFactor: true, language: "en", registered: "2025-06-02", registeredTime: "15:18", lastLogin: "2025-07-07 09:12", pwdExpires: "2026-03-02" },
  { id: "u-user-009", fullName: "Miguel Petrov", email: "miguel@petroveng.com", country: "Spain", role: "user", status: "active", twoFactor: false, language: "en", registered: "2025-04-19", registeredTime: "08:00", lastLogin: "2025-07-03 19:24", pwdExpires: "2026-01-19" },
  { id: "u-user-010", fullName: "Maria Rossi", email: "maria@rossiimballaggi.it", country: "Italy", role: "user", status: "active", twoFactor: false, language: "it", registered: "2025-05-26", registeredTime: "12:50", lastLogin: "2025-07-06 10:08", pwdExpires: "2026-02-26" },
  { id: "u-user-011", fullName: "John Andersen", email: "john@andersenfoods.dk", country: "United Kingdom", role: "user", status: "active", twoFactor: true, language: "en", registered: "2025-02-11", registeredTime: "07:30", lastLogin: "2025-07-07 06:45", pwdExpires: "2025-10-11" },
  { id: "u-user-012", fullName: "Pierre Laurent", email: "pierre@laurentindustrie.fr", country: "France", role: "user", status: "active", twoFactor: false, language: "fr", registered: "2025-03-22", registeredTime: "10:15", lastLogin: "2025-07-05 16:00", pwdExpires: "2025-12-22" },
];

export const AUDIT_LOGS = [
  { id: "a1", user: "Adeo Turatsinze", action: "user.delete", target: "u-user-006", ip: "82.106.12.4", time: "2025-07-07 14:24:18" },
  { id: "a2", user: "Marco Bellini", action: "dataset.scan", target: "Line A — Bologna plant", ip: "82.106.45.18", time: "2025-07-07 14:18:42" },
  { id: "a3", user: "Adeo Turatsinze", action: "report.export", target: "Executive summary — Week 27.pdf", ip: "82.106.12.4", time: "2025-07-07 14:12:09" },
  { id: "a4", user: "Sophie Laurent", action: "auth.login", target: "session-9f8e7d", ip: "92.154.22.6", time: "2025-07-07 13:54:30" },
  { id: "a5", user: "Marco Bellini", action: "dashboard.view", target: "Line A real-time", ip: "82.106.45.18", time: "2025-07-07 13:42:11" },
  { id: "a6", user: "Adeo Turatsinze", action: "user.update", target: "u-user-004 (role: user → admin)", ip: "82.106.12.4", time: "2025-07-07 12:30:55" },
  { id: "a7", user: "Lukas Müller", action: "dataset.upload", target: "production_2025_07_06.csv", ip: "84.18.92.110", time: "2025-07-07 11:15:42" },
  { id: "a8", user: "Adeo Turatsinze", action: "auth.logout", target: "session-7d6c5b", ip: "82.106.12.4", time: "2025-07-07 10:48:22" },
];

export const LOGIN_HISTORY = [
  { user: "Adeo Turatsinze", email: "adeo@patapo.ai", time: "2025-07-07 14:22:08", ip: "82.106.12.4", country: "Italy", success: true, twoFactor: true },
  { user: "Marco Bellini", email: "marco@bellinimeccanica.it", time: "2025-07-07 11:48:14", ip: "82.106.45.18", country: "Italy", success: true, twoFactor: false },
  { user: "Sophie Laurent", email: "sophie@laurentindustrie.fr", time: "2025-07-07 09:12:42", ip: "92.154.22.6", country: "France", success: true, twoFactor: true },
  { user: "Yuki Nakamura", email: "yuki@nakamuratech.jp", time: "2025-07-07 08:14:08", ip: "126.24.18.92", country: "Japan", success: false, twoFactor: false },
  { user: "David Chen", email: "david@chenprecision.com", time: "2025-07-07 06:50:30", ip: "68.42.118.6", country: "United States", success: true, twoFactor: false },
  { user: "Lukas Müller", email: "lukas@mullerbauteile.de", time: "2025-07-07 05:55:18", ip: "84.18.92.110", country: "Germany", success: true, twoFactor: true },
];

export const ACTIVE_SESSIONS = [
  { user: "Adeo Turatsinze", email: "adeo@patapo.ai", device: "MacBook Pro · Chrome", location: "Piasco (CN), IT", ip: "82.106.12.4", started: "14:22" },
  { user: "Marco Bellini", email: "marco@bellinimeccanica.it", device: "Windows · Edge", location: "Bologna, IT", ip: "82.106.45.18", started: "11:48" },
  { user: "Sophie Laurent", email: "sophie@laurentindustrie.fr", device: "iPhone · Safari", location: "Lyon, FR", ip: "92.154.22.6", started: "09:12" },
  { user: "David Chen", email: "david@chenprecision.com", device: "Linux · Firefox", location: "San Francisco, US", ip: "68.42.118.6", started: "06:50" },
  { user: "Lukas Müller", email: "lukas@mullerbauteile.de", device: "Windows · Chrome", location: "Munich, DE", ip: "84.18.92.110", started: "05:55" },
];

export const SUBSCRIPTIONS = [
  { user: "Marco Bellini", email: "marco@bellinimeccanica.it", plan: "Monthly", amount: "€490", status: "active", since: "2025-02-04", renewal: "2025-08-04" },
  { user: "Sophie Laurent", email: "sophie@laurentindustrie.fr", plan: "Monthly", amount: "€490", status: "active", since: "2025-03-15", renewal: "2025-08-15" },
  { user: "David Chen", email: "david@chenprecision.com", plan: "Hourly", amount: "€120/h", status: "active", since: "2025-01-22", renewal: "—" },
  { user: "Lukas Müller", email: "lukas@mullerbauteile.de", plan: "Monthly", amount: "€490", status: "active", since: "2025-04-08", renewal: "2025-08-08" },
  { user: "Yuki Nakamura", email: "yuki@nakamuratech.jp", plan: "Monthly", amount: "€490", status: "suspended", since: "2024-11-30", renewal: "—" },
  { user: "Carlo Olivieri", email: "carlo@oliviericucine.it", plan: "Hourly", amount: "€120/h", status: "active", since: "2025-05-14", renewal: "—" },
  { user: "Anna Schmidt", email: "anna@schmidtwerkzeug.de", plan: "Monthly", amount: "€490", status: "trial", since: "2025-06-02", renewal: "2025-07-16" },
];

export const SYSTEM_ANALYTICS = Array.from({ length: 30 }, (_, i) => ({
  day: `D${i + 1}`,
  logins: 80 + Math.round(Math.sin(i / 3) * 30 + Math.random() * 25),
  datasets: 12 + Math.round(Math.cos(i / 4) * 6 + Math.random() * 5),
  reports: 40 + Math.round(Math.sin(i / 5) * 15 + Math.random() * 10),
  aiQueries: 220 + Math.round(Math.sin(i / 3) * 80 + Math.random() * 60),
}));

export const PLATFORM_HEALTH = [
  { service: "API", status: "operational", latency: "82ms", uptime: 99.98 },
  { service: "Database", status: "operational", latency: "12ms", uptime: 99.99 },
  { service: "AI engine", status: "operational", latency: "1.2s", uptime: 99.94 },
  { service: "Storage", status: "operational", latency: "48ms", uptime: 99.97 },
  { service: "Webhooks", status: "degraded", latency: "320ms", uptime: 99.62 },
  { service: "Background jobs", status: "operational", latency: "—", uptime: 99.92 },
];
