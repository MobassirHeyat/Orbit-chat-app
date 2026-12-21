import { NavLink } from 'react-router-dom'
import Icon from './Icons'
import { useAuth } from '../context/AuthContext'

export default function DashboardLayout({ children }) {
  const { user, logout } = useAuth();
  return (
    <main className="dashboard-viewport overflow-clip bg-[#f7f8fc] text-slate-900">
      <div className="dashboard-content mx-auto flex max-w-[1440px] bg-white">
        <aside className="hidden w-[82px] shrink-0 flex-col items-center border-r border-slate-100 bg-white py-6 md:flex">
          <NavLink to="/dashboard" className="mb-10 flex h-11 w-11 items-center justify-center rounded-[14px] bg-violet-600 text-white shadow-lg shadow-violet-200">
            <Icon name="message" className="h-5 w-5" />
          </NavLink>
          <nav className="flex flex-1 flex-col gap-3">
            <NavLink to="/dashboard" className={({ isActive }) => `icon-nav ${isActive ? 'icon-nav-active' : ''}`} title="Chats"><Icon name="message" /></NavLink>
            <NavLink to="/profile" className={({ isActive }) => `icon-nav ${isActive ? 'icon-nav-active' : ''}`} title="Profile"><Icon name="user" /></NavLink>
          </nav>
          <button type="button" onClick={logout} className="icon-nav" title="Log out"><Icon name="logout" /></button>
        </aside>
        <div className="flex min-w-0 flex-1 flex-col">{children}</div>
      </div>
      <nav className="dashboard-mobile-nav fixed bottom-0 left-0 right-0 z-40 flex items-center justify-around border-t border-slate-100 bg-white md:hidden">
        <NavLink to="/dashboard" className={({ isActive }) => `flex h-11 w-11 items-center justify-center rounded-xl ${isActive ? 'bg-violet-50 text-violet-600' : 'text-slate-400'}`}><Icon name="message" /></NavLink>
        <NavLink to="/profile" className={({ isActive }) => `flex h-11 w-11 items-center justify-center rounded-xl ${isActive ? 'bg-violet-50 text-violet-600' : 'text-slate-400'}`}><Icon name="user" /></NavLink>
        <button type="button" onClick={logout} className="flex h-11 w-11 items-center justify-center text-slate-400"><Icon name="logout" /></button>
      </nav>
      <div className="hidden">{user?.username}</div>
    </main>
  )
}
