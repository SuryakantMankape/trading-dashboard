import PriceTicker from "../components/PriceTicker";
import OrderBook from "../components/OrderBook";

export default function Home() {
  return (
    <div className="p-6 text-white">
      <h2 className="text-xl mb-4">Dashboard</h2>

      <PriceTicker />

      <div className="mt-6">
        <OrderBook />
      </div>
    </div>
  );
}