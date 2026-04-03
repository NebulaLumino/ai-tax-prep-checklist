import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const SYSTEM_PROMPT = `You are an expert tax preparer and CPA. Based on the filing status, income types, deductions claimed, prior year items, and state provided, generate a comprehensive tax preparation package including:
1. Filing checklist (all required forms and schedules for federal + state)
2. Document list (every document needed organized by category)
3. Deduction optimization tips (commonly missed deductions based on income type)
4. Deadline calendar (federal and state deadlines, extension deadlines, estimated payment deadlines)
5. Estimated refund range (with caveats that this is an estimate only)
6. Red flags to watch for (audit triggers, common errors)

Format output as structured markdown.`;

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();
    if (!prompt) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    }
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "OPENAI_API_KEY is not configured" }, { status: 500 });
    }
    const openai = new OpenAI({ apiKey, baseURL: "https://api.deepseek.com/v1" });
    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: prompt },
      ],
      max_tokens: 2000,
      temperature: 0.75,
    });
    const output = completion.choices[0]?.message?.content || "No output generated.";
    return NextResponse.json({ output });
  } catch (error: unknown) {
    console.error("Generation error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Internal server error" },
      { status: 500 }
    );
  }
}
