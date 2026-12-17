export default function DashboardLoading() {
  return (
    <main
      className="mx-auto flex min-h-screen max-w-5xl flex-col gap-6 px-4 py-8 sm:px-6"
      role="status"
      aria-live="polite"
      aria-label="Loading workspace dashboard"
    >
      <div className="flex items-center justify-between gap-4 rounded-2xl border border-[#eadfd1] bg-white p-6">
        <div className="flex flex-col gap-2">
          <div className="h-5 w-44 animate-pulse rounded-md bg-[#efe7dc]" />
          <div className="h-7 w-60 animate-pulse rounded-lg bg-[#efe7dc]" />
          <div className="h-4 w-48 animate-pulse rounded-md bg-[#f5efe6]" />
        </div>
        <div className="h-9 w-24 animate-pulse rounded-xl bg-[#f5efe6]" />
      </div>

      <div className="flex flex-wrap gap-2.5">
        <div className="h-10 w-40 animate-pulse rounded-xl bg-white border border-[#eadfd1]" />
        <div className="h-10 w-44 animate-pulse rounded-xl bg-white border border-[#eadfd1]" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="h-44 animate-pulse rounded-2xl border border-[#eadfd1] bg-white p-5" />
        <div className="h-44 animate-pulse rounded-2xl border border-[#eadfd1] bg-white p-5" />
      </div>
    </main>
  );
}
