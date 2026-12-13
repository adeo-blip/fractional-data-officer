import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

export const runtime = "nodejs";
export const maxDuration = 120;

const UPLOAD_DIR = process.env.UPLOAD_DIR || "/tmp/upload";

/**
 * POST /api/data/upload
 * Accepts multipart/form-data file uploads and saves them to the upload directory.
 * Supports multiple files at once.
 *
 * Accepted file types: .txt, .xls, .xlsx, .csv, .json
 * Max file size: 50 MB per file
 */
export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const files = formData.getAll("files");
    const folder = formData.get("folder") as string || UPLOAD_DIR;

    if (!files || files.length === 0) {
      return NextResponse.json({ ok: false, error: "No files provided" }, { status: 400 });
    }

    // Ensure upload directory exists
    await fs.mkdir(folder, { recursive: true });

    const results: Array<{
      name: string;
      size: number;
      saved: boolean;
      error?: string;
    }> = [];

    for (const file of files) {
      if (!(file instanceof File)) continue;

      // Validate file extension
      const ext = path.extname(file.name).toLowerCase();
      const allowed = [".txt", ".xls", ".xlsx", ".csv", ".json"];
      if (!allowed.includes(ext)) {
        results.push({
          name: file.name,
          size: file.size,
          saved: false,
          error: `File type ${ext} not supported. Allowed: ${allowed.join(", ")}`,
        });
        continue;
      }

      // Validate file size (50 MB max)
      if (file.size > 50 * 1024 * 1024) {
        results.push({
          name: file.name,
          size: file.size,
          saved: false,
          error: "File too large (max 50 MB)",
        });
        continue;
      }

      try {
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);
        const destPath = path.join(folder, file.name);
        await fs.writeFile(destPath, buffer);
        results.push({
          name: file.name,
          size: file.size,
          saved: true,
        });
      } catch (e: any) {
        results.push({
          name: file.name,
          size: file.size,
          saved: false,
          error: e.message,
        });
      }
    }

    const savedCount = results.filter((r) => r.saved).length;
    return NextResponse.json({
      ok: true,
      uploaded: savedCount,
      total: results.length,
      results,
      folder,
    });
  } catch (err: any) {
    console.error("[api/data/upload] error:", err);
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}
