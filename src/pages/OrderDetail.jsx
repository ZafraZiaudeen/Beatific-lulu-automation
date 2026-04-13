import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { format, parseISO } from 'date-fns'
import {
  ArrowLeft, Save, CheckCircle2, AlertTriangle,
  FileText, MapPin, Package, User, Palette, ChevronDown
} from 'lucide-react'
import { mockOrders, coverColors, productTemplates } from '../data/mockData'
import StatusBadge from '../components/ui/StatusBadge'

const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

function InfoRow({ label, value }) {
  return (
    <div className="flex items-start gap-2 py-2 border-b border-slate-50 last:border-0">
      <span className="text-slate-400 text-xs w-28 flex-shrink-0 pt-0.5">{label}</span>
      <span className="text-slate-800 text-sm font-medium">{value || '—'}</span>
    </div>
  )
}

function Field({ label, children }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">{label}</label>
      {children}
    </div>
  )
}

function Input({ value, onChange, placeholder, className = '' }) {
  return (
    <input
      type="text"
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      className={`w-full px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500/30 focus:border-violet-400 transition-colors ${className}`}
    />
  )
}

function Select({ value, onChange, options, className = '' }) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        className={`w-full appearance-none px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500/30 focus:border-violet-400 transition-colors pr-8 ${className}`}
      >
        {options.map(o => (
          <option key={o.value ?? o} value={o.value ?? o}>{o.label ?? o}</option>
        ))}
      </select>
      <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
    </div>
  )
}

function Textarea({ value, onChange, placeholder, rows = 3 }) {
  return (
    <textarea
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      rows={rows}
      className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500/30 focus:border-violet-400 transition-colors resize-none"
    />
  )
}

