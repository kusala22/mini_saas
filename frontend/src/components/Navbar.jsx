import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Navbar() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white shadow-sm">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <div>
          <p className="text-2xl font-bold tracking-tight text-slate-900">TaskFlow</p>
          <p className="text-sm text-slate-500">Mini SaaS Task Management</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="max-w-[180px] truncate rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-600 sm:max-w-none">
            {user?.email}
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-full bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  )
}

export default Navbar
