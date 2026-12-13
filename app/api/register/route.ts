import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { name, email, programme } = await req.json();
    if (!name?.trim() || !email?.trim() || !programme) {
      return NextResponse.json({ error: "Please provide your name, email and programme." }, { status: 400 });
    }

    const resendKey = process.env.RESEND_API_KEY;
    const from = process.env.EMAIL_FROM;
    const admissionsEmail = process.env.ADMISSIONS_EMAIL || "mercdataconsulting@gmail.com";

    if (!resendKey || !from) {
      return NextResponse.json({ error: "The admissions email service has not been configured yet." }, { status: 503 });
    }

    const safeName = escapeHtml(name.trim());
    const safeEmail = escapeHtml(email.trim());
    const safeProgramme = escapeHtml(programme);

    // Notify the institute so its admissions team can email bank-transfer instructions manually.
    const adminEmail = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [admissionsEmail],
        reply_to: email.trim(),
        subject: `New admission enquiry: ${name.trim()}`,
        html: `<div style="font-family:Arial,sans-serif;line-height:1.6"><h2>New MDC Learning Academy admission enquiry</h2><p><strong>Applicant:</strong> ${safeName}</p><p><strong>Email:</strong> ${safeEmail}</p><p><strong>Programme:</strong> ${safeProgramme}</p><p>Please reply to the applicant with the institute's bank-transfer details and instructions for submitting proof of payment.</p></div>`
      })
    });
    if (!adminEmail.ok) {
      return NextResponse.json({ error: "We could not submit your enquiry. Please try again." }, { status: 502 });
    }

    // Acknowledge the applicant; no bank details or payment link are exposed on the website.
    const applicantEmail = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [email.trim()],
        subject: "MDC Learning Academy - Admission enquiry received",
        html: `<div style="font-family:Arial,sans-serif;line-height:1.6;color:#18383d"><h2>MDC Learning Academy</h2><p>Dear ${safeName},</p><p>Thank you for expressing interest in the <strong>${safeProgramme}</strong> programme.</p><p>We have received your details. Our admissions team will contact you by email with the application fee payment instructions.</p><p>The application fee is <strong>₦10,000 (non-refundable)</strong>.</p><p>Regards,<br/>Admissions Team<br/>MDC Learning Academy</p></div>`
      })
    });
    if (!applicantEmail.ok) {
      // The institute has already received the enquiry, so do not lose the signup.
      return NextResponse.json({ success: true, applicantEmailNotice: "Your enquiry was received. The admissions team will contact you." });
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char] as string));
}
