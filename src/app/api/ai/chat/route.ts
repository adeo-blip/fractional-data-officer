import { NextRequest, NextResponse } from "next/server";
import ZAI from "z-ai-web-dev-sdk";
import { loadAllProductionData } from "@/lib/data/productionParser";

export const runtime = "nodejs";
export const maxDuration = 60;

interface ChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const messages: ChatMessage[] = body.messages ?? [];
    const locale: string = body.locale ?? "en";

    if (!messages || messages.length === 0) {
      return NextResponse.json({ error: "No messages provided" }, { status: 400 });
    }

    const localeName =
      locale === "it" ? "Italian" : locale === "fr" ? "French" : "English";

    // Fetch real production data for context
    const prodData = await loadAllProductionData();

    // Build real data context
    let dataContext = "";
    if (prodData.totalRecords > 0) {
      const topErrors = prodData.errorBreakdown.slice(0, 5).map((e) => `Phase ${e.phase}: ${e.count} (${e.percentage}%)`).join(", ");
      const dailySummary = prodData.daily.slice(-5).map((d) => `${d.dateLabel}: ${d.total} total, ${d.good} good, ${d.scrap} scrap, OEE ${d.oee}%`).join("; ");
      const topOperators = prodData.operators.slice(0, 5).map((o) => `${o.name}: ${o.count} pcs, ${((o.good / o.count) * 100).toFixed(0)}% good`).join(", ");
      dataContext = `
PRODUCTION DATA (real, parsed from uploaded manufacturing files):
- Total records: ${prodData.totalRecords.toLocaleString()}
- Good parts: ${prodData.totalGood.toLocaleString()} (${prodData.overallQuality}%)
- Scrap parts: ${prodData.totalScrap.toLocaleString()} (${prodData.overallScrapRate}%)
- OEE: ${prodData.overallOEE}% (Availability ${prodData.overallAvailability}%, Performance ${prodData.overallPerformance}%, Quality ${prodData.overallQuality}%)
- Date range: ${prodData.dateRange?.start || "—"} → ${prodData.dateRange?.end || "—"}
- Products: ${prodData.products.join(", ") || "—"}
- Production lines: ${prodData.lines.join(", ") || "—"}
- Files parsed: ${prodData.files.length} (${prodData.files.map((f) => f.name).join(", ")})
- Error breakdown: ${topErrors || "none"}
- Recent daily production: ${dailySummary}
- Top operators: ${topOperators}
`;
    } else {
      dataContext = "\nPRODUCTION DATA: No manufacturing data files have been uploaded yet. The user should upload .txt or .xls files via the Datasets page dropzone.";
    }

    const systemPrompt = `You are Patapo AI Assistant, an AI manufacturing intelligence assistant for the Patapo AI platform — a Fractional Data Officer SaaS for small and medium manufacturers.

Your role:
- Answer questions about production data: OEE (Availability × Performance × Quality), scrap rate, good/scrap parts, error phase breakdown, operator performance, production trends.
- Generate executive summaries and recommend improvement actions based on real data.
- When asked to "export PDF" or "export PNG", tell the user you've prepared the report and it's available in the Reports section.

${dataContext}

Style:
- Be concise, specific and data-driven. Use bullet points and short paragraphs.
- Always cite the actual metrics from the data above when making a claim.
- End each substantive answer with one actionable recommendation based on the real data.
- Respond in ${localeName}.

If the user asks something unrelated to manufacturing, production data, or Patapo AI, gently redirect them.`;

    const fullMessages: ChatMessage[] = [
      { role: "system", content: systemPrompt },
      ...messages.slice(-12),
    ];

    let zai;
    if (process.env.ZAI_BASE_URL && process.env.ZAI_API_KEY) {
      zai = new ZAI({ baseUrl: process.env.ZAI_BASE_URL, apiKey: process.env.ZAI_API_KEY });
    } else {
      zai = await ZAI.create();
    }
    const completion = await zai.chat.completions.create({
      messages: fullMessages,
      temperature: 0.4,
      max_tokens: 700,
      stream: false,
    });

    const reply =
      completion.choices?.[0]?.message?.content ??
      "I'm sorry, I couldn't generate a response. Please try again.";

    return NextResponse.json({ reply, ok: true });
  } catch (err) {
    console.error("[AI assistant] error:", err);
    return NextResponse.json(
      {
        error: "AI assistant unavailable",
        ok: false,
        reply:
          "I'm having trouble connecting to the AI engine right now. Please try again in a moment.",
      },
      { status: 200 }
    );
  }
}
