import { useState } from 'react'
import { Rocket, FileText, PlusCircle, Calendar } from 'lucide-react'
import { RELEASES } from '../data/mock.js'
import { Badge, Modal } from '../components/ui.jsx'

const STATUS_COLORS = { Published: 'bg-emerald-100 text-emerald-700', Draft: 'bg-amber-100 text-amber-700' }

export default function Releases() {
  const [openId, setOpenId] = useState(null)
  const [raiseFor, setRaiseFor] = useState(null)
  const [ticketTitle, setTicketTitle] = useState('')

  const release = RELEASES.find(r => r.id === openId)

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Release Notes</h1>
        <p className="text-sm text-slate-500">{RELEASES.length} releases tracked</p>
      </div>

      <div className="space-y-3">
        {RELEASES.map(r => (
          <div key={r.id} className="bg-white rounded-xl border border-slate-200 p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <Rocket className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-slate-900">{r.version}</span>
                  <Badge color={STATUS_COLORS[r.status]}>{r.status}</Badge>
                </div>
                <div className="text-sm text-slate-500 flex items-center gap-3 mt-0.5">
                  <span>{r.project}</span>
                  <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {r.date}</span>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setOpenId(r.id)}
                className="flex items-center gap-1.5 px-3 py-2 text-sm rounded-lg border border-slate-300 text-slate-600 hover:bg-slate-50">
                <FileText className="w-4 h-4" /> View Notes
              </button>
              <button onClick={() => setRaiseFor(r)}
                className="flex items-center gap-1.5 px-3 py-2 text-sm rounded-lg bg-indigo-600 text-white hover:bg-indigo-700">
                <PlusCircle className="w-4 h-4" /> Raise Ticket
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Release detail modal */}
      <Modal open={!!release} onClose={() => setOpenId(null)} title={release ? `Release ${release.version} — Change Log & Test Guide` : ''} wide>
        {release && (
          <div className="space-y-5">
            <div className="grid grid-cols-3 gap-3 text-sm">
              <div className="bg-slate-50 rounded-lg p-3"><div className="text-xs text-slate-500">Project</div><div className="font-medium">{release.project}</div></div>
              <div className="bg-slate-50 rounded-lg p-3"><div className="text-xs text-slate-500">Release date</div><div className="font-medium">{release.date}</div></div>
              <div className="bg-slate-50 rounded-lg p-3"><div className="text-xs text-slate-500">Status</div><Badge color={STATUS_COLORS[release.status]}>{release.status}</Badge></div>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-900 mb-2">Change Log</h4>
              <ul className="list-disc list-inside space-y-1 text-sm text-slate-600">
                {release.notes.map((n, i) => <li key={i}>{n}</li>)}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-900 mb-2">Test Guide</h4>
              <ol className="list-decimal list-inside space-y-1 text-sm text-slate-600">
                <li>Deploy build to staging environment.</li>
                <li>Execute regression suite tagged <code className="bg-slate-100 px-1 rounded">release-{release.version}</code>.</li>
                <li>Verify each change-log item manually on supported browsers.</li>
                <li>Sign off in Approvals before production rollout.</li>
              </ol>
            </div>
          </div>
        )}
      </Modal>

      {/* Raise ticket from release */}
      <Modal open={!!raiseFor} onClose={() => setRaiseFor(null)} title={raiseFor ? `Raise Ticket from ${raiseFor.version}` : ''}>
        <form onSubmit={e => { e.preventDefault(); setRaiseFor(null); setTicketTitle('') }} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Issue title</label>
            <input required value={ticketTitle} onChange={e => setTicketTitle(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Describe the issue found in this release" />
          </div>
          <div className="text-xs text-slate-500 bg-slate-50 rounded-lg p-3">
            Ticket will be pre-linked to <b>{raiseFor?.project}</b> and tagged <code>{raiseFor?.version}</code>.
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setRaiseFor(null)} className="px-4 py-2 text-sm rounded-lg border border-slate-300 text-slate-600">Cancel</button>
            <button type="submit" className="px-4 py-2 text-sm rounded-lg bg-indigo-600 text-white hover:bg-indigo-700">Create ticket</button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
