import { useState } from 'react'
import { Check, X, Undo2, Inbox } from 'lucide-react'
import { APPROVALS } from '../data/mock.js'
import { Badge } from '../components/ui.jsx'

const TYPE_COLORS = {
  'Bug Closure': 'bg-emerald-100 text-emerald-700',
  'Release Go-Live': 'bg-indigo-100 text-indigo-700',
  'Severity Escalation': 'bg-red-100 text-red-700',
  'Workflow Change': 'bg-amber-100 text-amber-700',
}

export default function Approvals() {
  const [items, setItems] = useState(APPROVALS)
  const [rejectId, setRejectId] = useState(null)
  const [comment, setComment] = useState('')

  const act = (id, action) => {
    setItems(list => list.map(i => i.id === id ? { ...i, status: action } : i))
    setRejectId(null)
    setComment('')
  }

  const pending = items.filter(i => i.status === 'Pending')
  const done = items.filter(i => i.status !== 'Pending')

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Approvals Inbox</h1>
        <p className="text-sm text-slate-500">{pending.length} requests awaiting your action</p>
      </div>

      <div className="space-y-3">
        {pending.map(a => (
          <div key={a.id} className="bg-white rounded-xl border border-slate-200 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <Inbox className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-900">{a.type}</span>
                    <Badge color={TYPE_COLORS[a.type]}>{a.type}</Badge>
                  </div>
                  <div className="text-sm text-slate-500">
                    {a.ticket && <span className="font-medium text-indigo-600 mr-2">{a.ticket}</span>}
                    {a.project} &middot; requested by {a.requester} &middot; {a.date}
                  </div>
                </div>
              </div>
              <div className="text-xs text-slate-500 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5">
                Step: <b>{a.step}</b>
              </div>
            </div>

            {rejectId === a.id && (
              <div className="mt-4">
                <textarea value={comment} onChange={e => setComment(e.target.value)} rows={2}
                  placeholder="Reason for rejection / comment (required)…"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                <div className="flex gap-2 mt-2">
                  <button onClick={() => act(a.id, 'Rejected')} disabled={!comment.trim()}
                    className="px-3 py-1.5 text-sm rounded-lg bg-red-600 text-white hover:bg-red-700 disabled:opacity-50">Confirm reject</button>
                  <button onClick={() => setRejectId(null)} className="px-3 py-1.5 text-sm rounded-lg border border-slate-300 text-slate-600">Cancel</button>
                </div>
              </div>
            )}

            <div className="flex gap-2 mt-4">
              <button onClick={() => act(a.id, 'Approved')}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium bg-emerald-600 text-white hover:bg-emerald-700">
                <Check className="w-4 h-4" /> Approve
              </button>
              <button onClick={() => setRejectId(a.id)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium bg-red-50 text-red-600 border border-red-200 hover:bg-red-100">
                <X className="w-4 h-4" /> Reject
              </button>
              <button onClick={() => act(a.id, 'Sent Back')}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100">
                <Undo2 className="w-4 h-4" /> Send Back
              </button>
            </div>
          </div>
        ))}
        {pending.length === 0 && <div className="text-center text-slate-400 py-12 bg-white rounded-xl border border-slate-200">All caught up — no pending approvals.</div>}
      </div>

      {done.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold text-slate-500 mb-3">Recently actioned</h2>
          <div className="space-y-2">
            {done.map(a => (
              <div key={a.id} className="bg-white rounded-xl border border-slate-200 px-5 py-3 flex items-center justify-between text-sm">
                <span className="text-slate-600">{a.type} — {a.ticket || a.project}</span>
                <Badge color={a.status === 'Approved' ? 'bg-emerald-100 text-emerald-700' : a.status === 'Rejected' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'}>{a.status}</Badge>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
