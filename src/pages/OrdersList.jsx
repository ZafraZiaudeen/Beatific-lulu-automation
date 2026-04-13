import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { format, parseISO, differenceInDays } from 'date-fns'
import { Search, Filter, Eye, ChevronUp, ChevronDown } from 'lucide-react'
import { mockOrders } from '../data/mockData'
import StatusBadge from '../components/ui/StatusBadge'

const STATUS_FILTERS = ['All', 'PENDING', 'IN_PROGRESS', 'NEEDS_ATTENTION', 'COMPLETED']
const STATUS_LABELS = { All: 'All', PENDING: 'Pending', IN_PROGRESS: 'In Progress', NEEDS_ATTENTION: 'Needs Attention', COMPLETED: 'Completed' }

function ShipByCell({ dateStr }) {
  const days = differenceInDays(parseISO(dateStr), new Date())
  let classes = 'text-slate-600'
  if (days < 0) classes = 'text-red-600 font-semibold'
  else if (days <= 2) classes = 'text-red-600 font-semibold'
  else if (days <= 5) classes = 'text-amber-600 font-semibold'
  return (
    <span className={`text-sm ${classes}`}>
      {format(parseISO(dateStr), 'MMM d, yyyy')}
      {days <= 5 && days >= 0 && <span className="ml-1.5 text-xs opacity-70">({days}d)</span>}
      {days < 0 && <span className="ml-1.5 text-xs opacity-70">(overdue)</span>}
    </span>
  )
}

export default function OrdersList() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [sortField, setSortField] = useState('shipByDate')
  const [sortDir, setSortDir] = useState('asc')

  const handleSort = (field) => {
    if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortField(field); setSortDir('asc') }
  }

  const filtered = mockOrders
    .filter(o => statusFilter === 'All' || o.status === statusFilter)
    .filter(o => {
      const q = search.toLowerCase()
      return !q || o.customerName.toLowerCase().includes(q) || o.etsyOrderNumber.includes(q) || o.productName.toLowerCase().includes(q)
    })
    .sort((a, b) => {
      let va = a[sortField] ?? ''
      let vb = b[sortField] ?? ''
      if (sortField === 'shipByDate' || sortField === 'receivedAt') {
        va = new Date(va); vb = new Date(vb)
      }
      return sortDir === 'asc' ? (va > vb ? 1 : -1) : (va < vb ? 1 : -1)
    })

  const SortIcon = ({ field }) => {
    if (sortField !== field) return <ChevronUp className="w-3 h-3 opacity-20" />
    return sortDir === 'asc' ? <ChevronUp className="w-3 h-3 text-violet-600" /> : <ChevronDown className="w-3 h-3 text-violet-600" />
  }

  const counts = STATUS_FILTERS.reduce((acc, s) => {
    acc[s] = s === 'All' ? mockOrders.length : mockOrders.filter(o => o.status === s).length
    return acc
  }, {})

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900">Orders</h1>
          <p className="text-slate-500 text-sm mt-1">{filtered.length} order{filtered.length !== 1 ? 's' : ''} shown</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        {/* Search */}
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by name, order #, product…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500/30 focus:border-violet-400"
          />
        </div>

        {/* Status tabs */}
        <div className="flex items-center gap-1 bg-white border border-slate-200 rounded-xl p-1">
          {STATUS_FILTERS.map(s => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                statusFilter === s
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
              }`}
            >
              {STATUS_LABELS[s]}
              <span className={`text-xs ${statusFilter === s ? 'text-slate-300' : 'text-slate-400'}`}>
                {counts[s]}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              {[
                { label: 'Order #', field: 'etsyOrderNumber' },
                { label: 'Customer', field: 'customerName' },
                { label: 'Product', field: 'productName' },
                { label: 'Ship By', field: 'shipByDate' },
                { label: 'Status', field: 'status' },
                { label: 'Received', field: 'receivedAt' },
                { label: '', field: null },
              ].map(col => (
                <th
                  key={col.label}
                  onClick={() => col.field && handleSort(col.field)}
                  className={`text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider ${col.field ? 'cursor-pointer hover:text-slate-700 select-none' : ''}`}
                >
                  <span className="flex items-center gap-1">
                    {col.label}
                    {col.field && <SortIcon field={col.field} />}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            <AnimatePresence mode="popLayout">
              {filtered.map((order, i) => (
                <motion.tr
                  key={order.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ delay: i * 0.04 }}
                  className="hover:bg-slate-50 cursor-pointer transition-colors"
                  onClick={() => navigate(`/orders/${order.id}`)}
                >
                  <td className="px-4 py-3.5">
                    <span className="font-mono text-xs text-slate-600">#{order.etsyOrderNumber}</span>
                  </td>
                  <td className="px-4 py-3.5">
                    <p className="text-sm font-medium text-slate-900">{order.customerName}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{order.city}, {order.state}</p>
                  </td>
                  <td className="px-4 py-3.5">
                    <p className="text-sm text-slate-700 max-w-[220px] truncate">{order.productName}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{order.layout ?? order.paperType}</p>
                  </td>
                  <td className="px-4 py-3.5">
                    <ShipByCell dateStr={order.shipByDate} />
                  </td>
                  <td className="px-4 py-3.5">
                    <StatusBadge status={order.status} />
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="text-xs text-slate-500">
                      {format(parseISO(order.receivedAt), 'MMM d, h:mm a')}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <button
                      onClick={e => { e.stopPropagation(); navigate(`/orders/${order.id}`) }}
                      className="flex items-center gap-1 text-xs text-violet-600 font-medium hover:text-violet-700 bg-violet-50 hover:bg-violet-100 px-2.5 py-1.5 rounded-lg transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      {order.status === 'PENDING' ? 'Process' : 'View'}
                    </button>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>

            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-12 text-center">
                  <Filter className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                  <p className="text-slate-400 text-sm">No orders match your filter</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <p className="text-xs text-slate-400 mt-3 text-right">
        {filtered.length} of {mockOrders.length} orders · Total revenue:{' '}
        <span className="font-medium text-slate-600">
          ${mockOrders.reduce((sum, o) => sum + parseFloat(o.orderTotal.replace('$', '')), 0).toFixed(2)}
        </span>
      </p>
    </div>
  )
}
