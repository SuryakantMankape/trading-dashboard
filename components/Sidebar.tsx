"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const path = usePathname();

  const linkClass = (route: string) =>
    `block px-4 py-2 rounded ${
      path === route ? "bg-gray-800 text-white" : "text-gray-400 hover:bg-gray-700"
    }`;

  return (
    <div className="w-60 bg-[#0f172a] h-screen p-4">
      <h1 className="text-xl text-white font-bold mb-6">TradeX</h1>

      <nav className="space-y-2">
        <Link href="/" className={linkClass("/")}>
          Dashboard
        </Link>

        <Link href="/orders" className={linkClass("/orders")}>
          Orders
        </Link>

        <Link href="/positions" className={linkClass("/positions")}>
          Positions
        </Link>
      </nav>
    </div>
  );
}