import { NextResponse } from "next/server";
import { z } from "zod";
import { demoCourseIds } from "@/config/demoBusiness";
import { getClientIp, rateLimit } from "@/lib/rateLimit";

const schema = z.object({
  name: z.string().trim().min(2).max(100),
  phone: z
    .string()
    .transform((v) => v.replace(/[\s-]/g, ""))
    .pipe(z.string().regex(/^[6-9]\d{9}$/)),
  course: z.enum(demoCourseIds),
  language: z.enum(["en", "hi", "mr"]),
  callback: z.string().trim().max(60).optional(),
});

/**
 * DEMO ONLY: validates the inquiry the same way a live system would, but does NOT store it
 * or send it anywhere. The UI states this clearly. A real client setup would save to the
 * database / Google Sheet and trigger the confirmation workflow here.
 */
export async function POST(request: Request) {
  if (!rateLimit(`demo-inquiry:${getClientIp(request)}`, 10, 10 * 60 * 1000)) {
    return NextResponse.json({ error: "Too many requests." }, { status: 429 });
  }

  let parsed;
  try {
    parsed = schema.safeParse(await request.json());
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid details", details: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  return NextResponse.json({ success: true, demo: true, stored: false });
}
