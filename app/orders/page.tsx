"use client";

import { useMarketStore } from "../store/useMarketStore";

export default function OrdersPage() {
  const orders = useMarketStore((s) => s.orders);

  return (
    <div className="p-6 text-white">
      <h2 className="text-xl mb-4">Orders</h2>

      {orders.length === 0 ? (
        <div className="text-gray-400">No orders placed</div>
      ) : (
        <div className="space-y-2">
          {orders.map((o) => (
            <div key={o.id} className="flex justify-between bg-gray-800 p-2 rounded">
              <span>{o.type}</span>
              <span>{o.price}</span>
              <span>{o.qty}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}