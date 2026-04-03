import { MoonStar, SunMedium } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function ThemeToggle() {
  const { darkMode, dispatch } = useApp()

  return (
    <button className="btn-secondary" onClick={() => dispatch({ type: 'TOGGLE_DARK_MODE' })}>
      {darkMode ? <SunMedium size={16} /> : <MoonStar size={16} />}
      {darkMode ? 'Light mode' : 'Dark mode'}
    </button>
  )
}
