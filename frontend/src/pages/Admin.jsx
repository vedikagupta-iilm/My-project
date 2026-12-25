import { useState } from 'react'
import { Users, ShieldCheck, GitBranch, ScrollText, Check, Plus, Trash2 } from 'lucide-react'
import { USERS, PERMISSIONS, ROLE_MATRIX, WORKFLOW_STEPS, AUDIT_LOGS } from '../data/mock.js'
import { Badge } from '../components/ui.jsx'

const TABS = [
  { id: 'users', label: 'Users', icon: Users },
  { id: 'roles', label: 'Roles & Permissions', icon: ShieldCheck },
  { id: 'workflow', label: 'Workflow Builder', icon: GitBranch },
  { id: 'audit', label: 'Audit Logs', icon: ScrollText },
]

const ROLE_COLORS = {
  'Super Admin': 'bg-purple-100 text-purple-700', 'QA Head': 'bg-indigo-100 text-indigo-700',
  'QA Tester': 'bg-blue-100 text-blue-700', 'Developer': 'bg-emerald-100 text-emerald-700',
  'Project Manager': 'bg-amber-100 text-amber-700',
}

export default function Admin() {
  const [tab, setTab] = useState('users')
  const [matrix, setMatrix] = useState(ROLE_MATRIX)
  const [steps, setSteps] = useState(WORKFLOW_STEPS)
  const [newStep, setNewStep] = useState('')

  const togglePerm = (role, perm) =>
    setMatrix(m => ({ ...m, [role]: { ...m[role], [perm]: m[role][perm] ? 0 : 1 } }))

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Admin Panel</h1>
        <p className="text-sm text-slate-500">Manage users, roles, workflows and audit history</p>
      </div>

      <div className="flex gap-1 border-b border-slate-200">
        {TABS.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 -mb-px transition-colors ${
              tab === t.id ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}>
            <t.icon className="w-4 h-4" /> {t.label}
          </button>
        ))}
      </div>

      {tab === 'users' && (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-slate-500 border-b border-slate-200 bg-slate-50">
                <th className="px-4 py-3 font-medium">User</th>
                <th className="px-4 py-3 font-medium">Role</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Last login</th>
                <th className="px-4 py-3 font-medium"></th>
              </tr>
            </thead>
            <tbody>
              {USERS.map(u => (
                <tr key={u.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50">
                  <td className="px-4 py-3">
                    <div className="font-medium text-slate-900">{u.name}</div>
                    <div className="text-xs text-slate-500">{u.email}</div>
                  </td>
                  <td className="px-4 py-3"><Badge color={ROLE_COLORS[u.role]}>{u.role}</Badge></td>
                  <td className="px-4 py-3">
                    <Badge color={u.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'}>{u.status}</Badge>
                  </td>
                  <td className="px-4 py-3 text-slate-500">{u.lastLogin}</td>
                  <td className="px-4 py-3 text-right">
                    <button className="text-xs text-indigo-600 hover:underline">Edit</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'roles' && (
        <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-slate-500 border-b border-slate-200 bg-slate-50">
                <th className="px-4 py-3 font-medium sticky left-0 bg-slate-50">Permission</th>
                {Object.keys(matrix).map(r => (
                  <th key={r} className="px-4 py-3 font-medium text-center whitespace-nowrap">
                    <Badge color={ROLE_COLORS[r]}>{r}</Badge>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PERMISSIONS.map(p => (
                <tr key={p} className="border-b border-slate-100 last:border-0 hover:bg-slate-50">
                  <td className="px-4 py-2.5 font-medium text-slate-700 sticky left-0 bg-white">{p}</td>
                  {Object.keys(matrix).map(r => (
                    <td key={r} className="px-4 py-2.5 text-center">
                      <button onClick={() => togglePerm(r, p)}
                        className={`w-6 h-6 rounded-md border inline-flex items-center justify-center transition-colors ${
                          matrix[r][p] ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-slate-300 bg-white text-transparent hover:border-indigo-400'
                        }`}>
                        <Check className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'workflow' && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 max-w-2xl">
          <h3 className="font-semibold text-slate-900 mb-1">Approval Workflow</h3>
          <p className="text-sm text-slate-500 mb-6">Configure the ordered approval steps applied to tickets and releases.</p>
          <div className="space-y-0">
            {steps.map((s, i) => (
              <div key={s.id} className="flex items-center gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-9 h-9 rounded-full bg-indigo-600 text-white flex items-center justify-center text-sm font-semibold">{i + 1}</div>
                  {i < steps.length - 1 && <div className="w-0.5 h-8 bg-slate-200" />}
                </div>
                <div className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 flex items-center justify-between group">
                  <div>
                    <div className="text-sm font-medium text-slate-900">{s.name}</div>
                    <div className="text-xs text-slate-500">Approver: {s.approver} {s.required ? '· required' : '· optional'}</div>
                  </div>
                  <button onClick={() => setSteps(ss => ss.filter(x => x.id !== s.id))}
                    className="text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <form onSubmit={e => {
            e.preventDefault()
            if (!newStep.trim()) return
            setSteps(ss => [...ss, { id: Date.now(), name: newStep, approver: 'QA Head', required: true }])
            setNewStep('')
          }} className="flex gap-2 mt-6">
            <input value={newStep} onChange={e => setNewStep(e.target.value)} placeholder="New step name…"
              className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            <button type="submit" className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm hover:bg-indigo-700">
              <Plus className="w-4 h-4" /> Add step
            </button>
          </form>
        </div>
      )}

      {tab === 'audit' && (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-slate-500 border-b border-slate-200 bg-slate-50">
                <th className="px-4 py-3 font-medium">Time</th>
                <th className="px-4 py-3 font-medium">User</th>
                <th className="px-4 py-3 font-medium">Action</th>
                <th className="px-4 py-3 font-medium">Detail</th>
              </tr>
            </thead>
            <tbody>
              {AUDIT_LOGS.map(l => (
                <tr key={l.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50">
                  <td className="px-4 py-3 text-slate-500 whitespace-nowrap">{l.time}</td>
                  <td className="px-4 py-3 font-medium text-slate-900">{l.user}</td>
                  <td className="px-4 py-3"><Badge color={l.action.includes('FAILED') ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-600'}>{l.action}</Badge></td>
                  <td className="px-4 py-3 text-slate-600">{l.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
