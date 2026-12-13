import Link from "next/link";
import LogoutButton from "./LogoutButton";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex bg-gray-50">
      <aside className="w-60 bg-slate-900 text-white p-4 space-y-2">
        <h2 className="text-lg font-bold mb-4">Teres Admin</h2>
        <Link className="block px-3 py-2 rounded hover:bg-slate-700" href="/admin">Send Ticket</Link>
        <Link className="block px-3 py-2 rounded hover:bg-slate-700" href="/admin/history">History</Link>
        <Link className="block px-3 py-2 rounded hover:bg-slate-700" href="/admin/settings">Settings</Link>
        <Link className="block px-3 py-2 rounded hover:bg-slate-700" href="/preview">Email Preview</Link>
        <LogoutButton />
      </aside>
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
