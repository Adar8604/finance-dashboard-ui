import { BarChart3, Download, Sparkles } from 'lucide-react'
import ThemeToggle from './ThemeToggle'
import RoleSwitcher from './RoleSwitcher'
import { useApp } from '../context/AppContext'
import { exportCsv } from '../utils/finance'

export default function Header() {
  const { transactions } = useApp()

  return (
    <header className="card">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
            <Sparkles size={14} /> Finance Dashboard UI
          </div>
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">A clean finance view for modern users</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 dark:text-slate-400">
            Track balance, inspect spending patterns, and simulate role-based behavior in a frontend-only experience.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <RoleSwitcher />
          <ThemeToggle />
          <button className="btn-secondary" onClick={() => exportCsv(transactions)}>
            <Download size={16} />
            Export CSV
          </button>
        </div>
      </div>

      <div className="mt-5 grid gap-3 md:grid-cols-3">
        <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-950">
          <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">Core goal</p>
          <p className="mt-2 text-sm font-medium">Readable, interactive, and role-aware dashboard.</p>
        </div>
        <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-950">
          <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">State</p>
          <p className="mt-2 text-sm font-medium">Transactions, filters, theme, and role stay in sync.</p>
        </div>
        <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-950">
          <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">UI idea</p>
          <p className="mt-2 text-sm font-medium">Soft cards, subtle gradients, responsive grid, clean hierarchy.</p>
        </div>
      </div>
    </header>
  )
}
