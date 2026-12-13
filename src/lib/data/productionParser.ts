import { promises as fs } from "fs";
import path from "path";

/**
 * Production data parser for manufacturing .txt files.
 *
 * File format: tab-separated, first row is a header (repeated periodically),
 * each subsequent row is one produced piece with 44 columns including:
 *   - Erro-Fase (error phase code, "0" = good)
 *   - CODICE (product code)
 *   - DATA (DD/MM/YYYY)
 *   - ORA (HH.MM.SS)
 *   - OPERATORE
 *   - Matricola Pezzo (serial number)
 *   - LINEA PROD.
 *   - measurement columns (pressures, screw torques, electrical tests, etc.)
 */

export interface ProductionRecord {
  fileName: string;
  errorPhase: string;
  code: string;
  date: string; // DD/MM/YYYY
  time: string; // HH.MM.SS
  datetime: Date | null;
  operator: string;
  serial: string;
  line: string;
  isGood: boolean;
  // Key measurements (parsed, Italian decimal comma → dot)
  pressioneGoreTex: number | null;
  pressioneCarica: number | null;
  deltaEqualizzazione: number | null;
  pressioneIniz: number | null;
  pressioneFin: number | null;
  decadimento: number | null;
  diamVentSx: number | null;
  diamVentDx: number | null;
  hVite1: number | null;
  hVite2: number | null;
  hVite3: number | null;
  coppiaVite1: number | null;
  rpmVite1: number | null;
  angoloVite1: number | null;
  coppiaVite2: number | null;
  rpmVite2: number | null;
  angoloVite2: number | null;
  coppiaVite3: number | null;
  rpmVite3: number | null;
  angoloVite3: number | null;
  voltBassoConsumo: number | null;
  iBassoConsumo: number | null;
  tBassoConsumo: number | null;
  voltPCavo: number | null;
}

export interface DailyAggregation {
  date: string; // ISO YYYY-MM-DD
  dateLabel: string; // DD/MM/YYYY
  total: number;
  good: number;
  scrap: number;
  scrapRate: number;
  oee: number;
  availability: number;
  performance: number;
  quality: number;
}

export interface ErrorBreakdownItem {
  phase: string;
  count: number;
  percentage: number;
}

export interface ProductionSummary {
  totalRecords: number;
  totalGood: number;
  totalScrap: number;
  overallScrapRate: number;
  overallOEE: number;
  overallAvailability: number;
  overallPerformance: number;
  overallQuality: number;
  dateRange: { start: string; end: string } | null;
  products: string[];
  lines: string[];
  operators: Array<{ name: string; count: number; good: number; scrap: number }>;
  daily: DailyAggregation[];
  weekly: DailyAggregation[];
  monthly: DailyAggregation[];
  yearly: DailyAggregation[];
  errorBreakdown: ErrorBreakdownItem[];
  hourlyDistribution: Array<{ hour: string; total: number; good: number; scrap: number }>;
  files: Array<{ name: string; records: number; dateRange: string }>;
}

// Parse Italian number format: "14,6" → 14.6, handles quotes
function parseNum(val: string): number | null {
  if (!val) return null;
  const cleaned = val.trim().replace(/"/g, "").replace(",", ".");
  const n = parseFloat(cleaned);
  return isNaN(n) ? null : n;
}

// Parse DD/MM/YYYY HH.MM.SS → Date
function parseDateTime(dateStr: string, timeStr: string): Date | null {
  try {
    const dm = dateStr.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    const tm = timeStr.match(/^(\d{2})\.(\d{2})\.(\d{2})$/);
    if (!dm || !tm) return null;
    return new Date(
      parseInt(dm[3]),
      parseInt(dm[2]) - 1,
      parseInt(dm[1]),
      parseInt(tm[1]),
      parseInt(tm[2]),
      parseInt(tm[3])
    );
  } catch {
    return null;
  }
}

function dateToISO(dateStr: string): string {
  const dm = dateStr.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!dm) return dateStr;
  return `${dm[3]}-${dm[2]}-${dm[1]}`;
}

function getWeekKey(d: Date): string {
  const year = d.getFullYear();
  const oneJan = new Date(year, 0, 1);
  const numberOfDays = Math.floor((d.getTime() - oneJan.getTime()) / 86400000);
  const week = Math.ceil((d.getDay() + 1 + numberOfDays) / 7);
  return `${year}-W${String(week).padStart(2, "0")}`;
}

