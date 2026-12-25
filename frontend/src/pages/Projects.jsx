import { useState } from 'react'
import { Plus, Users, UserCheck } from 'lucide-react'
import { PROJECTS } from '../data/mock.js'
import { Badge, Modal } from '../components/ui.jsx'

const STATUS_COLORS = { Active: 'bg-emerald-100 text-emerald-700', 'On Hold': 'bg-amber-100 text-amber-700', Completed: 'bg-slate-200 text-slate-600' }

export default function Projects() {
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({ name: '', code: '', lead: '' })
  const [created, setCreated] = useState([])

  const submit = (e) => {
    e.preventDefault()
    setCreated(c => [...c, { id: `PRJ-${Math.floor(Math.random() * 900 + 100)}`, ...form, members: 1, status: 'Active', color: 'bg-indigo-500' }])
    setForm({ name: '', code: '', lead: '' })
    setOpen(false)
  }

  const all = [...PROJECTS, ...created]

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Projects</h1>
          <p className="text-sm text-slate-500">{all.length} projects across your organisation</p>
        </div>
        <button onClick={() => setOpen(true)}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
          <Plus className="w-4 h-4" /> New Project
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {all.map(p => (
          <div key={p.id} className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg ${p.color} text-white flex items-center justify-center font-bold text-sm`}>
                  {p.code || p.name.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <div className="font-semibold text-slate-900">{p.name}</div>
                  <div className="text-xs text-slate-500">{p.id}</div>
                </div>
              </div>
              <Badge color={STATUS_COLORS[p.status] || 'bg-slate-100 text-slate-600'}>{p.status}</Badge>
            </div>
            <div className="mt-4 flex items-center justify-between text-sm text-slate-500">
              <span className="flex items-center gap-1.5"><Users className="w-4 h-4" /> {p.members} members</span>
              <span className="flex items-center gap-1.5"><UserCheck className="w-4 h-4" /> {p.lead || 'Unassigned'}</span>
            </div>
            <button className="mt-4 w-full text-sm font-medium text-indigo-600 hover:text-indigo-700 py-2 rounded-lg hover:bg-indigo-50 transition-colors">
              View tickets →
            </button>
          </div>
        ))}
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="New Project">
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Project name</label>
            <input required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="e.g. Fraud Detection Service" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Project code</label>
            <input required value={form.code} onChange={e => setForm(f => ({ ...f, code: e.target.value }))}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="e.g. FDS" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Project lead</label>
            <input value={form.lead} onChange={e => setForm(f => ({ ...f, lead: e.target.value }))}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Lead name" />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setOpen(false)} className="px-4 py-2 text-sm rounded-lg border border-slate-300 text-slate-600 hover:bg-slate-50">Cancel</button>
            <button type="submit" className="px-4 py-2 text-sm rounded-lg bg-indigo-600 text-white hover:bg-indigo-700">Create project</button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