export default function OrderDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const order = mockOrders.find(o => o.id === id) ?? mockOrders[0]

  const [form, setForm] = useState({
    productTemplate: order.productName,
    coverColor: order.coverColorName,
    customerNameOnCover: order.customerNameOnCover,
    spineText: order.spineText,
    specialMessage: order.specialMessage,
    layout: order.layout ?? 'DAILY',
    startMonth: order.startMonth ?? 'January',
    durationMonths: String(order.durationMonths ?? 12),
    paperType: order.paperType ?? 'LINED',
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
  })

  const set = field => val => setForm(f => ({ ...f, [field]: val }))

  const selectedColor = coverColors.find(c => c.name === form.coverColor)

  const [saved, setSaved] = useState(false)
  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2000) }
  const handleReview = () => navigate(`/orders/${order.id}/review`, { state: { form, order } })

  const isEditable = ['PENDING', 'NEEDS_ATTENTION'].includes(order.status)

  return (
    <div className="max-w-6xl mx-auto">
      {/* Back + header */}
      <div className="flex items-start gap-4 mb-6">
        <button onClick={() => navigate('/orders')} className="flex items-center gap-1.5 text-slate-500 hover:text-slate-900 text-sm transition-colors mt-0.5">
          <ArrowLeft className="w-4 h-4" /> Orders
        </button>
        <div className="flex-1">
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="font-display text-xl font-bold text-slate-900">Order #{order.etsyOrderNumber}</h1>
            <StatusBadge status={order.status} size="lg" />
            {order.status === 'NEEDS_ATTENTION' && (
              <span className="text-xs bg-red-50 text-red-700 border border-red-200 px-2.5 py-1 rounded-full flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" /> Lulu submission failed
              </span>
            )}
          </div>
          <p className="text-slate-500 text-sm mt-1">
            Received {format(parseISO(order.receivedAt), 'MMM d, yyyy h:mm a')} · Ship by{' '}
            <span className="font-semibold text-slate-700">{format(parseISO(order.shipByDate), 'MMM d, yyyy')}</span>
          </p>
        </div>
      </div>

      {!isEditable && (
        <div className="flex items-center gap-2 bg-blue-50 border border-blue-200 text-blue-700 text-sm rounded-xl px-4 py-3 mb-5">
          <Package className="w-4 h-4 flex-shrink-0" />
          This order is {order.status === 'IN_PROGRESS' ? 'in production at Lulu' : 'completed'}. Form is read-only.
          {order.luluJobId && <span className="ml-1">Lulu Job: <span className="font-mono font-semibold">{order.luluJobId}</span></span>}
        </div>
      )}

      <div className="grid grid-cols-5 gap-5">
        {/* LEFT — Etsy raw data */}
        <div className="col-span-2 space-y-4">
          {/* Customer */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <User className="w-4 h-4 text-slate-400" />
              <h2 className="font-semibold text-slate-900 text-sm">Customer & Shipping</h2>
            </div>
            <InfoRow label="Name" value={order.customerName} />
            <InfoRow label="Address" value={order.addressLine1} />
            {order.addressLine2 && <InfoRow label="" value={order.addressLine2} />}
            <InfoRow label="City/State" value={`${order.city}, ${order.state} ${order.zip}`} />
            <InfoRow label="Country" value={order.country} />
          </div>

          {/* Order details */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <Package className="w-4 h-4 text-slate-400" />
              <h2 className="font-semibold text-slate-900 text-sm">Etsy Order Details</h2>
            </div>
            <InfoRow label="Order #" value={`#${order.etsyOrderNumber}`} />
            <InfoRow label="Transaction" value={order.etsyTransactionId} />
            <InfoRow label="Product" value={order.productName} />
            <InfoRow label="Timeline" value={order.timeline} />
            <InfoRow label="Cover Style" value={order.coverStyle} />
            <InfoRow label="Total" value={order.orderTotal} />
          </div>

          {/* Raw personalization */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <FileText className="w-4 h-4 text-slate-400" />
              <h2 className="font-semibold text-slate-900 text-sm">Raw Personalization (Etsy)</h2>
            </div>
            <div className="space-y-1.5 bg-slate-50 rounded-lg p-3">
              {order.rawPersonalization.map((line, i) => (
                <p key={i} className="font-mono text-xs text-slate-600">{line}</p>
              ))}
            </div>
          </div>

          {/* Internal notes */}
          {order.internalNotes && (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
              <p className="text-xs font-semibold text-amber-700 uppercase tracking-wider mb-1.5">Internal Note</p>
              <p className="text-amber-800 text-sm">{order.internalNotes}</p>
            </div>
          )}
        </div>

        {/* RIGHT — Designer form */}
        <div className="col-span-3 space-y-4">
          {/* Product */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <Package className="w-4 h-4 text-slate-400" />
              <h2 className="font-semibold text-slate-900 text-sm">Product Configuration</h2>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <Field label="Product Template">
                  <Select
                    value={form.productTemplate}
                    onChange={set('productTemplate')}
                    options={productTemplates.map(t => ({ value: t.name, label: t.name }))}
                  />
                </Field>
              </div>

              <Field label="Cover Color">
                <div className="space-y-2">
                  <Select
                    value={form.coverColor}
                    onChange={val => {
                      set('coverColor')(val)
                    }}
                    options={coverColors.map(c => ({ value: c.name, label: c.name }))}
                  />
                  {selectedColor && (
                    <div className="flex items-center gap-2">
                      <div
                        className="w-5 h-5 rounded-full border border-slate-200 flex-shrink-0"
                        style={{ backgroundColor: selectedColor.hex }}
                      />
                      <span className="font-mono text-xs text-slate-500">{selectedColor.hex}</span>
                    </div>
                  )}
                </div>
              </Field>

              <Field label="Layout">
                <div className="flex gap-2">
                  {['DAILY', 'WEEKLY'].map(l => (
                    <button
                      key={l}
                      onClick={() => isEditable && set('layout')(l)}
                      className={`flex-1 py-2.5 rounded-lg text-sm font-medium border transition-colors ${
                        form.layout === l
                          ? 'bg-violet-600 text-white border-violet-600'
                          : 'bg-white text-slate-600 border-slate-200 hover:border-violet-300'
                      } ${!isEditable ? 'opacity-60 cursor-default' : ''}`}
                    >
                      {l.charAt(0) + l.slice(1).toLowerCase()}
                    </button>
                  ))}
                </div>
              </Field>

              <Field label="Start Month">
                <Select value={form.startMonth} onChange={set('startMonth')} options={months} />
              </Field>

              <Field label="Duration">
                <Select value={form.durationMonths} onChange={set('durationMonths')} options={['3', '6', '9', '12'].map(v => ({ value: v, label: `${v} months` }))} />
              </Field>

              <Field label="Paper Type">
                <Select value={form.paperType} onChange={set('paperType')} options={['LINED', 'DOTTED', 'BLANK'].map(v => ({ value: v, label: v.charAt(0) + v.slice(1).toLowerCase() }))} />
              </Field>
            </div>
          </div>

          {/* Personalization */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <Palette className="w-4 h-4 text-slate-400" />
              <h2 className="font-semibold text-slate-900 text-sm">Personalization</h2>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Customer Name on Cover">
                <Input value={form.customerNameOnCover} onChange={set('customerNameOnCover')} placeholder="e.g. Alexandria" />
              </Field>
              <Field label="Spine Text">
                <Input value={form.spineText} onChange={set('spineText')} placeholder="e.g. My Planner 2026" />
              </Field>
              <div className="col-span-2">
                <Field label="Special Message (Page 1)">
                  <Textarea value={form.specialMessage} onChange={set('specialMessage')} placeholder="Leave blank for no message" rows={2} />
                </Field>
              </div>
            </div>
          </div>

          {/* PDFs */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <FileText className="w-4 h-4 text-slate-400" />
              <h2 className="font-semibold text-slate-900 text-sm">PDF Files</h2>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Interior PDF (auto-selected)">
                <div className="flex items-center gap-2 px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg">
                  <FileText className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                  <span className="font-mono text-xs text-slate-600 truncate">{form.interiorPdf}</span>
                </div>
              </Field>
              <Field label="Cover PDF (auto-selected)">
                <div className="flex items-center gap-2 px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg">
                  <FileText className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                  <span className="font-mono text-xs text-slate-600 truncate">{form.coverPdf}</span>
                </div>
              </Field>
            </div>
            <div className="mt-3 bg-blue-50 border border-blue-100 rounded-lg px-3 py-2">
              <p className="text-xs text-blue-700">PDFs are auto-matched from your library based on layout, month, color, and name. Override with the file picker if needed.</p>
            </div>
          </div>

          {/* Shipping */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="w-4 h-4 text-slate-400" />
              <h2 className="font-semibold text-slate-900 text-sm">Shipping Address</h2>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <Field label="Full Name"><Input value={form.addrName} onChange={set('addrName')} /></Field>
              </div>
              <div className="col-span-2">
                <Field label="Address Line 1"><Input value={form.addrLine1} onChange={set('addrLine1')} /></Field>
              </div>
              <div className="col-span-2">
                <Field label="Address Line 2"><Input value={form.addrLine2} onChange={set('addrLine2')} placeholder="Apt, suite, etc. (optional)" /></Field>
              </div>
              <Field label="City"><Input value={form.addrCity} onChange={set('addrCity')} /></Field>
              <Field label="State"><Input value={form.addrState} onChange={set('addrState')} /></Field>
              <Field label="ZIP"><Input value={form.addrZip} onChange={set('addrZip')} /></Field>
              <Field label="Country"><Input value={form.addrCountry} onChange={set('addrCountry')} /></Field>
            </div>
          </div>

          {/* Lulu product ID */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5">
            <Field label="Lulu Product ID (pod_package_id)">
              <Input value={form.luluProductId} onChange={set('luluProductId')} className="font-mono text-xs" />
            </Field>
            <p className="text-xs text-slate-400 mt-2">Auto-filled from product template mapping. Verify against Lulu's product catalog.</p>
          </div>

          {/* Internal notes */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5">
            <Field label="Internal Notes (not sent to Lulu)">
              <Textarea value={form.internalNotes} onChange={set('internalNotes')} placeholder="Notes for the team…" rows={2} />
            </Field>
          </div>

          {/* Action buttons */}
          {isEditable && (
            <div className="flex items-center gap-3 pt-2">
              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={handleSave}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-colors ${
                  saved
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {saved ? <CheckCircle2 className="w-4 h-4" /> : <Save className="w-4 h-4" />}
                {saved ? 'Saved!' : 'Save Draft'}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={handleReview}
                className="flex-1 flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold px-6 py-2.5 rounded-xl transition-colors shadow-sm"
              >
                <CheckCircle2 className="w-4 h-4" /> Review & Approve
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-red-200 text-red-600 text-sm font-medium hover:bg-red-50 transition-colors"
              >
                <AlertTriangle className="w-4 h-4" /> Flag
              </motion.button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