function getMonthKey(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

function getYearKey(d: Date): string {
  return `${d.getFullYear()}`;
}

/** Parse a single manufacturing .txt file content into records. */
export function parseFileContent(content: string, fileName: string): ProductionRecord[] {
  const lines = content.split(/\r?\n/);
  const records: ProductionRecord[] = [];

  for (const line of lines) {
    if (!line.trim()) continue;
    const fields = line.split("\t");
    if (fields[0]?.trim() === "Erro-Fase") continue; // header row
    if (fields.length < 11) continue;

    const dateStr = fields[2]?.trim() || "";
    const timeStr = fields[3]?.trim() || "";
    const datetime = parseDateTime(dateStr, timeStr);
    const errorPhase = fields[0]?.trim() || "0";

    records.push({
      fileName,
      errorPhase,
      code: fields[1]?.trim() || "",
      date: dateStr,
      time: timeStr,
      datetime,
      operator: fields[4]?.trim() || "",
      serial: fields[5]?.trim() || "",
      line: fields[6]?.trim() || "",
      isGood: errorPhase === "0",
      pressioneGoreTex: parseNum(fields[19] || ""),
      pressioneCarica: parseNum(fields[20] || ""),
      deltaEqualizzazione: parseNum(fields[21] || ""),
      pressioneIniz: parseNum(fields[22] || ""),
      pressioneFin: parseNum(fields[23] || ""),
      decadimento: parseNum(fields[24] || ""),
      diamVentSx: parseNum(fields[25] || ""),
      diamVentDx: parseNum(fields[26] || ""),
      hVite1: parseNum(fields[27] || ""),
      hVite2: parseNum(fields[28] || ""),
      hVite3: parseNum(fields[29] || ""),
      coppiaVite1: parseNum(fields[30] || ""),
      rpmVite1: parseNum(fields[31] || ""),
      angoloVite1: parseNum(fields[32] || ""),
      coppiaVite2: parseNum(fields[33] || ""),
      rpmVite2: parseNum(fields[34] || ""),
      angoloVite2: parseNum(fields[35] || ""),
      coppiaVite3: parseNum(fields[36] || ""),
      rpmVite3: parseNum(fields[37] || ""),
      angoloVite3: parseNum(fields[38] || ""),
      voltBassoConsumo: parseNum(fields[40] || ""),
      iBassoConsumo: parseNum(fields[41] || ""),
      tBassoConsumo: parseNum(fields[42] || ""),
      voltPCavo: parseNum(fields[43] || ""),
    });
  }

  return records;
}

/** Aggregate records into daily/weekly/monthly/yearly buckets with OEE. */
function aggregate(
  records: ProductionRecord[],
  keyFn: (d: Date) => string,
  labelFn: (d: Date) => string
): DailyAggregation[] {
  const buckets = new Map<string, { total: number; good: number; scrap: number; dts: Date[] }>();

  for (const r of records) {
    if (!r.datetime) continue;
    const key = keyFn(r.datetime);
    if (!buckets.has(key)) buckets.set(key, { total: 0, good: 0, scrap: 0, dts: [] });
    const b = buckets.get(key)!;
    b.total++;
    if (r.isGood) b.good++;
    else b.scrap++;
    b.dts.push(r.datetime);
  }

  const result: DailyAggregation[] = [];
  for (const [key, b] of buckets) {
    const quality = b.total > 0 ? (b.good / b.total) * 100 : 0;

    // Availability: estimate from production time span vs ideal.
    // For daily: hours with any production / total working hours (assumed 16h, 2 shifts)
    // For weekly/monthly: production days / total days * shift factor
    const dts = b.dts.sort((a, b2) => a.getTime() - b2.getTime());
    const hoursWithProduction = new Set(dts.map((d) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}-${d.getHours()}`)).size;
    const daysWithProduction = new Set(dts.map((d) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`)).size;

    // Heuristic: assume 2 shifts = 16h/day ideal. Availability = actual hours / ideal hours
    const isDaily = key.includes("-W") === false && key.length === 10; // YYYY-MM-DD
    let availability: number;
    if (isDaily) {
      const idealHours = 16;
      availability = Math.min(100, (hoursWithProduction / idealHours) * 100);
    } else {
      // weekly/monthly/yearly: days with production / total days in period * (16/24 shift factor)
      const sampleDt = dts[0];
      let totalDays = 1;
      if (key.includes("-W")) totalDays = 7;
      else if (key.length === 7) totalDays = new Date(sampleDt.getFullYear(), sampleDt.getMonth() + 1, 0).getDate();
      else if (key.length === 4) totalDays = 365;
      const idealDays = totalDays * (16 / 24); // 2 shifts
      availability = Math.min(100, (daysWithProduction / idealDays) * 100);
    }

    // Performance: estimate from actual cycle time vs ideal.
    // Ideal cycle ≈ 12 min/piece (5 pieces/hour based on data). Actual from min gap between consecutive pieces.
    let perf = 90; // default
    if (dts.length > 1) {
      const gaps: number[] = [];
      for (let i = 1; i < dts.length; i++) {
        const gap = (dts[i].getTime() - dts[i - 1].getTime()) / 60000; // minutes
        if (gap > 0 && gap < 120) gaps.push(gap); // ignore long gaps (shift changes)
      }
      if (gaps.length > 0) {
        const avgGap = gaps.reduce((a, b2) => a + b2, 0) / gaps.length;
        const idealCycle = 12; // 12 min ideal
        perf = Math.min(100, (idealCycle / avgGap) * 100);
      }
    }

    const oee = (availability * perf * quality) / 10000;

    result.push({
      date: key,
      dateLabel: labelFn(dts[0]),
      total: b.total,
      good: b.good,
      scrap: b.scrap,
      scrapRate: b.total > 0 ? (b.scrap / b.total) * 100 : 0,
      oee: Math.round(oee * 10) / 10,
      availability: Math.round(availability * 10) / 10,
      performance: Math.round(perf * 10) / 10,
      quality: Math.round(quality * 10) / 10,
    });
  }

  return result.sort((a, b) => a.date.localeCompare(b.date));
}

