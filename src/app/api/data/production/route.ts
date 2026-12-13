import { NextRequest, NextResponse } from "next/server";
import { loadAllProductionData } from "@/lib/data/productionParser";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const revalidate = 300;

export async function GET(req: NextRequest) {
  try {
    // Read folder path from query param, falling back to default
    const url = new URL(req.url);
    const folder = url.searchParams.get("folder") || process.env.UPLOAD_DIR || "/tmp/upload";

    const summary = await loadAllProductionData(folder);
    return NextResponse.json({ ok: true, ...summary });
  } catch (err: any) {
    console.error("[api/data/production] error:", err);
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}
