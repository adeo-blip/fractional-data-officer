"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

/**
 * Data source configuration store.
 * Lets the user specify where their manufacturing data files are located on the server,
 * instead of hardcoding /tmp/upload/.
 */

export interface DataSourceConfig {
  /** Folder path where manufacturing .txt/.xls files are located on the server */
  folderPath: string;
  /** Whether to also scan subdirectories */
  recursive: boolean;
  /** File patterns to include (comma-separated, e.g. "*.txt,*.xls") */
  filePatterns: string;
}

interface DataSourceState extends DataSourceConfig {
  setFolderPath: (path: string) => void;
  setRecursive: (v: boolean) => void;
  setFilePatterns: (v: string) => void;
  reset: () => void;
}

const DEFAULTS: DataSourceConfig = {
  folderPath: process.env.UPLOAD_DIR || "/tmp/upload",
  recursive: false,
  filePatterns: "*.txt,*.xls",
};

export const useDataSourceStore = create<DataSourceState>()(
  persist(
    (set) => ({
      ...DEFAULTS,
      setFolderPath: (folderPath) => set({ folderPath }),
      setRecursive: (recursive) => set({ recursive }),
      setFilePatterns: (filePatterns) => set({ filePatterns }),
      reset: () => set(DEFAULTS),
    }),
    {
      name: "patapo-datasource",
      storage: createJSONStorage(() => localStorage),
    }
  )
);

/** Get the configured folder path, falling back to the default. */
export function getFolderPath(): string {
  if (typeof window === "undefined") return DEFAULTS.folderPath;
  try {
    const stored = localStorage.getItem("patapo-datasource");
    if (stored) {
      const parsed = JSON.parse(stored);
      return parsed?.state?.folderPath || DEFAULTS.folderPath;
    }
  } catch {}
  return DEFAULTS.folderPath;
}
