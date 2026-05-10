import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { siteInfo } from "@/lib/siteInfo";

export async function POST(req: NextRequest) {
  const resend = new Resend(process.env.RESEND_API_KEY);
  const body = await req.json();
  const { name, email, phone, date, gownStyle, notes } = body as {
    name: string;
    email: string;
    phone: string;
    date?: string;
    gownStyle?: string;
    notes?: string;
  };

  if (!name || !email || !phone) {
    return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
  }

  try {
    await resend.emails.send({
      from: "Karnation Bridal <noreply@karnationlingerie.com>",
      to: [siteInfo.email],
      replyTo: email,
      subject: `Bridal appointment request from ${name}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        date ? `Preferred date: ${date}` : "",
        gownStyle ? `Gown style: ${gownStyle}` : "",
        notes ? `Notes:\n${notes}` : "",
      ]
        .filter(Boolean)
        .join("\n"),
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to send appointment request." }, { status: 500 });
  }
}
