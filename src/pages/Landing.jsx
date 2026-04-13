import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Mail, Zap, LayoutDashboard, Printer, ArrowRight,
  CheckCircle2, XCircle, BookOpen, Shield, Clock, Sparkles,
  ChevronRight, FileText, Bell, Search
} from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
}

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const problems = [
  { pain: 'Designer manually searches Google Drive for PDF templates', fix: 'Dashboard auto-selects the correct base PDF' },
  { pain: 'Name, spine text, cover color entered manually', fix: 'Form pre-filled from Etsy email personalization' },
  { pain: 'Special message page added by hand', fix: 'Special message field applied automatically' },
  { pain: 'Designer navigates Lulu website to upload PDFs + address', fix: "Single 'Send to Lulu' button handles the entire API call" },
  { pain: 'No order tracking or status visibility', fix: 'Dashboard tracks Pending, In Progress, Completed, Needs Attention' },
  { pain: 'Risk of wrong PDF chosen or wrong layout', fix: 'Dropdowns constrained to valid options only' },
]

const flowSteps = [
  {
    icon: Mail,
    title: 'Etsy Email',
    desc: 'Customer places order. Etsy sends confirmation to micah@beatific.co, auto-forwarded to team inbox.',
    color: 'bg-amber-100 text-amber-600',
    borderColor: 'border-amber-200',
    step: '01',
  },
  {
    icon: Zap,
    title: 'n8n Parser',
    desc: 'n8n watches for Etsy emails every 2 min. Parses customer name, address, personalization, and product into clean JSON.',
    color: 'bg-violet-100 text-violet-600',
    borderColor: 'border-violet-200',
    step: '02',
  },
  {
    icon: LayoutDashboard,
    title: 'Dashboard Review',
    desc: 'Order appears as PENDING. Designer opens it, confirms personalization details, selects PDFs, and clicks Approve.',
    color: 'bg-blue-100 text-blue-600',
    borderColor: 'border-blue-200',
    step: '03',
  },
  {
    icon: Printer,
    title: 'Lulu Print API',
    desc: 'System submits cover PDF, interior PDF, and shipping address to Lulu. Order goes into production automatically.',
    color: 'bg-emerald-100 text-emerald-600',
    borderColor: 'border-emerald-200',
    step: '04',
  },
]

const features = [
  { icon: Bell, title: 'Instant Notifications', desc: 'Slack + email alerts the moment a new Etsy order arrives', color: 'text-violet-600' },
  { icon: Shield, title: 'Human Approval Gate', desc: 'Every order is reviewed by a designer before hitting Lulu — no accidental submissions', color: 'text-blue-600' },
  { icon: Search, title: 'Full Order History', desc: 'Search, filter by status, and track every order ever placed — with complete audit log', color: 'text-slate-600' },
  { icon: Clock, title: 'Ship-by Deadline Alerts', desc: 'Color-coded urgency: red within 2 days, orange within 5 days', color: 'text-amber-600' },
  { icon: FileText, title: 'Auto PDF Selection', desc: 'Interior and cover PDFs auto-selected from your library based on layout, month, and color', color: 'text-emerald-600' },
  { icon: Sparkles, title: 'Pre-filled Forms', desc: 'All personalization from the Etsy email is pre-filled — designer just confirms or corrects', color: 'text-rose-600' },
]

