import { Shield, UserRound } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function RoleSwitcher() {
  const { role, dispatch } = useApp()

  return (
    <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-950">
      <button
        onClick={() => dispatch({ type: 'SET_ROLE', payload: 'viewer' })}
        className={`btn-ghost px-3 py-2 text-xs ${role === 'viewer' ? 'bg-slate-100 dark:bg-slate-800' : ''}`}
      >
        <UserRound size={14} /> Viewer
      </button>
      <button
        onClick={() => dispatch({ type: 'SET_ROLE', payload: 'admin' })}
        className={`btn-ghost px-3 py-2 text-xs ${role === 'admin' ? 'bg-slate-100 dark:bg-slate-800' : ''}`}
      >
        <Shield size={14} /> Admin
      </button>
    </div>
  )
}
