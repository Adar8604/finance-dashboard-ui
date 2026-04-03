import { FilterState, Transaction, TransactionType } from '../types'

export const currency = (value: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value)

export const formatDate = (date: string) =>
  new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(date))

export const getMonthKey = (date: string) => date.slice(0, 7)

export const getMonthLabel = (monthKey: string) => {
  if (!monthKey) return 'All months'
  const [year, month] = monthKey.split('-').map(Number)
  return new Intl.DateTimeFormat('en-IN', { month: 'short', year: 'numeric' }).format(new Date(year, month - 1, 1))
}

export const allCategories = (transactions: Transaction[]) =>
  [...new Set(transactions.map((t) => t.category))].sort()

export const applyFilters = (transactions: Transaction[], filters: FilterState) => {
  const search = filters.search.trim().toLowerCase()

  return transactions.filter((tx) => {
    const matchesSearch =
      !search ||
      [tx.category, tx.description, tx.merchant, tx.type, tx.date]
        .join(' ')
        .toLowerCase()
        .includes(search)

    const matchesCategory = !filters.category || tx.category === filters.category
    const matchesType = filters.type === 'all' || tx.type === filters.type
    const matchesMonth = !filters.month || getMonthKey(tx.date) === filters.month

    return matchesSearch && matchesCategory && matchesType && matchesMonth
  })
}

export const sortTransactions = (transactions: Transaction[], sortBy: FilterState['sortBy']) => {
  const sorted = [...transactions]
  sorted.sort((a, b) => {
    switch (sortBy) {
      case 'date-asc':
        return new Date(a.date).getTime() - new Date(b.date).getTime()
      case 'amount-desc':
        return b.amount - a.amount
      case 'amount-asc':
        return a.amount - b.amount
      case 'date-desc':
      default:
        return new Date(b.date).getTime() - new Date(a.date).getTime()
    }
  })
  return sorted
}

export const summarize = (transactions: Transaction[]) => {
  const income = transactions.filter((t) => t.type === 'income').reduce((sum, t) => sum + t.amount, 0)
  const expenses = transactions.filter((t) => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0)
  const balance = income - expenses
  return { income, expenses, balance }
}

export const getMonthlyTrend = (transactions: Transaction[]) => {
  const map = new Map<string, { month: string; income: number; expense: number; balance: number }>()

  transactions
    .slice()
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .forEach((tx) => {
      const key = getMonthKey(tx.date)
      if (!map.has(key)) map.set(key, { month: key, income: 0, expense: 0, balance: 0 })
      const entry = map.get(key)!
      if (tx.type === 'income') entry.income += tx.amount
      else entry.expense += tx.amount
      entry.balance = entry.income - entry.expense
    })

  return [...map.values()].map((item) => ({
    ...item,
    label: getMonthLabel(item.month),
  }))
}

export const getCategoryBreakdown = (transactions: Transaction[], type: TransactionType = 'expense') => {
  const entries = new Map<string, number>()
  transactions
    .filter((t) => t.type === type)
    .forEach((tx) => entries.set(tx.category, (entries.get(tx.category) ?? 0) + tx.amount))

  return [...entries.entries()]
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
}

export const getInsights = (transactions: Transaction[]) => {
  const breakdown = getCategoryBreakdown(transactions, 'expense')
  const monthly = getMonthlyTrend(transactions)
  const lastMonth = monthly[monthly.length - 1]
  const prevMonth = monthly[monthly.length - 2]

  const highestCategory = breakdown[0]
  const monthlyDifference =
    lastMonth && prevMonth ? lastMonth.balance - prevMonth.balance : null

  return {
    highestCategory,
    monthlyDifference,
    monthlyLabel: lastMonth?.label ?? 'No monthly data',
  }
}

export const exportCsv = (transactions: Transaction[]) => {
  const headers = ['Date', 'Amount', 'Category', 'Type', 'Description', 'Merchant']
  const rows = transactions.map((t) => [
    t.date,
    String(t.amount),
    t.category,
    t.type,
    t.description,
    t.merchant,
  ])

  const csv = [headers, ...rows]
    .map((row) => row.map((cell) => `"${cell.replace(/"/g, '""')}"`).join(','))
    .join('\n')

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'finance-transactions.csv'
  a.click()
  URL.revokeObjectURL(url)
}
