"use client";
import { useEffect } from "react";
import { useMarketStore } from "../app/store/useMarketStore";

export default function PriceTicker() {
  const price = useMarketStore((state) => state.price);
  const updatePrice = useMarketStore((state) => state.updatePrice);

  useEffect(() => {
    console.log("useEffect running"); // 🔥 DEBUG

    const ws = new WebSocket("ws://localhost:5000");

    ws.onopen = () => {
      console.log("Connected to backend");
    };

    ws.onmessage = (event) => {
      console.log("Message received:", event.data);
      const data = JSON.parse(event.data);
      updatePrice(data.price);
    };

    ws.onerror = (err) => {
      console.error("WebSocket error", err);
    };

    ws.onclose = () => {
      console.log("Disconnected");
    };

    return () => ws.close();
  }, []);

  return (
    <div className="text-green-400 text-2xl font-bold">
      ₹ {price}
    </div>
  );
}