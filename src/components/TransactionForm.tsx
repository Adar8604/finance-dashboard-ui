import { useEffect, useState } from 'react'
import { Plus, Save, X } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { Transaction } from '../types'

type FormState = Omit<Transaction, 'id'> & { id?: string }

const empty: FormState = {
  date: new Date().toISOString().slice(0, 10),
  amount: 0,
  category: '',
  type: 'expense',
  description: '',
  merchant: '',
}

export default function TransactionForm() {
  const { role, editId, transactions, dispatch } = useApp()
  const editing = role === 'admin' && editId
  const existing = transactions.find((t) => t.id === editId)

  const [form, setForm] = useState<FormState>(empty)

  useEffect(() => {
    if (existing) {
      setForm(existing)
    } else {
      setForm(empty)
    }
  }, [existing, editId])

  if (role !== 'admin') return null

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const payload: Transaction = {
      id: form.id ?? `tx-${crypto.randomUUID()}`,
      date: form.date,
      amount: Number(form.amount),
      category: form.category.trim(),
      type: form.type,
      description: form.description.trim(),
      merchant: form.merchant.trim(),
    }

    if (editing) dispatch({ type: 'UPDATE_TRANSACTION', payload })
    else dispatch({ type: 'ADD_TRANSACTION', payload })

    setForm(empty)
  }

  return (
    <div className="card">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">{editing ? 'Edit transaction' : 'Add transaction'}</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Admin-only controls to demonstrate role-based UI.
          </p>
        </div>
        {editing && (
          <button className="btn-ghost" onClick={() => dispatch({ type: 'SET_EDIT_ID', payload: null })}>
            <X size={16} />
            Cancel
          </button>
        )}
      </div>

      <form className="grid gap-3 md:grid-cols-2 xl:grid-cols-3" onSubmit={submit}>
        <input className="input" type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
        <input
          className="input"
          type="number"
          min="0"
          placeholder="Amount"
          value={form.amount}
          onChange={(e) => setForm({ ...form, amount: Number(e.target.value) })}
        />
        <select className="input" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as Transaction['type'] })}>
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
        <input className="input" placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
        <input className="input" placeholder="Merchant" value={form.merchant} onChange={(e) => setForm({ ...form, merchant: e.target.value })} />
        <input className="input" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <div className="md:col-span-2 xl:col-span-3">
          <button className="btn-primary" type="submit">
            {editing ? <Save size={16} /> : <Plus size={16} />}
            {editing ? 'Save changes' : 'Add transaction'}
          </button>
        </div>
      </form>
    </div>
  )
}
