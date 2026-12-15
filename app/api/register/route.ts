
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const { name, email, programme } = await req.json();

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof programme !== "string" ||
      !name.trim() ||
      !email.trim() ||
      !programme.trim()
    ) {
      return NextResponse.json(
        { error: "Please provide your name, email and programme." },
        { status: 400 }
      );
    }

    const gmailUser = process.env.GMAIL_USER;
    const gmailPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "");
    const admissionsEmail =
      process.env.ADMISSIONS_EMAIL || "mercdataconsulting@gmail.com";

    if (!gmailUser || !gmailPassword) {
      return NextResponse.json(
        { error: "The admissions email service has not been configured yet." },
        { status: 503 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: gmailUser,
        pass: gmailPassword
      }
    });

    const safeName = escapeHtml(name.trim());
    const safeProgramme = escapeHtml(programme.trim());

    // Notify MDC admissions so the team can send bank-transfer instructions.
    await transporter.sendMail({
      from: `"MDC Learning Academy" <${gmailUser}>`,
      to: admissionsEmail,
      replyTo: email.trim(),
      subject: `New admission enquiry: ${name.trim()}`,
      html: `
        <div style="font-family:Arial,sans-serif;line-height:1.6">
          <h2>New MDC Learning Academy admission enquiry</h2>
          <p><strong>Applicant:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${escapeHtml(email.trim())}</p>
          <p><strong>Programme:</strong> ${safeProgramme}</p>
          <p>Please reply to the applicant with the institute's bank-transfer details and instructions for submitting proof of payment.</p>
        </div>
      `
    });

    // Acknowledge the applicant.
    try {
      await transporter.sendMail({
        from: `"MDC Learning Academy" <${gmailUser}>`,
        to: email.trim(),
        subject: "MDC Learning Academy - Admission enquiry received",
        html: `
          <div style="font-family:Arial,sans-serif;line-height:1.6;color:#18383d">
            <h2>MDC Learning Academy</h2>
            <p>Dear ${safeName},</p>
            <p>Thank you for expressing interest in the <strong>${safeProgramme}</strong> programme.</p>
            <p>We have received your details. Our admissions team will contact you by email with the application fee payment instructions.</p>
            <p>The application fee is <strong>₦10,000 (non-refundable)</strong>.</p>
            <p>Regards,<br/>Admissions Team<br/>MDC Learning Academy</p>
          </div>
        `
      });
    } catch {
      return NextResponse.json({
        success: true,
        applicantEmailNotice:
          "Your enquiry was received. The admissions team will contact you."
      });
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}

function escapeHtml(value: string) {
  return value.replace(
    /[&<>"']/g,
    (char) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      })[char] as string
  );
}
