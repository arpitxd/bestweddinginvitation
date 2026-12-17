export interface BuilderLoadingSkeletonProps {
  templateLabel?: string | null;
  statusMessage?: string;
}

export function BuilderLoadingSkeleton({
  templateLabel = null,
  statusMessage = 'Loading invitation studio...',
}: BuilderLoadingSkeletonProps) {
  return (
    <div
      className="min-h-screen bg-[#faf6f0]"
      role="status"
      aria-live="polite"
      aria-label={statusMessage}
    >
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[#eadfd1] bg-white px-5 py-3">
        <div className="flex items-center gap-3">
          <div className="h-4 w-20 animate-pulse rounded-md bg-[#efe7dc]" />
          <span className="text-xs text-[#cbbba8]">|</span>
          <div className="h-4 w-32 animate-pulse rounded-md bg-[#efe7dc]" />
        </div>

        <div className="flex items-center gap-2.5">
          <div className="h-9 w-20 animate-pulse rounded-xl bg-[#efe7dc]" />
          <div className="h-9 w-32 animate-pulse rounded-xl bg-[#efe7dc]" />
          <div className="h-9 w-24 animate-pulse rounded-xl bg-[#2f1422]/20" />
        </div>
      </header>

      <div className="mx-auto grid max-w-[90rem] grid-cols-1 gap-6 p-5 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="flex flex-col gap-5">
          <div className="flex items-center justify-between rounded-2xl border border-[#eadfd1] bg-white px-4 py-3">
            <div className="flex items-center gap-2.5">
              <span className="inline-block h-2.5 w-2.5 animate-ping rounded-full bg-[#7d5320]" />
              <span className="text-sm font-semibold text-[#26141d]">
                {templateLabel
                  ? `Setting up ${templateLabel} in your studio...`
                  : statusMessage}
              </span>
            </div>
            <div className="h-7 w-16 animate-pulse rounded-lg bg-[#f3ece2]" />
          </div>

          <div className="flex flex-wrap gap-2">
            {[1, 2, 3, 4, 5].map((step) => (
              <div
                key={step}
                className={`h-9 rounded-full ${
                  step === 1
                    ? 'w-36 bg-[#2f1422]/20'
                    : 'w-28 bg-white border border-[#eadfd1]'
                } animate-pulse`}
              />
            ))}
          </div>

          <div className="flex flex-col gap-5 rounded-2xl border border-[#eadfd1] bg-white p-6">
            <div className="h-6 w-56 animate-pulse rounded-lg bg-[#efe7dc]" />
            <div className="h-11 w-full animate-pulse rounded-xl bg-[#f7f2eb]" />
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="h-11 animate-pulse rounded-xl bg-[#f7f2eb]" />
              <div className="h-11 animate-pulse rounded-xl bg-[#f7f2eb]" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="h-11 animate-pulse rounded-xl bg-[#f7f2eb]" />
              <div className="h-11 animate-pulse rounded-xl bg-[#f7f2eb]" />
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="h-20 animate-pulse rounded-xl border border-dashed border-[#dfd6cb] bg-[#fcfaf6]" />
              <div className="h-20 animate-pulse rounded-xl border border-dashed border-[#dfd6cb] bg-[#fcfaf6]" />
              <div className="h-20 animate-pulse rounded-xl border border-dashed border-[#dfd6cb] bg-[#fcfaf6]" />
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center rounded-2xl border border-[#eadfd1] bg-white p-6">
          <div className="flex h-[34rem] w-full max-w-[22rem] flex-col items-center justify-center gap-3 rounded-[2.25rem] border-4 border-[#eadfd1] bg-[#faf6f0] p-6 text-center">
            <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#dfd6cb] border-t-[#2f1422]" />
            <p className="text-sm font-semibold text-[#26141d]">
              {templateLabel
                ? `Preparing ${templateLabel}`
                : 'Preparing Live Preview'}
            </p>
            <p className="text-xs text-[#6b5a62]">
              Loading live invitation preview &amp; default wedding events...
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
