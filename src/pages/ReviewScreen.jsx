import { useState } from 'react'
import { useParams, useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { format, parseISO, differenceInDays } from 'date-fns'
import {
  ArrowLeft, Edit2, CheckCircle2, Printer, AlertTriangle,
  FileText, MapPin, Package, Palette, User, Zap, Send
} from 'lucide-react'
import { mockOrders } from '../data/mockData'
import StatusBadge from '../components/ui/StatusBadge'

function ReviewSection({ icon: Icon, title, children }) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
      <div className="flex items-center gap-2.5 px-5 py-3.5 bg-slate-50 border-b border-slate-100">
        <Icon className="w-4 h-4 text-slate-400" />
        <h3 className="font-semibold text-slate-800 text-sm">{title}</h3>
      </div>
      <div className="px-5 py-4">{children}</div>
    </div>
  )
}

function Row({ label, value, mono, highlight }) {
  return (
    <div className="flex items-start py-2 border-b border-slate-50 last:border-0 gap-3">
      <span className="text-slate-400 text-xs w-36 flex-shrink-0 pt-0.5">{label}</span>
      <span className={`text-sm flex-1 ${highlight ? 'font-semibold text-slate-900' : 'text-slate-700'} ${mono ? 'font-mono text-xs' : ''}`}>
        {value || <span className="text-slate-400 italic">—</span>}
      </span>
    </div>
  )
}

