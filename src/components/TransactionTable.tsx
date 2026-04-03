import { Edit2, Trash2 } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { Transaction } from '../types'
import { currency, formatDate } from '../utils/finance'

export default function TransactionTable({ transactions }: { transactions: Transaction[] }) {
  const { role, dispatch } = useApp()

  return (
    <div className="card overflow-hidden">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">Recent transactions</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {transactions.length} transaction{transactions.length === 1 ? '' : 's'} visible
          </p>
        </div>
        <span className={`pill ${role === 'admin' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'}`}>
          {role === 'admin' ? 'Editable mode' : 'Read-only mode'}
        </span>
      </div>

      {transactions.length ? (
        <div className="overflow-x-auto">
          <table className="min-w-full text-left">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <th className="py-3 pr-4">Date</th>
                <th className="py-3 pr-4">Description</th>
                <th className="py-3 pr-4">Category</th>
                <th className="py-3 pr-4">Type</th>
                <th className="py-3 pr-4">Amount</th>
                <th className="py-3 pr-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx) => (
                <Row key={tx.id} tx={tx} />
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-slate-200 p-10 text-center dark:border-slate-800">
          <p className="font-medium">No transactions found</p>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Try adjusting search, filters, or role state.
          </p>
        </div>
      )}
    </div>
  )
}

function Row({ tx }: { tx: Transaction }) {
  const { role, dispatch } = useApp()
  const isIncome = tx.type === 'income'

  return (
    <tr className="border-b border-slate-100 last:border-none dark:border-slate-900">
      <td className="py-4 pr-4 text-sm text-slate-600 dark:text-slate-300">{formatDate(tx.date)}</td>
      <td className="py-4 pr-4">
        <div className="font-medium">{tx.description}</div>
        <div className="text-xs text-slate-500 dark:text-slate-400">{tx.merchant}</div>
      </td>
      <td className="py-4 pr-4 text-sm">{tx.category}</td>
      <td className="py-4 pr-4">
        <span
          className={`pill ${
            isIncome
              ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300'
              : 'bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300'
          }`}
        >
          {tx.type}
        </span>
      </td>
      <td className={`py-4 pr-4 text-sm font-semibold ${isIncome ? 'text-emerald-600 dark:text-emerald-300' : 'text-rose-600 dark:text-rose-300'}`}>
        {isIncome ? '+' : '-'}{currency(tx.amount)}
      </td>
      <td className="py-4 pr-4 text-right">
        {role === 'admin' ? (
          <div className="inline-flex items-center gap-2">
            <button className="btn-ghost px-3 py-2" onClick={() => dispatch({ type: 'SET_EDIT_ID', payload: tx.id })}>
              <Edit2 size={14} />
            </button>
            <button className="btn-ghost px-3 py-2 text-rose-600 hover:bg-rose-50 dark:text-rose-300 dark:hover:bg-rose-500/10" onClick={() => dispatch({ type: 'DELETE_TRANSACTION', payload: tx.id })}>
              <Trash2 size={14} />
            </button>
          </div>
        ) : (
          <span className="text-xs text-slate-400">Viewer only</span>
        )}
      </td>
    </tr>
  )
}