export default function Landing() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 bg-slate-900 rounded-lg flex items-center justify-center">
              <BookOpen className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-display text-slate-900 font-bold text-sm tracking-wide">BEATIFIC</span>
            <span className="text-slate-300 text-sm">|</span>
            <span className="text-slate-500 text-sm">Order Automation System</span>
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-2 bg-slate-900 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-slate-800 transition-colors"
          >
            Open Dashboard <ChevronRight className="w-3.5 h-3.5" />
          </motion.button>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-slate-900 via-slate-800 to-[#1a1a3e] relative overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

        <div className="max-w-7xl mx-auto px-6 relative">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="text-center max-w-3xl mx-auto"
          >
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-violet-600/20 border border-violet-500/30 text-violet-300 text-xs font-semibold px-3 py-1.5 rounded-full mb-6 uppercase tracking-wider">
              <Sparkles className="w-3 h-3" /> Build Plan Demo-April 2026
            </motion.div>

            <motion.h1 variants={fadeUp} className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Etsy Orders to Lulu Print,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-blue-400">
                Fully Automated
              </span>
            </motion.h1>

            <motion.p variants={fadeUp} className="text-slate-400 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
              A smart order management system that eliminates manual designer work from Etsy email parsing through n8n automation to one-click Lulu print submission.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate('/dashboard')}
                className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors shadow-lg shadow-violet-900/40"
              >
                View Dashboard Demo <ArrowRight className="w-4 h-4" />
              </motion.button>
              <button
                onClick={() => document.getElementById('flow').scrollIntoView({ behavior: 'smooth' })}
                className="text-slate-400 hover:text-white text-sm font-medium transition-colors flex items-center gap-1.5"
              >
                See how it works <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.4 }}
            className="grid grid-cols-3 gap-4 max-w-xl mx-auto mt-16"
          >
            {[
              { value: '~0 min', label: 'Manual processing time' },
              { value: '100%', label: 'Human-approved orders' },
              { value: '4-step', label: 'Automated pipeline' },
            ].map((s) => (
              <div key={s.label} className="text-center bg-white/5 border border-white/10 rounded-xl px-4 py-4">
                <p className="font-display text-2xl font-bold text-white">{s.value}</p>
                <p className="text-slate-500 text-xs mt-1">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Problem / Solution */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <motion.p variants={fadeUp} className="text-violet-600 font-semibold text-sm uppercase tracking-wider mb-3">The Problem & Solution</motion.p>
            <motion.h2 variants={fadeUp} className="font-display text-3xl font-bold text-slate-900">From manual chaos to streamlined flow</motion.h2>
          </motion.div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="bg-red-50 border border-red-100 rounded-xl px-5 py-3 flex items-center gap-2">
              <XCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
              <span className="font-semibold text-red-700 text-sm">Current Pain Points</span>
            </div>
            <div className="bg-emerald-50 border border-emerald-100 rounded-xl px-5 py-3 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
              <span className="font-semibold text-emerald-700 text-sm">What This System Does</span>
            </div>
          </div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="space-y-3"
          >
            {problems.map((p, i) => (
              <motion.div key={i} variants={fadeUp} className="grid grid-cols-2 gap-4">
                <div className="bg-white border border-red-100 rounded-xl px-5 py-4 flex items-start gap-3">
                  <XCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-600 text-sm">{p.pain}</span>
                </div>
                <div className="bg-white border border-emerald-100 rounded-xl px-5 py-4 flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700 text-sm font-medium">{p.fix}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Flow Diagram */}
      <section id="flow" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <motion.p variants={fadeUp} className="text-violet-600 font-semibold text-sm uppercase tracking-wider mb-3">System Pipeline</motion.p>
            <motion.h2 variants={fadeUp} className="font-display text-3xl font-bold text-slate-900">How it works end to end</motion.h2>
            <motion.p variants={fadeUp} className="text-slate-500 mt-3 max-w-xl mx-auto">
              A fully automated 4-stage pipeline with a mandatory human approval gate before anything reaches Lulu.
            </motion.p>
          </motion.div>

          {/* Flow cards */}
          <div className="grid grid-cols-4 gap-0 relative">
            {/* Connecting line */}
            <div className="absolute top-14 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-amber-200 via-violet-200 via-blue-200 to-emerald-200 z-0 hidden lg:block" />

            {flowSteps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.4 }}
                className="flex flex-col items-center px-4 relative z-10"
              >
                {/* Step bubble */}
                <div className={`w-14 h-14 rounded-2xl ${step.color} border-2 ${step.borderColor} flex items-center justify-center mb-4 bg-white shadow-sm`}>
                  <step.icon className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">{step.step}</span>
                <h3 className="font-display font-bold text-slate-900 text-base mb-3 text-center">{step.title}</h3>
                <p className="text-slate-500 text-xs text-center leading-relaxed">{step.desc}</p>

                {/* Arrow between steps */}
                {i < flowSteps.length - 1 && (
                  <div className="absolute -right-3 top-14 z-20 lg:block hidden">
                    <ArrowRight className="w-5 h-5 text-slate-300" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* n8n detail */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-14 bg-slate-900 rounded-2xl p-6 text-white"
          >
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-violet-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-display font-bold text-white mb-2">n8n Automation 16 Nodes</h3>
                <p className="text-slate-400 text-sm mb-4">The n8n workflow handles everything from email detection to Lulu submission, with error handling, Slack notifications, and a daily status sync at every step.</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { step: '1–2', label: 'Detect & Parse Etsy Email' },
                    { step: '3–8', label: 'Validate & Notify Team' },
                    { step: '9–10', label: 'Wait for Approval Webhook' },
                    { step: '11–16', label: 'Submit to Lulu + Track Status' },
                  ].map(({ step, label }) => (
                    <div key={step} className="bg-slate-800 rounded-lg px-3 py-3">
                      <p className="text-violet-400 text-xs font-bold mb-1">Nodes {step}</p>
                      <p className="text-slate-300 text-xs">{label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <motion.p variants={fadeUp} className="text-violet-600 font-semibold text-sm uppercase tracking-wider mb-3">Dashboard Features</motion.p>
            <motion.h2 variants={fadeUp} className="font-display text-3xl font-bold text-slate-900">Built for the Beatific team</motion.h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-3 gap-5"
          >
            {features.map((f) => (
              <motion.div
                key={f.title}
                variants={fadeUp}
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
                className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm"
              >
                <div className={`w-9 h-9 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center mb-4`}>
                  <f.icon className={`w-4.5 h-4.5 ${f.color}`} />
                </div>
                <h3 className="font-semibold text-slate-900 mb-1.5">{f.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Pages overview */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <motion.p variants={fadeUp} className="text-violet-600 font-semibold text-sm uppercase tracking-wider mb-3">Dashboard Pages</motion.p>
            <motion.h2 variants={fadeUp} className="font-display text-3xl font-bold text-slate-900">4 screens, complete workflow</motion.h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="space-y-4"
          >
            {[
              { route: '/', label: 'Dashboard Home', desc: 'Summary stat cards (Pending, In Progress, Completed, Needs Attention), recent activity feed, and ship-by deadline tracker.', badge: 'bg-violet-50 text-violet-700 border-violet-200' },
              { route: '/orders', label: 'Orders List', desc: 'Paginated table of all orders with status filters, search by name/order number, and color-coded ship-by dates.', badge: 'bg-blue-50 text-blue-700 border-blue-200' },
              { route: '/orders/:id', label: 'Order Detail & Designer Form', desc: 'Two-panel view: raw Etsy data on the left, editable pre-filled form on the right. Designer confirms details and clicks Approve.', badge: 'bg-amber-50 text-amber-700 border-amber-200' },
              { route: '/orders/:id/review', label: 'Review & Approve Screen', desc: 'Read-only print-order summary of everything going to Lulu. Final check before the API call is made.', badge: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
            ].map((p, i) => (
              <motion.div key={p.route} variants={fadeUp} className="flex items-start gap-5 bg-slate-50 border border-slate-100 rounded-2xl p-5">
                <span className="text-slate-400 font-mono text-xs w-6 flex-shrink-0 mt-0.5">{String(i + 1).padStart(2, '0')}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1.5">
                    <h3 className="font-semibold text-slate-900">{p.label}</h3>
                    <span className={`text-xs border rounded-full px-2 py-0.5 font-mono ${p.badge}`}>{p.route}</span>
                  </div>
                  <p className="text-slate-500 text-sm">{p.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-[#1a1a3e]">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <motion.h2 variants={fadeUp} className="font-display text-3xl font-bold text-white mb-4">
              Ready to see the dashboard?
            </motion.h2>
            <motion.p variants={fadeUp} className="text-slate-400 mb-8">
              Explore the interactive demo with real mock orders across all statuses.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate('/dashboard')}
                className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white font-semibold px-8 py-3.5 rounded-xl transition-colors shadow-lg shadow-violet-900/50"
              >
                Open Dashboard <ArrowRight className="w-4 h-4" />
              </motion.button>
              <button
                onClick={() => navigate('/orders')}
                className="flex items-center gap-2 bg-white/10 hover:bg-white/15 text-white font-medium px-6 py-3.5 rounded-xl border border-white/10 transition-colors"
              >
                View Orders
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-6">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <span className="text-slate-600 text-xs">Beatific.co © 2026 - Order Automation System</span>
          <span className="text-slate-600 text-xs">Build Plan v1.0 · Demo</span>
        </div>
      </footer>
    </div>
  )
}
