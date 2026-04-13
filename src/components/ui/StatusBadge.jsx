const config = {
  PENDING: {
    label: 'Pending',
    classes: 'bg-amber-50 text-amber-700 border border-amber-200',
    dot: 'bg-amber-400',
  },
  IN_PROGRESS: {
    label: 'In Progress',
    classes: 'bg-blue-50 text-blue-700 border border-blue-200',
    dot: 'bg-blue-400',
  },
  COMPLETED: {
    label: 'Completed',
    classes: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
    dot: 'bg-emerald-400',
  },
  NEEDS_ATTENTION: {
    label: 'Needs Attention',
    classes: 'bg-red-50 text-red-700 border border-red-200',
    dot: 'bg-red-400',
  },
}

export default function StatusBadge({ status, size = 'sm' }) {
  const c = config[status] ?? config.PENDING
  const textSize = size === 'lg' ? 'text-sm' : 'text-xs'
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-medium ${textSize} ${c.classes}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${c.dot}`} />
      {c.label}
    </span>
  )
}
