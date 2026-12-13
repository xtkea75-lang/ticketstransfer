export type TicketData = {
  recipientName?: string;
  eventName: string;
  eventDate?: string;
  location?: string;
  seat?: string;
  ticketType: string;
  amount: number;
  quantity: number;
  message?: string;
  senderName: string;
  ticketId: string;
  qrDataUrl?: string;
};

export function renderTicketEmail(t: TicketData) {
  return `
  <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden">
    <div style="background:#1e293b;color:#fff;padding:24px;text-align:center">
      <h1 style="margin:0;font-size:22px">${t.senderName} sent you tickets!</h1>
    </div>
    <div style="padding:24px">
      <p>Hello ${t.recipientName || "there"},</p>
      <p>${t.message || "Here is your ticket. Please present this at the entrance."}</p>
      <table style="width:100%;margin-top:16px;border-collapse:collapse">
        <tr><td style="padding:8px;color:#6b7280">Ticket ID</td><td style="padding:8px;font-weight:bold">${t.ticketId}</td></tr>
        <tr><td style="padding:8px;color:#6b7280">Event</td><td style="padding:8px">${t.eventName}</td></tr>
        ${t.eventDate ? `<tr><td style="padding:8px;color:#6b7280">Date</td><td style="padding:8px">${t.eventDate}</td></tr>` : ""}
        ${t.location ? `<tr><td style="padding:8px;color:#6b7280">Location</td><td style="padding:8px">${t.location}</td></tr>` : ""}
        ${t.seat ? `<tr><td style="padding:8px;color:#6b7280">Seat</td><td style="padding:8px">${t.seat}</td></tr>` : ""}
        <tr><td style="padding:8px;color:#6b7280">Ticket Type</td><td style="padding:8px">${t.ticketType}</td></tr>
        <tr><td style="padding:8px;color:#6b7280">Quantity</td><td style="padding:8px">${t.quantity}</td></tr>
        <tr><td style="padding:8px;color:#6b7280">Amount</td><td style="padding:8px;font-weight:bold">KSh ${t.amount.toLocaleString()}</td></tr>
      </table>
      ${t.qrDataUrl ? `<div style="text-align:center;margin-top:20px"><img src="${t.qrDataUrl}" width="160" height="160" alt="QR"/></div>` : ""}
    </div>
  </div>`;
}
