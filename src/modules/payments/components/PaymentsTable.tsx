import { Download } from 'lucide-react'
import { METHOD_LABEL, type PaymentRow } from '../data'

export default function PaymentsTable({ rows }: { rows: PaymentRow[] }) {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-black/5 text-xs text-body-muted">
            <th className="px-5 py-3 font-medium">Member</th>
            <th className="px-5 py-3 font-medium">For</th>
            <th className="px-5 py-3 font-medium">Method</th>
            <th className="px-5 py-3 font-medium">Time</th>
            <th className="px-5 py-3 font-medium text-right">Amount</th>
            <th className="px-5 py-3" />
          </tr>
        </thead>
        <tbody>
          {rows.map((p) => (
            <tr
              key={p.id}
              className="border-b border-black/5 last:border-0 hover:bg-surface-muted/50"
            >
              <td className="flex items-center gap-3 px-5 py-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-chip text-xs font-medium text-brand">
                  {p.initials}
                </div>
                <span className="font-medium text-heading">{p.name}</span>
              </td>
              <td className="px-5 py-3 text-body-muted">{p.plan}</td>
              <td className="px-5 py-3">
                <span className="rounded-full bg-surface-muted px-2.5 py-1 text-xs font-medium text-heading">
                  {METHOD_LABEL[p.method]}
                </span>
              </td>
              <td className="px-5 py-3 text-body-muted">{p.time}</td>
              <td className="px-5 py-3 text-right font-medium text-heading">
                {p.currency} {p.amount.toLocaleString()}
              </td>
              <td className="px-5 py-3 text-right">
                <button type="button" className="text-body-muted hover:text-brand">
                  <Download className="ml-auto h-4 w-4" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
