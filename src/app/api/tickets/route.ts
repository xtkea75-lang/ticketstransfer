import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { resend } from "@/lib/mailer";
import { renderTicketEmail } from "@/lib/emailTemplate";
import QRCode from "qrcode";

export async function POST(req: Request) {
  const body = await req.json();
  const {
    recipient, cc, bcc, recipientName, eventName, eventDate, location,
    seat, ticketType, amount, quantity, message, subject, senderName,
    replyTo, withQR, saveAsDraft,
  } = body;

  if (!recipient || !eventName || !ticketType) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const ticketId = "TERES-" + Date.now().toString(36).toUpperCase();
  let qrDataUrl: string | undefined;
  if (withQR) qrDataUrl = await QRCode.toDataURL(ticketId);

  const html = renderTicketEmail({
    recipientName, eventName, eventDate, location, seat,
    ticketType, amount: Number(amount), quantity: Number(quantity),
    message, senderName, ticketId, qrDataUrl,
  });

  let status = "DRAFT";
  let errorMsg = "";
  if (!saveAsDraft) {
    try {
      const { error } = await resend.emails.send({
        from: process.env.MAIL_FROM!,
        to: recipient,
        cc: cc || undefined,
        bcc: bcc || undefined,
        replyTo: replyTo || undefined,
        subject: subject || `${senderName} sent you tickets!`,
        html,
      });
      if (error) throw new Error(JSON.stringify(error));
      status = "SENT";
    } catch (e: any) {
      console.error("Resend error:", e);
      status = "FAILED";
      errorMsg = e.message || "Send failed";
    }
  }

  const ticket = await prisma.ticket.create({
    data: {
      ticketId, recipient, cc, bcc, recipientName, eventName, eventDate,
      location, seat, ticketType, amount: Number(amount),
      quantity: Number(quantity), message, subject, senderName, replyTo,
      status,
    },
  });

  return NextResponse.json({ ticket, status, error: errorMsg });
}
