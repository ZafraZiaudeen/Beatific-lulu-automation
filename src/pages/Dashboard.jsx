import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { format, parseISO, differenceInDays } from 'date-fns'
import {
  Clock, AlertTriangle, TrendingUp, CheckCircle2,
  Package, ArrowRight, Zap, Bell, ShoppingBag
} from 'lucide-react'
import { mockOrders, mockActivity } from '../data/mockData'
import StatusBadge from '../components/ui/StatusBadge'

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } }
const fadeUp = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }

const activityIcon = {
  ORDER_RECEIVED: { icon: ShoppingBag, bg: 'bg-violet-100', color: 'text-violet-600' },
  APPROVED: { icon: CheckCircle2, bg: 'bg-emerald-100', color: 'text-emerald-600' },
  LULU_FAILED: { icon: AlertTriangle, bg: 'bg-red-100', color: 'text-red-600' },
  COMPLETED: { icon: TrendingUp, bg: 'bg-blue-100', color: 'text-blue-600' },
}

function StatCard({ label, value, icon: Icon, bg, iconColor, border, trend }) {
  return (
    <motion.div
      variants={fadeUp}
      className={`bg-white border ${border} rounded-2xl px-5 py-5 flex items-start gap-4`}
    >
      <div className={`w-11 h-11 ${bg} rounded-xl flex items-center justify-center flex-shrink-0`}>
        <Icon className={`w-5 h-5 ${iconColor}`} />
      </div>
      <div>
        <p className="text-2xl font-display font-bold text-slate-900">{value}</p>
        <p className="text-slate-500 text-sm mt-0.5">{label}</p>
        {trend && <p className="text-xs text-slate-400 mt-1">{trend}</p>}
      </div>
    </motion.div>
  )
}

function shipUrgency(dateStr) {
  const days = differenceInDays(parseISO(dateStr), new Date())
  if (days < 0) return { label: 'Overdue', classes: 'text-red-700 bg-red-50 border-red-200' }
  if (days <= 2) return { label: `${days}d left`, classes: 'text-red-700 bg-red-50 border-red-200' }
  if (days <= 5) return { label: `${days}d left`, classes: 'text-amber-700 bg-amber-50 border-amber-200' }
  return { label: `${days}d left`, classes: 'text-slate-600 bg-slate-50 border-slate-200' }
}

