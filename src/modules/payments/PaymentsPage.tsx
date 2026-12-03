import { DollarSign, Receipt, CreditCard, Plus } from 'lucide-react'
import StatCard from '../dashboard/components/StatCard'
import PaymentsTable from './components/PaymentsTable'
import { PAYMENTS } from './data'

export default function PaymentsPage() {
  const total = PAYMENTS.reduce((sum, p) => sum + p.amount, 0)

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-heading">Payments</h1>
          <p className="mt-1 text-sm text-body-muted">
            {PAYMENTS.length} payments recorded today
          </p>
        </div>

        <button
          type="button"
          className="flex items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-sm font-medium text-brand-foreground hover:opacity-90"
        >
          <Plus className="h-4 w-4" />
          Record payment
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          icon={DollarSign}
          value={`LKR ${total.toLocaleString()}`}
          label="Revenue today"
          change="+8.1%"
        />
        <StatCard icon={Receipt} value={`${PAYMENTS.length}`} label="Transactions" change="+2" />
        <StatCard
          icon={CreditCard}
          value={`LKR ${Math.round(total / PAYMENTS.length).toLocaleString()}`}
          label="Avg. transaction"
          change="-1.2%"
          positive={false}
        />
      </div>

      <PaymentsTable rows={PAYMENTS} />
    </div>
  )
}
