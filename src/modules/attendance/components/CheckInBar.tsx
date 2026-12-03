import { Search, QrCode } from 'lucide-react'

export default function CheckInBar() {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-brand p-4 text-brand-foreground">
      <Search className="h-4 w-4 text-white/70" />
      <input
        placeholder="Search member name or member number to check in…"
        className="flex-1 bg-transparent text-sm outline-none placeholder:text-white/60"
      />
      <button
        type="button"
        className="flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-medium text-brand hover:bg-white/90"
      >
        <QrCode className="h-4 w-4" />
        Scan QR
      </button>
    </div>
  )
}
