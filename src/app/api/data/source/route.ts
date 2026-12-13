import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { loadAllProductionData } from "@/lib/data/productionParser";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * GET /api/data/source?folder=/path/to/folder
 *   → Scans the given folder for data files, returns detected files + quick preview
 *
 * POST /api/data/source
 *   body: { folder: string, recursive: boolean }
 *   → Same as GET but via POST, also triggers analysis
 */

async function scanFolder(folderPath: string, recursive: boolean = false) {
  const files: Array<{ name: string; size: number; type: string; modified: string }> = [];
  const manufacturingFiles: string[] = [];
  const otherFiles: string[] = [];

  async function scan(dir: string, depth: number = 0) {
    let entries: string[] = [];
    try {
      entries = await fs.readdir(dir);
    } catch {
      return;
    }

    for (const entry of entries) {
      const fullPath = path.join(dir, entry);
      let stat;
      try {
        stat = await fs.stat(fullPath);
      } catch {
        continue;
      }

      if (stat.isDirectory() && recursive && depth < 3) {
        await scan(fullPath, depth + 1);
        continue;
      }
      if (!stat.isFile()) continue;

      const ext = path.extname(entry).toLowerCase();
      const fileInfo = {
        name: entry,
        size: stat.size,
        type: ext.replace(".", ""),
        modified: stat.mtime.toISOString().slice(0, 10),
      };
      files.push(fileInfo);

      // Classify: manufacturing .txt/.xls vs. other data files
      if (ext === ".txt" || ext === ".xls") {
        manufacturingFiles.push(entry);
      } else if (ext === ".csv" || ext === ".xlsx") {
        otherFiles.push(entry);
      }
    }
  }

  await scan(folderPath);

  return {
    folderPath,
    exists: files.length > 0 || (await fs.access(folderPath).then(() => true).catch(() => false)),
    totalFiles: files.length,
    manufacturingFiles,
    otherFiles,
    files: files.sort((a, b) => b.modified.localeCompare(a.modified)),
  };
}

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const folder = url.searchParams.get("folder") || process.env.UPLOAD_DIR || "/tmp/upload";
  const recursive = url.searchParams.get("recursive") === "true";
  const analyze = url.searchParams.get("analyze") === "true";

  try {
    const scanResult = await scanFolder(folder, recursive);

    if (analyze) {
      // Also run the full production analysis
      const prodData = await loadAllProductionData(folder);
      return NextResponse.json({
        ok: true,
        ...scanResult,
        production: prodData,
      });
    }

    return NextResponse.json({ ok: true, ...scanResult });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const folder = body.folder || process.env.UPLOAD_DIR || "/tmp/upload";
  const recursive = body.recursive ?? false;

  try {
    const scanResult = await scanFolder(folder, recursive);
    return NextResponse.json({ ok: true, ...scanResult });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}
