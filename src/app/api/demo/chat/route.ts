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

async function askGemini(
  apiKey: string,
  system: string,
  messages: { role: "user" | "assistant"; content: string }[]
): Promise<string | null> {
  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);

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
          generationConfig: { temperature: 0.3, maxOutputTokens: 400 },
        }),
        signal: controller.signal,
      }
    );

    if (!res.ok) {
      console.error("Gemini API error:", res.status, (await res.text()).slice(0, 300));
      return null;
    }

    const data = (await res.json()) as GeminiResponse;
    const text = data.candidates?.[0]?.content?.parts?.map((p) => p.text ?? "").join("").trim();
    return text || null;
  } catch (error) {
    console.error("Gemini request failed:", error);
    return null;
  } finally {
    clearTimeout(timer);
  }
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
