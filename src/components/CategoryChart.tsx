import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'
import { Transaction } from '../types'
import { currency, getCategoryBreakdown } from '../utils/finance'

const COLORS = [
  '#6366F1', // indigo
  '#22C55E', // green
  '#F97316', // orange
  '#EC4899', // pink
  '#06B6D4', // cyan
  '#EAB308', // yellow
  '#8B5CF6', // violet
  '#EF4444', // red
]

function CustomTooltip({
  active,
  payload,
}: {
  active?: boolean
  payload?: any[]
}) {
  if (!active || !payload || !payload.length) return null

  const item = payload[0]
  const color = item?.payload?.fill || item?.fill || '#6366F1'

  return (
    <div
      className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-lg dark:border-slate-700 dark:bg-slate-900"
      style={{ borderTop: `4px solid ${color}`, zIndex: 9999 }}
    >
      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
        {item.name}
      </p>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
        {currency(item.value)}
      </p>
    </div>
  )
}

export default function CategoryChart({
  transactions,
}: {
  transactions: Transaction[]
}) {
  const data = getCategoryBreakdown(transactions, 'expense')
  const total = data.reduce((sum, item) => sum + item.value, 0)

  return (
    <div className="card">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">Spending breakdown</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Where money goes, grouped by category.
          </p>
        </div>
        <span className="pill bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300">
          Categorical
        </span>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="h-80">
          {data.length ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={78}
                  outerRadius={120}
                  paddingAngle={4}
                  stroke="#fff"
                  strokeWidth={3}
                >
                  {data.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>

                <Tooltip
                  content={<CustomTooltip />}
                  wrapperStyle={{ zIndex: 9999, pointerEvents: 'none' }}
                />

                <Legend
                  verticalAlign="bottom"
                  iconType="circle"
                  wrapperStyle={{ paddingTop: 16 }}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-full items-center justify-center rounded-2xl border border-dashed border-slate-200 dark:border-slate-800">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                No expense data available.
              </p>
            </div>
          )}
        </div>

        <div className="flex flex-col justify-between gap-4">
          <div className="grid gap-3">
            {data.map((item, index) => (
              <div
                key={item.name}
                className="flex items-center justify-between rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-950"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{
                      backgroundColor: COLORS[index % COLORS.length],
                    }}
                  />
                  <span className="text-sm font-medium">{item.name}</span>
                </div>
                <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                  {currency(item.value)}
                </span>
              </div>
            ))}
          </div>

          <div className="rounded-3xl border border-slate-200 bg-gradient-to-r from-slate-50 to-white p-4 dark:border-slate-800 dark:from-slate-950 dark:to-slate-900">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
              Total spend
            </p>
            <p className="mt-2 text-3xl font-bold tracking-tight">
              {currency(total)}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}