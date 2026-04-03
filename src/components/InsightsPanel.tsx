import { ArrowUpRight, TrendingUp } from 'lucide-react'
import { Transaction } from '../types'
import { currency, getInsights } from '../utils/finance'

export default function InsightsPanel({ transactions }: { transactions: Transaction[] }) {
  const { highestCategory, monthlyDifference, monthlyLabel } = getInsights(transactions)

  return (
    <div className="card">
      <div className="mb-4">
        <h2 className="text-lg font-semibold">Quick insights</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">Simple observations derived from the current dataset.</p>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        <Insight
          icon={<ArrowUpRight size={16} />}
          title="Highest spending category"
          value={highestCategory ? highestCategory.name : 'N/A'}
          hint={highestCategory ? currency(highestCategory.value) : 'No expense data'}
        />
        <Insight
          icon={<TrendingUp size={16} />}
          title={`Monthly comparison (${monthlyLabel})`}
          value={monthlyDifference === null ? 'N/A' : monthlyDifference >= 0 ? 'Positive' : 'Needs attention'}
          hint={monthlyDifference === null ? 'Insufficient monthly data' : `${monthlyDifference >= 0 ? '+' : ''}${currency(monthlyDifference)} vs previous month`}
        />
        <Insight
          icon={<TrendingUp size={16} />}
          title="Useful observation"
          value={
            transactions.filter((t) => t.type === 'expense').length > transactions.filter((t) => t.type === 'income').length
              ? 'Expense-heavy profile'
              : 'Healthy income coverage'
          }
          hint="Use the charts to spot concentration and trends."
        />
      </div>
    </div>
  )
}

function Insight({
  icon,
  title,
  value,
  hint,
}: {
  icon: React.ReactNode
  title: string
  value: string
  hint: string
}) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
      <div className="mb-3 inline-flex rounded-2xl bg-white p-2 shadow-sm dark:bg-slate-900">{icon}</div>
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">{title}</p>
      <p className="mt-2 text-lg font-semibold">{value}</p>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{hint}</p>
    </div>
  )
}
