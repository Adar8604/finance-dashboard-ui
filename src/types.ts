export type Role = 'viewer' | 'admin'
export type TransactionType = 'income' | 'expense'

export type Transaction = {
  id: string
  date: string
  amount: number
  category: string
  type: TransactionType
  description: string
  merchant: string
}

export type FilterState = {
  search: string
  category: string
  type: 'all' | TransactionType
  month: string
  sortBy: 'date-desc' | 'date-asc' | 'amount-desc' | 'amount-asc'
}
