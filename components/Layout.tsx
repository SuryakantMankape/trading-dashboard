import Sidebar from "./Sidebar";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex">
      <Sidebar />

      <main className="flex-1 bg-[#020617] min-h-screen">
        {children}
      </main>
    </div>
  );
}