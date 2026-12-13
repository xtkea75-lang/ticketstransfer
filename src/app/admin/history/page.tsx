"use client";
import { useEffect, useState } from "react";

type Ticket = {
  id: string; ticketId: string; recipient: string; eventName: string;
  ticketType: string; amount: number; status: string; createdAt: string;
};

export default function HistoryPage() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [q, setQ] = useState("");

  async function load() {
    const res = await fetch("/api/tickets/list");
    setTickets(await res.json());
  }
  useEffect(() => { load(); }, []);

  const filtered = tickets.filter((t) =>
    !q || t.recipient.toLowerCase().includes(q.toLowerCase()) ||
    t.eventName.toLowerCase().includes(q.toLowerCase()) ||
    t.ticketId.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h1 className="text-2xl font-bold mb-4">Ticket History</h1>
      <input className="input mb-4" placeholder="Search..." value={q} onChange={(e) => setQ(e.target.value)} />
      <table className="w-full text-sm">
        <thead className="bg-gray-100 text-left">
          <tr>
            <th className="p-2">Ticket ID</th><th className="p-2">Recipient</th>
            <th className="p-2">Event</th><th className="p-2">Type</th>
            <th className="p-2">Amount</th><th className="p-2">Status</th>
            <th className="p-2">Date</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((t) => (
            <tr key={t.id} className="border-t">
              <td className="p-2 font-mono text-xs">{t.ticketId}</td>
              <td className="p-2">{t.recipient}</td>
              <td className="p-2">{t.eventName}</td>
              <td className="p-2">{t.ticketType}</td>
              <td className="p-2">KSh {t.amount.toLocaleString()}</td>
              <td className="p-2">
                <span className={`px-2 py-1 rounded text-xs ${
                  t.status === "SENT" ? "bg-green-100 text-green-700" :
                  t.status === "DRAFT" ? "bg-yellow-100 text-yellow-700" :
                  "bg-red-100 text-red-700"}`}>{t.status}</span>
              </td>
              <td className="p-2">{new Date(t.createdAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {filtered.length === 0 && <p className="text-gray-500 mt-4 text-sm">No tickets yet.</p>}
    </div>
  );
}
