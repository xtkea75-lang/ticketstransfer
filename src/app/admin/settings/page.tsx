"use client";
import { useEffect, useState } from "react";

type T = { id: string; name: string; amount: number };

export default function SettingsPage() {
  const [types, setTypes] = useState<T[]>([]);
  const [name, setName] = useState("");
  const [amount, setAmount] = useState(0);

  async function load() {
    setTypes(await (await fetch("/api/ticket-types")).json());
  }
  useEffect(() => { load(); }, []);

  async function add() {
    if (!name) return;
    await fetch("/api/ticket-types", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, amount }),
    });
    setName(""); setAmount(0); load();
  }
  async function remove(id: string) {
    await fetch("/api/ticket-types", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    load();
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow space-y-4">
      <h1 className="text-2xl font-bold">Ticket Types</h1>
      <div className="flex gap-3">
        <input className="input" placeholder="Name (e.g. VIP)" value={name} onChange={(e) => setName(e.target.value)} />
        <input className="input" type="number" placeholder="Amount" value={amount} onChange={(e) => setAmount(Number(e.target.value))} />
        <button onClick={add} className="bg-blue-600 text-white rounded px-4">Add</button>
      </div>
      <ul className="divide-y">
        {types.map((t) => (
          <li key={t.id} className="flex justify-between py-2">
            <span>{t.name} — KSh {t.amount.toLocaleString()}</span>
            <button onClick={() => remove(t.id)} className="text-red-600 text-sm">Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
