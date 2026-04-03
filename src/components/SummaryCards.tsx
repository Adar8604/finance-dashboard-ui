import { ArrowDownRight, ArrowUpRight, Wallet } from 'lucide-react'
import { Transaction } from '../types'
import { currency, summarize } from '../utils/finance'

function StatCard({
  title,
  value,
  hint,
  icon,
}: {
  title: string
  value: string
  hint: string
  icon: React.ReactNode
}) {
  return (
    <div className="card">
      <div className="mb-4 flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">{title}</p>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight">{value}</h3>
        </div>
        <div className="rounded-2xl bg-slate-100 p-3 dark:bg-slate-800">{icon}</div>
      </div>
      <p className="text-sm text-slate-500 dark:text-slate-400">{hint}</p>
    </div>
  )
}

export default function SummaryCards({ transactions }: { transactions: Transaction[] }) {
  const { income, expenses, balance } = summarize(transactions)

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <StatCard
        title="Total Balance"
        value={currency(balance)}
        hint="Net position after income and expenses."
        icon={<Wallet size={18} />}
      />
      <StatCard
        title="Income"
        value={currency(income)}
        hint="All incoming cash flow in the current dataset."
        icon={<ArrowUpRight size={18} />}
      />
      <StatCard
        title="Expenses"
        value={currency(expenses)}
        hint="All outflows tracked by category and date."
        icon={<ArrowDownRight size={18} />}
      />
    </div>
  )
}
