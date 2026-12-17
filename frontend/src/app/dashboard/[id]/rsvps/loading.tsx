export default function RsvpsLoading() {
  return (
    <main
      className="mx-auto flex min-h-screen max-w-5xl flex-col gap-6 px-4 py-8 sm:px-6"
      role="status"
      aria-live="polite"
      aria-label="Loading RSVP command center"
    >
      <div className="h-20 animate-pulse rounded-2xl border border-[#eadfd1] bg-white p-6" />
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="h-28 animate-pulse rounded-2xl border border-[#eadfd1] bg-white" />
        <div className="h-28 animate-pulse rounded-2xl border border-[#eadfd1] bg-white" />
        <div className="h-28 animate-pulse rounded-2xl border border-[#eadfd1] bg-white" />
      </div>
      <div className="h-72 animate-pulse rounded-2xl border border-[#eadfd1] bg-white" />
    </main>
  );
}
