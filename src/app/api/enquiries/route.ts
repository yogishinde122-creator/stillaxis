import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";
import { enquirySchema } from "@/lib/validations/enquiry";

export async function POST(request: Request) {
  try {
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

    // 3. Save to Supabase (if configured)
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey =
      process.env.SUPABASE_SERVICE_ROLE_KEY ||
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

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
    }

    // 4. Send Email Notification via Resend (if configured)
    const resendApiKey = process.env.RESEND_API_KEY;
    const adminEmail = process.env.ADMIN_NOTIFICATION_EMAIL;

    if (resendApiKey && adminEmail) {
      const resend = new Resend(resendApiKey);
      await resend.emails.send({
        from: "Agency Enquiries <onboarding@resend.dev>",
        to: adminEmail,
        subject: `New Project Enquiry: ${data.department} - ${data.fullName}`,
        html: `
          <h2>New Project Enquiry</h2>
          <p><strong>Name:</strong> ${data.fullName}</p>
          <p><strong>Email:</strong> ${data.email}</p>
          <p><strong>Phone:</strong> ${data.phone || "N/A"}</p>
          <p><strong>Company:</strong> ${data.companyName || "N/A"}</p>
          <p><strong>Department:</strong> ${data.department}</p>
          <p><strong>Budget:</strong> ${data.budget || "Not specified"}</p>
          <p><strong>Message:</strong><br/>${data.message}</p>
        `,
      });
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