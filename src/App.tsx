import { AppProvider, useApp } from './context/AppContext'
import Header from './components/Header'
import SummaryCards from './components/SummaryCards'
import BalanceChart from './components/BalanceChart'
import CategoryChart from './components/CategoryChart'
import FiltersBar from './components/FiltersBar'
import TransactionTable from './components/TransactionTable'
import InsightsPanel from './components/InsightsPanel'
import TransactionForm from './components/TransactionForm'
import { applyFilters, sortTransactions } from './utils/finance'

function Dashboard() {
  const { transactions, filters } = useApp()

  const visible = sortTransactions(applyFilters(transactions, filters), filters.sortBy)

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.10),transparent_30%),linear-gradient(to_bottom,rgba(248,250,252,1),rgba(248,250,252,0.92))] px-4 py-6 dark:bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.20),transparent_30%),linear-gradient(to_bottom,rgba(2,6,23,1),rgba(2,6,23,0.96))]">
      <div className="mx-auto flex max-w-7xl flex-col gap-5">
        <Header />
        <SummaryCards transactions={visible} />

        <div className="grid gap-5 xl:grid-cols-2">
          <BalanceChart transactions={visible} />
          <CategoryChart transactions={visible} />
        </div>

        <TransactionForm />
        <FiltersBar />
        <TransactionTable transactions={visible} />
        <InsightsPanel transactions={visible} />
      </div>
    </main>
  )
}

export default function App() {
  return (
    <AppProvider>
      <Dashboard />
    </AppProvider>
  )
}
