import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";
import { enquirySchema } from "@/lib/validations/enquiry";
import { escapeHtml } from "@/lib/escapeHtml";
import { getClientIp, rateLimit } from "@/lib/rateLimit";

export async function POST(request: Request) {
  try {
    // Max 5 enquiries per IP every 10 minutes (basic spam protection)
    if (!rateLimit(`enquiry:${getClientIp(request)}`, 5, 10 * 60 * 1000)) {
      return NextResponse.json(
        { error: "Too many requests. Please try again in a few minutes." },
        { status: 429 }
      );
    }

    const body = await request.json();

    // 1. Validate input with Zod
    const parsed = enquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid form data", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // 2. Spam bot honeypot check
    if (data.website && data.website.length > 0) {
      return NextResponse.json({ success: true }, { status: 200 });
    }

    // 3. Save to Supabase (if configured).
    // Only the server-side service role key is used. We never fall back to the public anon key.
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (supabaseUrl && supabaseKey) {
      const supabase = createClient(supabaseUrl, supabaseKey);
      const { error: dbError } = await supabase.from("enquiries").insert([
        {
          name: data.fullName,
          email: data.email,
          phone: data.phone || null,
          company: data.companyName || null,
          service: data.department,
          budget: data.budget || null,
          message: data.message,
          status: "new",
        },
      ]);
      if (dbError) {
        console.error("Supabase insert error:", dbError);
        return NextResponse.json(
          { error: "Failed to save enquiry. Please try again." },
          { status: 500 }
        );
      }
    } else {
      console.warn(
        "Enquiry not saved: NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY is missing."
      );
    }

    // 4. Send Email Notification via Resend (if configured)
    const resendApiKey = process.env.RESEND_API_KEY;
    const adminEmail = process.env.ADMIN_NOTIFICATION_EMAIL;

    if (resendApiKey && adminEmail) {
      try {
        const resend = new Resend(resendApiKey);
        // Use RESEND_FROM_EMAIL once your own domain is verified in Resend.
        const from =
          process.env.RESEND_FROM_EMAIL ||
          "Agency Enquiries <onboarding@resend.dev>";

        const { error: sendError } = await resend.emails.send({
          from,
          to: adminEmail,
          replyTo: data.email,
          subject: `New Project Enquiry: ${data.department} - ${data.fullName}`.replace(
            /[\r\n]+/g,
            " "
          ),
          html: `
            <h2>New Project Enquiry</h2>
            <p><strong>Name:</strong> ${escapeHtml(data.fullName)}</p>
            <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
            <p><strong>Phone:</strong> ${escapeHtml(data.phone || "N/A")}</p>
            <p><strong>Company:</strong> ${escapeHtml(data.companyName || "N/A")}</p>
            <p><strong>Department:</strong> ${escapeHtml(data.department)}</p>
            <p><strong>Budget:</strong> ${escapeHtml(data.budget || "Not specified")}</p>
            <p><strong>Message:</strong><br/>${escapeHtml(data.message).replace(/\n/g, "<br/>")}</p>
          `,
        });
        // The Resend SDK returns errors instead of throwing, so check explicitly.
        if (sendError) {
          console.error("Resend email error:", sendError);
        }
      } catch (emailError) {
        // The enquiry is already saved, so a failed notification should not fail the request.
        console.error("Resend email error:", emailError);
      }
    } else {
      console.warn(
        "Email notification skipped: RESEND_API_KEY or ADMIN_NOTIFICATION_EMAIL is missing."
      );
    }

    return NextResponse.json(
      { success: true, message: "Enquiry submitted successfully." },
      { status: 201 }
    );
  } catch (error) {
    console.error("Enquiry API Error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again later." },
      { status: 500 }
    );
  }
}
