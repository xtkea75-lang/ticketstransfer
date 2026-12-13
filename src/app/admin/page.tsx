"use client";
import { useEffect, useState } from "react";

type TicketType = { id: string; name: string; amount: number };

export default function SendTicketPage() {
  const [types, setTypes] = useState<TicketType[]>([]);
  const [form, setForm] = useState({
    recipient: "", cc: "", bcc: "", recipientName: "",
    eventName: "", eventDate: "", location: "", seat: "",
    ticketType: "", amount: 0, quantity: 1,
    message: "", subject: "Teres sent you tickets!", senderName: "Teres",
    replyTo: "", withQR: true,
  });
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState("");

  useEffect(() => {
    fetch("/api/ticket-types").then((r) => r.json()).then(setTypes);
  }, []);

  function update(k: string, v: any) {
    setForm((f) => {
      const next = { ...f, [k]: v };
      if (k === "ticketType") {
        const t = types.find((t) => t.name === v);
        if (t) next.amount = t.amount;
      }
      return next;
    });
  }

  async function send(saveAsDraft = false) {
    setSending(true);
    setResult("");
    try {
      const res = await fetch("/api/tickets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, saveAsDraft }),
      });
      const data = await res.json();
      setResult(
        data.status === "SENT" ? "✅ Sent!"
          : data.status === "DRAFT" ? "📝 Saved as draft"
          : "❌ Failed: " + (data.error || "")
      );
    } catch (e: any) {
      setResult("❌ Error: " + e.message);
    }
    setSending(false);
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-white p-6 rounded-xl shadow space-y-3">
        <h1 className="text-2xl font-bold">Send Ticket</h1>
        <input className="input" placeholder="Recipient email *" value={form.recipient} onChange={(e) => update("recipient", e.target.value)} />
        <div className="grid grid-cols-2 gap-3">
          <input className="input" placeholder="CC" value={form.cc} onChange={(e) => update("cc", e.target.value)} />
          <input className="input" placeholder="BCC" value={form.bcc} onChange={(e) => update("bcc", e.target.value)} />
        </div>
        <input className="input" placeholder="Recipient name" value={form.recipientName} onChange={(e) => update("recipientName", e.target.value)} />
        <input className="input" placeholder="Event / Trip name *" value={form.eventName} onChange={(e) => update("eventName", e.target.value)} />
        <div className="grid grid-cols-2 gap-3">
          <input className="input" placeholder="Date" value={form.eventDate} onChange={(e) => update("eventDate", e.target.value)} />
          <input className="input" placeholder="Location" value={form.location} onChange={(e) => update("location", e.target.value)} />
        </div>
        <input className="input" placeholder="Seat / Zone" value={form.seat} onChange={(e) => update("seat", e.target.value)} />
        <div className="grid grid-cols-2 gap-3">
          <select className="input" value={form.ticketType} onChange={(e) => update("ticketType", e.target.value)}>
            <option value="">Select ticket type *</option>
            {types.map((t) => <option key={t.id} value={t.name}>{t.name}</option>)}
          </select>
          <input type="number" className="input" placeholder="Amount" value={form.amount} onChange={(e) => update("amount", Number(e.target.value))} />
        </div>
        <input type="number" className="input" placeholder="Quantity" value={form.quantity} onChange={(e) => update("quantity", Number(e.target.value))} />
        <textarea className="input" rows={3} placeholder="Custom message" value={form.message} onChange={(e) => update("message", e.target.value)} />
        <input className="input" placeholder="Subject" value={form.subject} onChange={(e) => update("subject", e.target.value)} />
        <div className="grid grid-cols-2 gap-3">
          <input className="input" placeholder="Sender name" value={form.senderName} onChange={(e) => update("senderName", e.target.value)} />
          <input className="input" placeholder="Reply-to" value={form.replyTo} onChange={(e) => update("replyTo", e.target.value)} />
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={form.withQR} onChange={(e) => update("withQR", e.target.checked)} /> Include QR code
        </label>
        <div className="flex gap-3 pt-2">
          <button disabled={sending} onClick={() => send(false)} className="bg-blue-600 text-white rounded px-4 py-2 hover:bg-blue-700 disabled:opacity-50">
            {sending ? "Sending..." : "Send Ticket"}
          </button>
          <button disabled={sending} onClick={() => send(true)} className="bg-gray-200 rounded px-4 py-2 hover:bg-gray-300">Save Draft</button>
        </div>
        {result && <p className="text-sm">{result}</p>}
      </div>

      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-lg font-semibold mb-3">Live Preview</h2>
        <div className="border rounded p-4 text-sm space-y-1">
          <div className="bg-slate-800 text-white p-4 rounded-t -m-4 mb-4 text-center font-bold">
            {form.senderName} sent you tickets!
          </div>
          <p>Hello {form.recipientName || "there"},</p>
          <p>{form.message || "Here is your ticket. Please present this at the entrance."}</p>
          <hr className="my-2" />
          <p><b>Event:</b> {form.eventName || "—"}</p>
          <p><b>Date:</b> {form.eventDate || "—"}</p>
          <p><b>Location:</b> {form.location || "—"}</p>
          <p><b>Seat:</b> {form.seat || "—"}</p>
          <p><b>Ticket Type:</b> {form.ticketType || "—"}</p>
          <p><b>Quantity:</b> {form.quantity}</p>
          <p><b>Amount:</b> KSh {form.amount.toLocaleString()}</p>
          {form.withQR && <p className="text-center pt-3">[QR CODE HERE]</p>}
        </div>
      </div>
    </div>
  );
}
