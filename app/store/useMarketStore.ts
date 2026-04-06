import { create } from "zustand";

type Order = {
  id: number;
  type: "ASK" | "BID";
  price: number;
  qty: number;
};

type MarketState = {
  price: number;
  orders: Order[];
  orderIds: number[];

  updatePrice: (price: number) => void;
  setOrders: (orders: Order[]) => void;
};

export const useMarketStore = create<MarketState>((set) => ({
  price: 100,

  // ✅ never undefined
  orders: [],
  orderIds: [],

  updatePrice: (price) => {
    set({ price });
  },

  setOrders: (orders) => {
    set({
      orders,
      orderIds: orders.map((o) => o.id),
    });
  },
}));