import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const esc = (value: string) =>
  value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[character];
  });

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const transporter =
  process.env.EMAIL_USER && process.env.EMAIL_PASS
    ? nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      })
    : null;

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { success: false, error: "Invalid request." },
        { status: 400 },
      );
    }

    const { name, email, message, website } = body as Record<string, unknown>;

    // Honeypot: silently accept bot submissions.
    if (typeof website === "string" && website.trim()) {
      return NextResponse.json({ success: true });
    }

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof message !== "string"
    ) {
      return NextResponse.json(
        { success: false, error: "Please provide all required fields." },
        { status: 400 },
      );
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanMessage = message.trim();

    const valid =
      cleanName.length >= 1 &&
      cleanName.length <= 100 &&
      cleanEmail.length <= 200 &&
      emailRegex.test(cleanEmail) &&
      cleanMessage.length >= 10 &&
      cleanMessage.length <= 5000;

    if (!valid) {
      return NextResponse.json(
        { success: false, error: "Please check your form details." },
        { status: 400 },
      );
    }

    if (!process.env.EMAIL_RECEIVER || !transporter) {
      console.error("Contact form: missing email configuration.");

      return NextResponse.json(
        {
          success: false,
          error: "Message delivery is temporarily unavailable.",
        },
        { status: 503 },
      );
    }

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_RECEIVER,
      replyTo: cleanEmail,
      subject: `Portfolio contact: ${cleanName.replace(/[\r\n]+/g, " ").slice(0, 100)}`,
      text: [
        `Name: ${cleanName}`,
        `Email: ${cleanEmail}`,
        "",
        "Message:",
        cleanMessage,
      ].join("\n"),
      html: `
        <p><strong>Name:</strong> ${esc(cleanName)}</p>
        <p><strong>Email:</strong> ${esc(cleanEmail)}</p>
        <p><strong>Message:</strong></p>
        <p>${esc(cleanMessage).replace(/\n/g, "<br>")}</p>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form submission failed:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Unable to send your message. Please try again later.",
      },
      { status: 500 },
    );
  }
}
