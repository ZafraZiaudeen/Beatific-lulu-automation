import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, ShoppingBag, Settings, BookOpen,
  Activity, ChevronRight, Circle
} from 'lucide-react'
import { motion } from 'framer-motion'

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/orders', icon: ShoppingBag, label: 'Orders' },
  // { to: '/settings', icon: Settings, label: 'Settings' },
]

export default function Sidebar() {
  const navigate = useNavigate()

  return (
    <aside className="fixed left-0 top-0 h-screen w-60 bg-slate-900 flex flex-col z-40">
      {/* Logo */}
      <div
        className="flex items-center gap-3 px-5 py-5 border-b border-slate-800 cursor-pointer"
        onClick={() => navigate('/')}
      >
        <div className="w-8 h-8 bg-violet-600 rounded-lg flex items-center justify-center flex-shrink-0">
          <BookOpen className="w-4 h-4 text-white" />
        </div>
        <div>
          <p className="font-display text-white text-sm font-bold leading-tight tracking-wide">BEATIFIC</p>
          <p className="text-slate-500 text-xs leading-tight">Order Automation</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        <p className="text-slate-600 text-xs font-semibold uppercase tracking-widest px-3 mb-3">Navigation</p>
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink key={to} to={to}>
            {({ isActive }) => (
              <motion.div
                whileHover={{ x: 2 }}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-violet-600 text-white'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                {label}
                {isActive && <ChevronRight className="w-3 h-3 ml-auto opacity-60" />}
              </motion.div>
            )}
          </NavLink>
        ))}
      </nav>

      {/* System status */}
      <div className="px-4 py-4 border-t border-slate-800">
        <div className="bg-slate-800 rounded-lg px-3 py-3">
          <div className="flex items-center gap-2 mb-2">
            <Activity className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider">System Status</span>
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-slate-500 text-xs">n8n Workflow</span>
              <span className="flex items-center gap-1 text-emerald-400 text-xs">
                <Circle className="w-1.5 h-1.5 fill-current" /> Active
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500 text-xs">Lulu API</span>
              <span className="flex items-center gap-1 text-emerald-400 text-xs">
                <Circle className="w-1.5 h-1.5 fill-current" /> Connected
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500 text-xs">Gmail Watch</span>
              <span className="flex items-center gap-1 text-emerald-400 text-xs">
                <Circle className="w-1.5 h-1.5 fill-current" /> Listening
              </span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}