export default function ReviewScreen() {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()

  const order = mockOrders.find(o => o.id === id) ?? mockOrders[0]
  const form = location.state?.form ?? {
    productTemplate: order.productName,
    coverColor: order.coverColorName,
    customerNameOnCover: order.customerNameOnCover,
    spineText: order.spineText,
    specialMessage: order.specialMessage,
    layout: order.layout,
    startMonth: order.startMonth,
    durationMonths: String(order.durationMonths),
    paperType: order.paperType,
    interiorPdf: order.interiorPdfFilename,
    coverPdf: order.coverPdfFilename,
    addrName: order.customerName,
    addrLine1: order.addressLine1,
    addrLine2: order.addressLine2,
    addrCity: order.city,
    addrState: order.state,
    addrZip: order.zip,
    addrCountry: order.country,
    luluProductId: order.luluProductId,
    internalNotes: order.internalNotes,
  }

  const [approved, setApproved] = useState(false)
  const [approving, setApproving] = useState(false)

  const handleApprove = () => {
    setApproving(true)
    setTimeout(() => { setApproving(false); setApproved(true) }, 1800)
  }

  const daysToShip = differenceInDays(parseISO(order.shipByDate), new Date())
  const isUrgent = daysToShip <= 3

  const warnings = []
  if (!form.spineText) warnings.push('Spine text is empty')
  if (!form.specialMessage && order.rawPersonalization.some(l => l.startsWith('3.') && !l.includes('n/a'))) warnings.push('Special message may be missing')
  if (!form.customerNameOnCover) warnings.push('Customer name on cover is empty')
  if (isUrgent) warnings.push(`Ship-by deadline is in ${daysToShip} day${daysToShip !== 1 ? 's' : ''} — expedite if needed`)

  if (approved) {
    return (
      <div className="max-w-xl mx-auto py-20 text-center">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 18 }}
          className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6"
        >
          <CheckCircle2 className="w-10 h-10 text-emerald-600" />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <h1 className="font-display text-2xl font-bold text-slate-900 mb-2">Order Approved!</h1>
          <p className="text-slate-500 mb-1">Order <span className="font-semibold text-slate-700">#{order.etsyOrderNumber}</span> has been sent to Lulu for production.</p>
          <p className="text-slate-400 text-sm mb-8">n8n has been triggered. A confirmation has been sent to team@beatific.co and posted to Slack.</p>
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl px-6 py-4 mb-8 text-left">
            <p className="text-emerald-700 text-xs font-semibold uppercase tracking-wider mb-3 flex items-center gap-2"><Zap className="w-3.5 h-3.5" /> What happens next</p>
            <div className="space-y-2 text-sm text-emerald-800">
              <p>1. n8n approval webhook receives the callback</p>
              <p>2. Lulu API called: POST /print-jobs/ with cover + interior PDFs</p>
              <p>3. Lulu Job ID assigned — order status → IN PROGRESS</p>
              <p>4. Daily status check runs at 8 AM until shipped</p>
              <p>5. Order status → COMPLETED once Lulu ships</p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-3">
            <button onClick={() => navigate('/dashboard')} className="bg-slate-900 text-white text-sm font-medium px-5 py-2.5 rounded-xl hover:bg-slate-800 transition-colors">
              Back to Dashboard
            </button>
            <button onClick={() => navigate('/orders')} className="bg-white border border-slate-200 text-slate-700 text-sm font-medium px-5 py-2.5 rounded-xl hover:bg-slate-50 transition-colors">
              View All Orders
            </button>
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Back + header */}
      <div className="flex items-start gap-4 mb-6">
        <button onClick={() => navigate(`/orders/${id}`)} className="flex items-center gap-1.5 text-slate-500 hover:text-slate-900 text-sm transition-colors mt-0.5">
          <ArrowLeft className="w-4 h-4" /> Back to Order
        </button>
        <div className="flex-1">
          <h1 className="font-display text-xl font-bold text-slate-900">Review & Approve</h1>
          <p className="text-slate-500 text-sm mt-1">Verify all details before sending to Lulu for print production.</p>
        </div>
        <StatusBadge status={order.status} size="lg" />
      </div>

      {/* Warnings */}
      <AnimatePresence>
        {warnings.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 mb-5"
          >
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              <span className="font-semibold text-amber-800 text-sm">Review warnings before approving</span>
            </div>
            <ul className="space-y-1">
              {warnings.map((w, i) => (
                <li key={i} className="text-amber-700 text-sm flex items-start gap-2">
                  <span className="mt-1.5 w-1 h-1 bg-amber-500 rounded-full flex-shrink-0" />
                  {w}
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-2 gap-4 mb-4">
        {/* Order header card */}
        <div className="col-span-2 bg-slate-900 text-white rounded-2xl px-6 py-5 flex items-center gap-6">
          <div>
            <p className="text-slate-400 text-xs uppercase tracking-wider mb-1">Order</p>
            <p className="font-display text-xl font-bold">#{order.etsyOrderNumber}</p>
          </div>
          <div className="h-10 w-px bg-slate-700" />
          <div>
            <p className="text-slate-400 text-xs uppercase tracking-wider mb-1">Customer</p>
            <p className="font-semibold">{order.customerName}</p>
          </div>
          <div className="h-10 w-px bg-slate-700" />
          <div>
            <p className="text-slate-400 text-xs uppercase tracking-wider mb-1">Ship By</p>
            <p className={`font-semibold ${isUrgent ? 'text-red-400' : 'text-white'}`}>
              {format(parseISO(order.shipByDate), 'MMM d, yyyy')}
              {isUrgent && <span className="ml-2 text-xs text-red-400">({daysToShip}d left)</span>}
            </p>
          </div>
          <div className="h-10 w-px bg-slate-700" />
          <div>
            <p className="text-slate-400 text-xs uppercase tracking-wider mb-1">Transaction</p>
            <p className="font-mono text-sm">{order.etsyTransactionId}</p>
          </div>
        </div>

        <ReviewSection icon={Package} title="Product & Layout">
          <Row label="Product Template" value={form.productTemplate} highlight />
          <Row label="Layout" value={form.layout} />
          <Row label="Start Month" value={form.startMonth} />
          <Row label="Duration" value={`${form.durationMonths} months`} />
          <Row label="Paper Type" value={form.paperType} />
          <Row label="Lulu Product ID" value={form.luluProductId} mono highlight />
        </ReviewSection>

        <ReviewSection icon={Palette} title="Personalization">
          <Row label="Name on Cover" value={form.customerNameOnCover} highlight />
          <div className="flex items-start py-2 border-b border-slate-50 gap-3">
            <span className="text-slate-400 text-xs w-36 flex-shrink-0 pt-0.5">Cover Color</span>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full border border-slate-200" style={{ backgroundColor: order.coverColorHex }} />
              <span className="text-sm text-slate-700 font-semibold">{form.coverColor}</span>
            </div>
          </div>
          <Row label="Spine Text" value={form.spineText} />
          <Row label="Special Message" value={form.specialMessage || '(none)'} />
        </ReviewSection>

        <ReviewSection icon={FileText} title="PDF Files">
          <Row label="Interior PDF" value={form.interiorPdf} mono highlight />
          <Row label="Cover PDF" value={form.coverPdf} mono highlight />
          <div className="mt-3 bg-blue-50 border border-blue-100 rounded-lg px-3 py-2">
            <p className="text-blue-700 text-xs">Lulu will download these from your S3 storage via signed URL.</p>
          </div>
        </ReviewSection>

        <ReviewSection icon={MapPin} title="Shipping Address">
          <Row label="Full Name" value={form.addrName} highlight />
          <Row label="Address" value={form.addrLine1} />
          {form.addrLine2 && <Row label="" value={form.addrLine2} />}
          <Row label="City, State ZIP" value={`${form.addrCity}, ${form.addrState} ${form.addrZip}`} />
          <Row label="Country" value={form.addrCountry} />
          <div className="mt-3 text-xs text-slate-400 bg-slate-50 rounded-lg px-3 py-2">
            Shipping option: <span className="font-medium text-slate-600">MAIL (standard)</span>
          </div>
        </ReviewSection>

        {/* Lulu payload preview */}
        <div className="col-span-2 bg-slate-900 rounded-2xl overflow-hidden">
          <div className="flex items-center gap-2.5 px-5 py-3.5 border-b border-slate-800">
            <Printer className="w-4 h-4 text-slate-400" />
            <span className="font-semibold text-slate-300 text-sm">Lulu API Payload Preview</span>
            <span className="ml-auto text-xs text-slate-500 font-mono">POST /print-jobs/</span>
          </div>
          <pre className="text-emerald-400 text-xs font-mono px-5 py-4 overflow-x-auto leading-relaxed">
{`{
  "contact_email": "team@beatific.co",
  "external_id": "ETSY-${order.etsyOrderNumber}",
  "line_items": [{
    "title": "${form.productTemplate}",
    "quantity": 1,
    "pod_package_id": "${form.luluProductId}",
    "interior": { "source_url": "https://storage.beatific.co/pdfs/${form.interiorPdf}" },
    "cover":    { "source_url": "https://storage.beatific.co/pdfs/${form.coverPdf}" }
  }],
  "shipping_address": {
    "name": "${form.addrName}",
    "street1": "${form.addrLine1}",
    "city": "${form.addrCity}",
    "state_code": "${form.addrState}",
    "postcode": "${form.addrZip}",
    "country_code": "US"
  },
  "shipping_option_level": "MAIL"
}`}
          </pre>
        </div>
      </div>

      {/* Approve actions */}
      <div className="flex items-center gap-3 mt-2">
        <button
          onClick={() => navigate(`/orders/${id}`)}
          className="flex items-center gap-2 px-5 py-3 bg-white border border-slate-200 text-slate-700 text-sm font-medium rounded-xl hover:bg-slate-50 transition-colors"
        >
          <Edit2 className="w-4 h-4" /> Edit Order
        </button>

        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleApprove}
          disabled={approving}
          className="flex-1 flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-80 text-white text-sm font-bold px-6 py-3 rounded-xl transition-colors shadow-md shadow-emerald-900/20"
        >
          {approving ? (
            <>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
              />
              Sending to Lulu...
            </>
          ) : (
            <>
              <Send className="w-4 h-4" /> Approve & Send to Lulu
            </>
          )}
        </motion.button>
      </div>

      <p className="text-xs text-slate-400 text-center mt-3">
        Clicking "Approve & Send to Lulu" will trigger the n8n webhook, call the Lulu Print API, and send a confirmation to team@beatific.co
      </p>
    </div>
  )
}
