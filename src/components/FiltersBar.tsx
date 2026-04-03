import { Filter, RotateCcw, Search } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { allCategories, getMonthKey } from '../utils/finance'

export default function FiltersBar() {
  const { transactions, filters, dispatch } = useApp()
  const categories = allCategories(transactions)
  const months = [...new Set(transactions.map((t) => getMonthKey(t.date)))].sort().reverse()

  return (
    <div className="card">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">Transactions</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Search, sort, and filter the transaction history.</p>
        </div>
        <button className="btn-secondary" onClick={() => dispatch({ type: 'RESET_FILTERS' })}>
          <RotateCcw size={16} />
          Reset
        </button>
      </div>

      <div className="grid gap-3 lg:grid-cols-5">
        <label className="lg:col-span-2">
          <span className="label">Search</span>
          <div className="relative">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              className="input pl-11"
              placeholder="Search merchant, category, amount..."
              value={filters.search}
              onChange={(e) => dispatch({ type: 'SET_FILTER', key: 'search', value: e.target.value })}
            />
          </div>
        </label>

        <label>
          <span className="label">Category</span>
          <select
            className="input"
            value={filters.category}
            onChange={(e) => dispatch({ type: 'SET_FILTER', key: 'category', value: e.target.value })}
          >
            <option value="">All</option>
            {categories.map((category) => (
              <option value={category} key={category}>
                {category}
              </option>
            ))}
          </select>
        </label>

        <label>
          <span className="label">Type</span>
          <select
            className="input"
            value={filters.type}
            onChange={(e) => dispatch({ type: 'SET_FILTER', key: 'type', value: e.target.value })}
          >
            <option value="all">All</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </label>

        <label>
          <span className="label">Month</span>
          <select
            className="input"
            value={filters.month}
            onChange={(e) => dispatch({ type: 'SET_FILTER', key: 'month', value: e.target.value })}
          >
            <option value="">All months</option>
            {months.map((month) => (
              <option value={month} key={month}>
                {month}
              </option>
            ))}
          </select>
        </label>

        <label className="lg:col-span-2">
          <span className="label">Sort</span>
          <div className="relative">
            <Filter size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <select
              className="input pl-11"
              value={filters.sortBy}
              onChange={(e) => dispatch({ type: 'SET_FILTER', key: 'sortBy', value: e.target.value })}
            >
              <option value="date-desc">Newest first</option>
              <option value="date-asc">Oldest first</option>
              <option value="amount-desc">Highest amount</option>
              <option value="amount-asc">Lowest amount</option>
            </select>
          </div>
        </label>
      </div>
    </div>
  )
}