/** Compute full production summary from all records. */
export function computeSummary(records: ProductionRecord[], files: Array<{ name: string; records: number }>): ProductionSummary {
  const total = records.length;
  const totalGood = records.filter((r) => r.isGood).length;
  const totalScrap = total - totalGood;
  const overallScrapRate = total > 0 ? (totalScrap / total) * 100 : 0;
  const overallQuality = total > 0 ? (totalGood / total) * 100 : 0;

  // Overall OEE
  const validDts = records.filter((r) => r.datetime).map((r) => r.datetime!);
  const daysWithProduction = new Set(validDts.map((d) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`)).size;
  const span = validDts.length > 1 ? (Math.max(...validDts.map((d) => d.getTime())) - Math.min(...validDts.map((d) => d.getTime()))) / 86400000 : 1;
  const overallAvailability = Math.min(100, (daysWithProduction / Math.max(1, span)) * (16 / 24) * 100);

  // Performance from cycle times
  let overallPerf = 90;
  const sortedDts = [...validDts].sort((a, b) => a.getTime() - b.getTime());
  const gaps: number[] = [];
  for (let i = 1; i < sortedDts.length; i++) {
    const gap = (sortedDts[i].getTime() - sortedDts[i - 1].getTime()) / 60000;
    if (gap > 0 && gap < 120) gaps.push(gap);
  }
  if (gaps.length > 0) {
    const avgGap = gaps.reduce((a, b) => a + b, 0) / gaps.length;
    overallPerf = Math.min(100, (12 / avgGap) * 100);
  }
  const overallOEE = (overallAvailability * overallPerf * overallQuality) / 10000;

  // Date range
  let dateRange: { start: string; end: string } | null = null;
  if (validDts.length > 0) {
    const min = new Date(Math.min(...validDts.map((d) => d.getTime())));
    const max = new Date(Math.max(...validDts.map((d) => d.getTime())));
    dateRange = {
      start: min.toISOString().slice(0, 10),
      end: max.toISOString().slice(0, 10),
    };
  }

  // Products, lines
  const products = [...new Set(records.map((r) => r.code))].filter(Boolean);
  const lines = [...new Set(records.map((r) => r.line))].filter(Boolean);

  // Operators
  const opMap = new Map<string, { count: number; good: number; scrap: number }>();
  for (const r of records) {
    if (!r.operator) continue;
    if (!opMap.has(r.operator)) opMap.set(r.operator, { count: 0, good: 0, scrap: 0 });
    const o = opMap.get(r.operator)!;
    o.count++;
    if (r.isGood) o.good++;
    else o.scrap++;
  }
  const operators = [...opMap.entries()]
    .map(([name, v]) => ({ name, ...v }))
    .sort((a, b) => b.count - a.count);

  // Aggregations
  const daily = aggregate(
    records,
    (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`,
    (d) => `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`
  );
  const weekly = aggregate(
    records,
    (d) => getWeekKey(d),
    (d) => getWeekKey(d)
  );
  const monthly = aggregate(
    records,
    (d) => getMonthKey(d),
    (d) => `${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`
  );
  const yearly = aggregate(
    records,
    (d) => getYearKey(d),
    (d) => `${d.getFullYear()}`
  );

  // Error breakdown
  const errMap = new Map<string, number>();
  for (const r of records) {
    if (!r.isGood && r.errorPhase) {
      errMap.set(r.errorPhase, (errMap.get(r.errorPhase) || 0) + 1);
    }
  }
  const totalErrors = [...errMap.values()].reduce((a, b) => a + b, 0);
  const errorBreakdown: ErrorBreakdownItem[] = [...errMap.entries()]
    .map(([phase, count]) => ({
      phase,
      count,
      percentage: totalErrors > 0 ? Math.round((count / totalErrors) * 1000) / 10 : 0,
    }))
    .sort((a, b) => b.count - a.count);

  // Hourly distribution
  const hourlyMap = new Map<number, { total: number; good: number; scrap: number }>();
  for (let h = 0; h < 24; h++) hourlyMap.set(h, { total: 0, good: 0, scrap: 0 });
  for (const r of records) {
    if (!r.datetime) continue;
    const h = r.datetime.getHours();
    const e = hourlyMap.get(h)!;
    e.total++;
    if (r.isGood) e.good++;
    else e.scrap++;
  }
  const hourlyDistribution = [...hourlyMap.entries()].map(([h, v]) => ({
    hour: `${String(h).padStart(2, "0")}:00`,
    total: v.total,
    good: v.good,
    scrap: v.scrap,
  }));

  // Files with date ranges — filter records by source file
  const filesWithDates = files.map((f) => {
    const fileRecords = records.filter((r) => r.fileName === f.name);
    const fDts = fileRecords.filter((r) => r.datetime).map((r) => r.datetime!);
    let dr = "—";
    if (fDts.length > 0) {
      const min = new Date(Math.min(...fDts.map((d) => d.getTime())));
      const max = new Date(Math.max(...fDts.map((d) => d.getTime())));
      dr = `${min.toISOString().slice(0, 10)} → ${max.toISOString().slice(0, 10)}`;
    }
    return { name: f.name, records: f.records, dateRange: dr };
  });

  return {
    totalRecords: total,
    totalGood,
    totalScrap,
    overallScrapRate: Math.round(overallScrapRate * 10) / 10,
    overallOEE: Math.round(overallOEE * 10) / 10,
    overallAvailability: Math.round(overallAvailability * 10) / 10,
    overallPerformance: Math.round(overallPerf * 10) / 10,
    overallQuality: Math.round(overallQuality * 10) / 10,
    dateRange,
    products,
    lines,
    operators,
    daily,
    weekly,
    monthly,
    yearly,
    errorBreakdown,
    hourlyDistribution,
    files: filesWithDates,
  };
}

/** Scan the upload directory for manufacturing data files (.txt and .xls) and parse them all. */
export async function loadAllProductionData(uploadDir: string = process.env.UPLOAD_DIR || "/tmp/upload"): Promise<ProductionSummary> {
  let entries: string[] = [];
  try {
    entries = await fs.readdir(uploadDir);
  } catch {
    // directory doesn't exist
  }

  // Match .txt and .xls/.XLS files (industrial exports often use .xls extension for tab-separated text)
  const dataFiles = entries.filter((f) => /\.(txt|xls)$/i.test(f));
  const allRecords: ProductionRecord[] = [];
  const fileInfos: Array<{ name: string; records: number }> = [];

  for (const fname of dataFiles) {
    try {
      const content = await fs.readFile(path.join(uploadDir, fname), "utf-8");
      const records = parseFileContent(content, fname);
      allRecords.push(...records);
      fileInfos.push({ name: fname, records: records.length });
    } catch (e) {
      console.error(`[productionParser] Error reading ${fname}:`, e);
    }
  }

  if (allRecords.length === 0) {
    // Return empty summary if no files
    return computeSummary([], []);
  }

  return computeSummary(allRecords, fileInfos);
}
