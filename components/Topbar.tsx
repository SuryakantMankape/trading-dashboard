export default function Topbar() {
  return (
    <div className="h-16 bg-gray-800 flex items-center justify-between px-6 border-b border-gray-700">
      <h1 className="text-lg font-semibold">Dashboard</h1>

      <div className="flex items-center gap-4">
        <span className="text-sm text-gray-400">Welcome</span>
        <div className="w-8 h-8 bg-gray-600 rounded-full" />
      </div>
    </div>
  );
}