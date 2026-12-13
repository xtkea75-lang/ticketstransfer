"use client";
import { useRouter } from "next/navigation";
export default function LogoutButton() {
  const router = useRouter();
  async function out() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  }
  return (
    <button onClick={out} className="mt-6 w-full bg-red-600 rounded px-3 py-2 hover:bg-red-700">
      Logout
    </button>
  );
}
