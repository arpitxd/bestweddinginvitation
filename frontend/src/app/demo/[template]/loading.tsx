export default function DemoInvitationLoading() {
  return (
    <div
      className="flex min-h-screen flex-col items-center justify-center gap-3 bg-[#1b0d15] px-6 text-center text-[#fbf7f0]"
      role="status"
      aria-live="polite"
    >
      <div className="h-9 w-9 animate-spin rounded-full border-2 border-[#d4af37]/30 border-t-[#d4af37]" />
      <p className="text-sm font-medium tracking-wide text-[#f3e6d0]">
        Opening interactive invitation demo...
      </p>
    </div>
  );
}
