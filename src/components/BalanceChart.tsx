import {
  LineChart,
  Line,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Legend,
} from 'recharts'
import { Transaction } from '../types'
import { getMonthlyTrend } from '../utils/finance'

export default function BalanceChart({ transactions }: { transactions: Transaction[] }) {
  const data = getMonthlyTrend(transactions)

  return (
    <div className="card">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">Balance trend</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Monthly movement of income, expenses, and net balance.
          </p>
        </div>
        <span className="pill bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
          Time-based
        </span>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
            <XAxis dataKey="label" tickLine={false} axisLine={false} fontSize={12} />
            <YAxis tickLine={false} axisLine={false} fontSize={12} width={60} />
            <Tooltip
              contentStyle={{
                borderRadius: 16,
                border: '1px solid rgba(148,163,184,0.25)',
                background: 'rgba(15,23,42,0.96)',
                color: '#fff',
              }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="income"
              stroke="#22C55E"
              strokeWidth={3}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
            />
            <Line
              type="monotone"
              dataKey="expense"
              stroke="#EF4444"
              strokeWidth={3}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
            />
            <Line
              type="monotone"
              dataKey="balance"
              stroke="#6366F1"
              strokeWidth={4}
              dot={{ r: 4 }}
              activeDot={{ r: 7 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}