export default function Dashboard() {
  const navigate = useNavigate()

  const pending = mockOrders.filter(o => o.status === 'PENDING').length
  const needsAttention = mockOrders.filter(o => o.status === 'NEEDS_ATTENTION').length
  const inProgress = mockOrders.filter(o => o.status === 'IN_PROGRESS').length
  const completedToday = mockOrders.filter(o => o.status === 'COMPLETED' && o.completedAt?.startsWith('2026-04-13')).length

  const upcoming = mockOrders
    .filter(o => ['PENDING', 'IN_PROGRESS', 'NEEDS_ATTENTION'].includes(o.status))
    .sort((a, b) => new Date(a.shipByDate) - new Date(b.shipByDate))

  return (
    <div className="max-w-6xl mx-auto">
      {/* Page header */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8">
        <h1 className="font-display text-2xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-slate-500 text-sm mt-1">
          {format(new Date('2026-04-13'), 'EEEE, MMMM d, yyyy')} — Live order overview
        </p>
      </motion.div>

      {/* Alert banner */}
      {needsAttention > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 mb-6 text-sm"
        >
          <AlertTriangle className="w-4 h-4 flex-shrink-0" />
          <span className="font-medium">{needsAttention} order{needsAttention > 1 ? 's' : ''} need attention</span>
          <span className="text-red-500">— Lulu submission failed or fields missing.</span>
          <button onClick={() => navigate('/orders')} className="ml-auto text-red-700 font-semibold hover:underline flex items-center gap-1">
            Review <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </motion.div>
      )}

      {/* Stat cards */}
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
      >
        <StatCard label="Pending" value={pending} icon={Clock} bg="bg-amber-50" iconColor="text-amber-600" border="border-amber-100" trend="Waiting for designer" />
        <StatCard label="Needs Attention" value={needsAttention} icon={AlertTriangle} bg="bg-red-50" iconColor="text-red-500" border="border-red-100" trend="Lulu errors or missing fields" />
        <StatCard label="In Progress" value={inProgress} icon={Package} bg="bg-blue-50" iconColor="text-blue-600" border="border-blue-100" trend="Sent to Lulu — in production" />
        <StatCard label="Completed Today" value={completedToday} icon={CheckCircle2} bg="bg-emerald-50" iconColor="text-emerald-600" border="border-emerald-100" trend="Shipped by Lulu today" />
      </motion.div>

      <div className="grid grid-cols-5 gap-6">
        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="col-span-3 bg-white border border-slate-200 rounded-2xl overflow-hidden"
        >
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Bell className="w-4 h-4 text-slate-400" />
              <h2 className="font-semibold text-slate-900 text-sm">Recent Activity</h2>
            </div>
            <button onClick={() => navigate('/orders')} className="text-violet-600 text-xs font-medium hover:text-violet-700 flex items-center gap-1">
              View all <ArrowRight className="w-3 h-3" />
            </button>
          </div>
          <div className="divide-y divide-slate-50">
            {mockActivity.map((event, i) => {
              const cfg = activityIcon[event.type] ?? activityIcon.ORDER_RECEIVED
              const Icon = cfg.icon
              return (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.05 }}
                  className="flex items-start gap-3 px-5 py-3.5 hover:bg-slate-50 cursor-pointer transition-colors"
                  onClick={() => navigate(`/orders/${event.orderId}`)}
                >
                  <div className={`w-7 h-7 ${cfg.bg} rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5`}>
                    <Icon className={`w-3.5 h-3.5 ${cfg.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-slate-700 text-sm leading-snug">{event.message}</p>
                    <p className="text-slate-400 text-xs mt-0.5">
                      {format(parseISO(event.time), 'MMM d, h:mm a')} · {event.actor}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Ship-by deadlines */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="col-span-2 bg-white border border-slate-200 rounded-2xl overflow-hidden"
        >
          <div className="flex items-center gap-2 px-5 py-4 border-b border-slate-100">
            <Clock className="w-4 h-4 text-slate-400" />
            <h2 className="font-semibold text-slate-900 text-sm">Ship-by Deadlines</h2>
          </div>
          <div className="divide-y divide-slate-50">
            {upcoming.map((order, i) => {
              const urgency = shipUrgency(order.shipByDate)
              return (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.07 }}
                  className="px-5 py-3.5 hover:bg-slate-50 cursor-pointer transition-colors"
                  onClick={() => navigate(`/orders/${order.id}`)}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-slate-800 text-sm font-medium truncate">{order.customerName}</p>
                      <p className="text-slate-400 text-xs mt-0.5">#{order.etsyOrderNumber}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1 flex-shrink-0">
                      <span className={`text-xs font-semibold border rounded-full px-2 py-0.5 ${urgency.classes}`}>
                        {urgency.label}
                      </span>
                      <span className="text-slate-400 text-xs">
                        {format(parseISO(order.shipByDate), 'MMM d')}
                      </span>
                    </div>
                  </div>
                  <div className="mt-2">
                    <StatusBadge status={order.status} />
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* n8n status footer */}
          <div className="px-5 py-4 bg-slate-900 mt-auto">
            <div className="flex items-center gap-2">
              <Zap className="w-3.5 h-3.5 text-violet-400" />
              <p className="text-slate-400 text-xs">n8n polling Gmail every <span className="text-white font-medium">2 min</span></p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Quick actions */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-6 flex gap-3"
      >
        <button
          onClick={() => navigate('/orders')}
          className="flex items-center gap-2 bg-slate-900 text-white text-sm font-medium px-4 py-2.5 rounded-xl hover:bg-slate-800 transition-colors"
        >
          <ShoppingBag className="w-4 h-4" /> View All Orders
        </button>
        <button
          onClick={() => navigate(`/orders/ord-001`)}
          className="flex items-center gap-2 bg-amber-50 text-amber-700 border border-amber-200 text-sm font-medium px-4 py-2.5 rounded-xl hover:bg-amber-100 transition-colors"
        >
          <Clock className="w-4 h-4" /> Process Pending Order
        </button>
      </motion.div>
    </div>
  )
}
