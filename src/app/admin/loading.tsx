export default function AdminLoading() {
  return (
    <div className="min-h-screen bg-slate-950 p-6 space-y-6">
      <div className="h-10 w-64 skeleton" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="h-28 skeleton" />
        <div className="h-28 skeleton" />
        <div className="h-28 skeleton" />
        <div className="h-28 skeleton" />
      </div>
      <div className="h-80 skeleton" />
    </div>
  );
}
