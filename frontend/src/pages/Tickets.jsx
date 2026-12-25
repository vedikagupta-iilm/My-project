import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, List, Columns3, Search } from 'lucide-react'
import { TICKETS, TICKET_STATUSES, PROJECTS, SEVERITIES } from '../data/mock.js'
import { Badge, Modal, SEVERITY_COLORS, STATUS_COLORS } from '../components/ui.jsx'

const COL_COLOR = { Open: 'border-slate-300', Picked: 'border-blue-300', 'In Progress': 'border-indigo-400', Resolved: 'border-emerald-400', Reverification: 'border-purple-400', Closed: 'border-slate-700' }

export default function Tickets() {
  const [view, setView] = useState('list')
  const [q, setQ] = useState('')
  const [fProject, setFProject] = useState('all')
  const [fSeverity, setFSeverity] = useState('all')
  const [fStatus, setFStatus] = useState('all')
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({ title: '', project: 'PRJ-101', severity: 'Medium', desc: '' })
  const [created, setCreated] = useState([])

  const all = [...TICKETS, ...created]

  const filtered = useMemo(() => all.filter(t =>
    (fProject === 'all' || t.project === fProject) &&
    (fSeverity === 'all' || t.severity === fSeverity) &&
    (fStatus === 'all' || t.status === fStatus) &&
    (q === '' || `${t.id} ${t.title} ${t.assignee || ''}`.toLowerCase().includes(q.toLowerCase()))
  ), [all, fProject, fSeverity, fStatus, q])

  const submit = (e) => {
    e.preventDefault()
    setCreated(c => [{
      id: `TCK-${2051 + c.length}`, title: form.title, project: form.project,
      severity: form.severity, status: 'Open', assignee: null, reporter: 'You',
      created: new Date().toISOString().slice(0, 10), updated: new Date().toISOString().slice(0, 10),
      labels: [], desc: form.desc,
    }, ...c])
    setForm({ title: '', project: 'PRJ-101', severity: 'Medium', desc: '' })
    setOpen(false)
  }

  const selectCls = 'rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500'

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Tickets</h1>
          <p className="text-sm text-slate-500">{filtered.length} of {all.length} tickets</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search tickets…"
              className="pl-9 pr-3 py-2 rounded-lg border border-slate-300 text-sm w-56 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
          <select value={fProject} onChange={e => setFProject(e.target.value)} className={selectCls}>
            <option value="all">All projects</option>
            {PROJECTS.map(p => <option key={p.id} value={p.id}>{p.id} — {p.name}</option>)}
          </select>
          <select value={fSeverity} onChange={e => setFSeverity(e.target.value)} className={selectCls}>
            <option value="all">All severities</option>
            {SEVERITIES.map(s => <option key={s}>{s}</option>)}
          </select>
          <select value={fStatus} onChange={e => setFStatus(e.target.value)} className={selectCls}>
            <option value="all">All statuses</option>
            {TICKET_STATUSES.map(s => <option key={s}>{s}</option>)}
          </select>
          <div className="flex rounded-lg border border-slate-300 overflow-hidden">
            <button onClick={() => setView('list')} className={`p-2 ${view === 'list' ? 'bg-indigo-600 text-white' : 'bg-white text-slate-500 hover:bg-slate-50'}`} title="List view"><List className="w-4 h-4" /></button>
            <button onClick={() => setView('board')} className={`p-2 ${view === 'board' ? 'bg-indigo-600 text-white' : 'bg-white text-slate-500 hover:bg-slate-50'}`} title="Board view"><Columns3 className="w-4 h-4" /></button>
          </div>
          <button onClick={() => setOpen(true)} className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg">
            <Plus className="w-4 h-4" /> Raise Ticket
          </button>
        </div>
      </div>

      {view === 'list' ? (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-slate-500 border-b border-slate-200 bg-slate-50">
                <th className="px-4 py-3 font-medium">Ticket</th>
                <th className="px-4 py-3 font-medium">Project</th>
                <th className="px-4 py-3 font-medium">Severity</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Assignee</th>
                <th className="px-4 py-3 font-medium">Updated</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(t => (
                <tr key={t.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50">
                  <td className="px-4 py-3">
                    <Link to={`/tickets/${t.id}`} className="font-medium text-indigo-600 hover:text-indigo-700">{t.id}</Link>
                    <div className="text-slate-700 max-w-md truncate">{t.title}</div>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{t.project}</td>
                  <td className="px-4 py-3"><Badge color={SEVERITY_COLORS[t.severity]}>{t.severity}</Badge></td>
                  <td className="px-4 py-3"><Badge color={STATUS_COLORS[t.status]}>{t.status}</Badge></td>
                  <td className="px-4 py-3 text-slate-600">{t.assignee || <span className="text-slate-400">Unassigned</span>}</td>
                  <td className="px-4 py-3 text-slate-500">{t.updated}</td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan="6" className="px-4 py-10 text-center text-slate-400">No tickets match your filters.</td></tr>}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="flex gap-4 overflow-x-auto pb-4">
          {TICKET_STATUSES.map(status => {
            const cards = filtered.filter(t => t.status === status)
            return (
              <div key={status} className={`w-72 shrink-0 bg-slate-100 rounded-xl border-t-4 ${COL_COLOR[status]} p-3`}>
                <div className="flex items-center justify-between mb-3 px-1">
                  <span className="text-sm font-semibold text-slate-700">{status}</span>
                  <span className="text-xs bg-white text-slate-500 rounded-full px-2 py-0.5 border border-slate-200">{cards.length}</span>
                </div>
                <div className="space-y-2">
                  {cards.map(t => (
                    <Link key={t.id} to={`/tickets/${t.id}`}
                      className="block bg-white rounded-lg border border-slate-200 p-3 hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-medium text-indigo-600">{t.id}</span>
                        <Badge color={SEVERITY_COLORS[t.severity]}>{t.severity}</Badge>
                      </div>
                      <div className="text-sm text-slate-800 font-medium leading-snug">{t.title}</div>
                      <div className="mt-2 text-xs text-slate-400">{t.project} &middot; {t.assignee || 'Unassigned'}</div>
                    </Link>
                  ))}
                  {cards.length === 0 && <div className="text-xs text-slate-400 text-center py-6">No tickets</div>}
                </div>
              </div>
            )
          })}
        </div>
      )}

      <Modal open={open} onClose={() => setOpen(false)} title="Raise Ticket" wide>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Title</label>
            <input required value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Short summary of the bug" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Project</label>
              <select value={form.project} onChange={e => setForm(f => ({ ...f, project: e.target.value }))}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
                {PROJECTS.map(p => <option key={p.id} value={p.id}>{p.id} — {p.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Severity</label>
              <select value={form.severity} onChange={e => setForm(f => ({ ...f, severity: e.target.value }))}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
                {SEVERITIES.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
            <textarea required rows={4} value={form.desc} onChange={e => setForm(f => ({ ...f, desc: e.target.value }))}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Steps to reproduce, expected vs actual…" />
          </div>
          <div className="flex justify-end gap-2 pt-1">
            <button type="button" onClick={() => setOpen(false)} className="px-4 py-2 text-sm rounded-lg border border-slate-300 text-slate-600 hover:bg-slate-50">Cancel</button>
            <button type="submit" className="px-4 py-2 text-sm rounded-lg bg-indigo-600 text-white hover:bg-indigo-700">Raise ticket</button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
