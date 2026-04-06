"use client";

import { useRef } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";
import { useMarketStore } from "../app/store/useMarketStore";

export default function OrderBook() {
  const parentRef = useRef<HTMLDivElement>(null);

  const orders = useMarketStore((state) => state.orders);
  const orderIds = useMarketStore((state) => state.orderIds);

  const rowVirtualizer = useVirtualizer({
    count: orderIds.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 35,
  });

  return (
    <div className="h-[300px] overflow-auto border border-gray-700 rounded" ref={parentRef}>
      {orderIds.length === 0 ? (
        <div className="text-gray-400 p-4">No orders available</div>
      ) : (
        <div
          style={{
            height: `${rowVirtualizer.getTotalSize()}px`,
            position: "relative",
          }}
        >
          {rowVirtualizer.getVirtualItems().map((virtualRow) => {
            const id = orderIds[virtualRow.index];
            const order = orders.find((o) => o.id === id);

            if (!order) return null;

            return (
              <div
                key={id}
                className="flex justify-between px-4 py-1 text-sm border-b border-gray-800"
                style={{
                  position: "absolute",
                  top: 0,
                  transform: `translateY(${virtualRow.start}px)`,
                  width: "100%",
                }}
              >
                <span className={order.type === "ASK" ? "text-red-400" : "text-green-400"}>
                  {order.type}
                </span>
                <span>{order.price}</span>
                <span>{order.qty}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}