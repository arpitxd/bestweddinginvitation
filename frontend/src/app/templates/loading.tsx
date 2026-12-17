export default function TemplatesLoading() {
  return (
    <div
      className="min-h-screen bg-[#faf6f0]"
      role="status"
      aria-live="polite"
      aria-label="Loading template catalog"
    >
      <header className="border-b border-[#eadfd1] bg-white px-5 py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="h-6 w-48 animate-pulse rounded-md bg-[#efe7dc]" />
          <div className="h-9 w-32 animate-pulse rounded-xl bg-[#efe7dc]" />
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-8">
        <div className="mb-8 flex flex-col gap-2.5">
          <div className="h-4 w-36 animate-pulse rounded-md bg-[#efe7dc]" />
          <div className="h-9 w-80 animate-pulse rounded-lg bg-[#efe7dc]" />
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((idx) => (
            <div
              key={idx}
              className="h-[26rem] animate-pulse rounded-2xl border border-[#eadfd1] bg-white p-4"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
