import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, FolderKanban, TicketCheck, ClipboardCheck, MessagesSquare,
  Rocket, ShieldCheck, LogOut, Bell, Bug,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'

const NAV = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/projects', label: 'Projects', icon: FolderKanban },
  { to: '/tickets', label: 'Tickets', icon: TicketCheck },
  { to: '/approvals', label: 'Approvals', icon: ClipboardCheck },
  { to: '/chat', label: 'Discussions', icon: MessagesSquare },
  { to: '/releases', label: 'Release Notes', icon: Rocket },
  { to: '/admin', label: 'Admin Panel', icon: ShieldCheck },
]

export default function Layout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <aside className="w-60 shrink-0 bg-slate-900 text-slate-300 flex flex-col dark-scroll overflow-y-auto">
        <div className="flex items-center gap-2 px-5 h-16 border-b border-slate-800">
          <Bug className="w-6 h-6 text-indigo-400" />
          <div>
            <div className="text-white font-semibold text-sm leading-tight">QA Ticketing</div>
            <div className="text-[11px] text-slate-500">Bug & Collaboration</div>
          </div>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          {NAV.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                  isActive ? 'bg-indigo-600 text-white' : 'hover:bg-slate-800 hover:text-white'
                }`}>
              <Icon className="w-4 h-4" /> {label}
            </NavLink>
          ))}
        </nav>
        <div className="px-4 py-3 border-t border-slate-800 text-[11px] text-slate-500">
          v1.0.0 &middot; Connected to live auth API
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0">
          <div className="text-sm text-slate-500">QA Bug Ticketing &amp; Collaboration System</div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 rounded-lg hover:bg-slate-100 text-slate-500">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-indigo-600 text-white flex items-center justify-center font-semibold text-sm">
                {user?.name?.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase()}
              </div>
              <div className="leading-tight">
                <div className="text-sm font-medium text-slate-900">{user?.name}</div>
                <span className="inline-block mt-0.5 px-2 py-px rounded text-[11px] font-medium bg-indigo-100 text-indigo-700">{user?.role}</span>
              </div>
            </div>
            <button onClick={handleLogout}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-slate-600 hover:bg-red-50 hover:text-red-600 transition-colors">
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
