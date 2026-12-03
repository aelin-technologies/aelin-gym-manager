export default function HeroClassCard() {
  const avatars = ['NP', 'KJ', 'DF']

  return (
    <div className="relative overflow-hidden rounded-2xl bg-brand p-6 text-brand-foreground">
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium">
          Up next · 07:30 AM
        </span>
      </div>

      <div className="mt-10 grid grid-cols-[1fr_auto] gap-6">
        <div>
          <h2 className="text-3xl font-semibold">Power flow yoga</h2>
          <p className="mt-2 text-sm text-white/70">
            60 min · Matara Main · with Coach Dilani
          </p>

          <div className="mt-6 flex items-center gap-3">
            <div className="flex -space-x-2">
              {avatars.map((a) => (
                <div
                  key={a}
                  className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-brand bg-white/20 text-[10px] font-medium"
                >
                  {a}
                </div>
              ))}
            </div>
            <span className="text-xs text-white/70">18 of 24 spots booked</span>
          </div>

          <div className="mt-2 h-1.5 w-full max-w-xs overflow-hidden rounded-full bg-white/20">
            <div className="h-full w-3/4 rounded-full bg-white" />
          </div>

          <div className="mt-6 flex items-center gap-3">
            <button
              type="button"
              className="flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-medium text-brand hover:bg-white/90"
            >
              Start class →
            </button>
            <button
              type="button"
              className="rounded-full border border-white/30 px-4 py-2 text-sm font-medium hover:bg-white/10"
            >
              Reschedule
            </button>
          </div>
        </div>

        <div className="relative hidden w-56 overflow-hidden rounded-xl bg-black/15 sm:block">
          <div className="absolute bottom-2 left-2 flex items-center gap-1 rounded-full bg-black/40 px-2 py-1 text-[10px]">
            <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
            Starts in 12 min
          </div>
        </div>
      </div>
    </div>
  )
}
