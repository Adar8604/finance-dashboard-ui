import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react'
import { FilterState, Role, Transaction } from '../types'
import { mockTransactions } from '../data/mockTransactions'

type State = {
  transactions: Transaction[]
  role: Role
  darkMode: boolean
  filters: FilterState
  editId: string | null
}

type Action =
  | { type: 'SET_ROLE'; payload: Role }
  | { type: 'TOGGLE_DARK_MODE' }
  | { type: 'SET_FILTER'; key: keyof FilterState; value: string }
  | { type: 'RESET_FILTERS' }
  | { type: 'ADD_TRANSACTION'; payload: Transaction }
  | { type: 'UPDATE_TRANSACTION'; payload: Transaction }
  | { type: 'DELETE_TRANSACTION'; payload: string }
  | { type: 'SET_EDIT_ID'; payload: string | null }
  | { type: 'HYDRATE'; payload: Partial<State> }

type ContextValue = State & {
  dispatch: React.Dispatch<Action>
}

const defaultFilters: FilterState = {
  search: '',
  category: '',
  type: 'all',
  month: '',
  sortBy: 'date-desc',
}

const initialState: State = {
  transactions: mockTransactions,
  role: 'viewer',
  darkMode: false,
  filters: defaultFilters,
  editId: null,
}

const StorageKey = 'finance-dashboard-ui-state-v1'
const Context = createContext<ContextValue | undefined>(undefined)

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'SET_ROLE':
      return { ...state, role: action.payload, editId: null }
    case 'TOGGLE_DARK_MODE':
      return { ...state, darkMode: !state.darkMode }
    case 'SET_FILTER':
      return { ...state, filters: { ...state.filters, [action.key]: action.value } }
    case 'RESET_FILTERS':
      return { ...state, filters: defaultFilters }
    case 'ADD_TRANSACTION':
      return { ...state, transactions: [action.payload, ...state.transactions] }
    case 'UPDATE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.map((t) => (t.id === action.payload.id ? action.payload : t)),
        editId: null,
      }
    case 'DELETE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.filter((t) => t.id !== action.payload),
      }
    case 'SET_EDIT_ID':
      return { ...state, editId: action.payload }
    case 'HYDRATE':
      return { ...state, ...action.payload, filters: action.payload.filters ?? state.filters }
    default:
      return state
  }
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  useEffect(() => {
    const raw = localStorage.getItem(StorageKey)
    if (!raw) return
    try {
      const parsed = JSON.parse(raw) as Partial<State>
      dispatch({ type: 'HYDRATE', payload: parsed })
    } catch {
      // Ignore bad stored state
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(StorageKey, JSON.stringify(state))
  }, [state])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', state.darkMode)
  }, [state.darkMode])

  const value = useMemo(() => ({ ...state, dispatch }), [state])
  return <Context.Provider value={value}>{children}</Context.Provider>
}

export function useApp() {
  const context = useContext(Context)
  if (!context) throw new Error('useApp must be used inside AppProvider')
  return context
}
