"use client";

import { useState, useEffect, useCallback } from "react";

export interface ProductionData {
  ok: boolean;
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
  daily: Array<{ date: string; dateLabel: string; total: number; good: number; scrap: number; scrapRate: number; oee: number; availability: number; performance: number; quality: number }>;
  weekly: Array<{ date: string; dateLabel: string; total: number; good: number; scrap: number; scrapRate: number; oee: number; availability: number; performance: number; quality: number }>;
  monthly: Array<{ date: string; dateLabel: string; total: number; good: number; scrap: number; scrapRate: number; oee: number; availability: number; performance: number; quality: number }>;
  yearly: Array<{ date: string; dateLabel: string; total: number; good: number; scrap: number; scrapRate: number; oee: number; availability: number; performance: number; quality: number }>;
  errorBreakdown: Array<{ phase: string; count: number; percentage: number }>;
  hourlyDistribution: Array<{ hour: string; total: number; good: number; scrap: number }>;
  files: Array<{ name: string; records: number; dateRange: string }>;
  error?: string;
}

export function useProductionData(folderPath?: string) {
  const [data, setData] = useState<ProductionData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [loadedAt, setLoadedAt] = useState<Date | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const qs = folderPath ? `?folder=${encodeURIComponent(folderPath)}` : "";
      const res = await globalThis.fetch(`/api/data/production${qs}`);
      const json = await res.json();
      if (json.ok) {
        setData(json);
        setLoadedAt(new Date());
      } else {
        setError(json.error || "Failed to load production data");
      }
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [folderPath]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  return { data, loading, error, refresh: loadData, loadedAt };
}
