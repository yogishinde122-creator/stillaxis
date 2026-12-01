import { NextResponse } from "next/server";
import { z } from "zod";
import { buildSystemPrompt, fallbackAnswer } from "@/lib/demoChat";
import { getClientIp, rateLimit } from "@/lib/rateLimit";

const bodySchema = z.object({
  language: z.enum(["en", "hi", "mr"]),
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().min(1).max(500),
      })
    )
    .min(1)
    .max(12),
});

type GeminiResponse = {
  candidates?: { content?: { parts?: { text?: string }[] } }[];
};

type GeminiResult = { text: string | null; status: number };

async function callGemini(
  apiKey: string,
  model: string,
  system: string,
  messages: { role: "user" | "assistant"; content: string }[],
  lowThinking: boolean
): Promise<GeminiResult> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 7000);

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: system }] },
          contents: messages.map((m) => ({
            role: m.role === "assistant" ? "model" : "user",
            parts: [{ text: m.content }],
          })),
          generationConfig: {
            temperature: 0.3,
            // Thinking tokens count toward this limit, so keep it generous.
            maxOutputTokens: 2048,
            // A short FAQ-style chat does not need deep reasoning: keep it fast and cheap.
            ...(lowThinking ? { thinkingConfig: { thinkingLevel: "low" } } : {}),
          },
        }),
        signal: controller.signal,
      }
    );

    if (!res.ok) {
      console.error("Gemini API error:", model, res.status, (await res.text()).slice(0, 300));
      return { text: null, status: res.status };
    }

    const data = (await res.json()) as GeminiResponse;
    const text = data.candidates?.[0]?.content?.parts?.map((p) => p.text ?? "").join("").trim();
    return { text: text || null, status: res.status };
  } catch (error) {
    console.error("Gemini request failed:", error);
    return { text: null, status: 0 };
  } finally {
    clearTimeout(timer);
  }
}

async function askGemini(
  apiKey: string,
  system: string,
  messages: { role: "user" | "assistant"; content: string }[]
): Promise<string | null> {
  // Try the configured model first, then other stable models if it is busy (503) or unavailable.
  // Lighter "flash-lite" models are last: they are usually less crowded.
  const models = Array.from(
    new Set(
      [
        process.env.GEMINI_MODEL,
        "gemini-3.8-flash",
        "gemini-3.6-flash",
        "gemini-3.5-flash-lite",
        "gemini-3.1-flash-lite",
      ].filter(Boolean)
    )
  ) as string[];

  const startedAt = Date.now();
  for (const model of models) {
    // Stop trying after ~18s in total so the visitor is not kept waiting.
    if (Date.now() - startedAt > 18000) break;

    let result = await callGemini(apiKey, model, system, messages, true);
    // If the model rejects the thinking setting (HTTP 400), retry once without it.
    if (!result.text && result.status === 400) {
      result = await callGemini(apiKey, model, system, messages, false);
    }
    if (result.text) return result.text;
  }
  return null;
}

export async function POST(request: Request) {
  // Max 20 messages per IP every 10 minutes
  if (!rateLimit(`demo-chat:${getClientIp(request)}`, 20, 10 * 60 * 1000)) {
    return NextResponse.json(
      { error: "Too many messages. Please try again in a few minutes." },
      { status: 429 }
    );
  }

  let parsed;
  try {
    parsed = bodySchema.safeParse(await request.json());
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const { language, messages } = parsed.data;
  const apiKey = process.env.GEMINI_API_KEY;

  if (apiKey) {
    const reply = await askGemini(apiKey, buildSystemPrompt(language), messages);
    if (reply) {
      return NextResponse.json({ reply, mode: "ai" });
    }
  }

  // No key configured (or the AI call failed): use the rule-based answers and say so.
  const lastUser = [...messages].reverse().find((m) => m.role === "user");
  return NextResponse.json({
    reply: fallbackAnswer(lastUser?.content ?? "", language),
    mode: "demo",
  });
}
