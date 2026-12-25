import { useState } from 'react'
import { Search, Send, Paperclip, Hash, Ticket as TicketIcon } from 'lucide-react'
import { CHAT_GROUPS, TICKETS } from '../data/mock.js'
import { SEVERITY_COLORS } from '../components/ui.jsx'

function TicketCard({ code }) {
  const t = TICKETS.find(x => x.id === code)
  if (!t) return null
  return (
    <div className="bg-white/10 backdrop-blur rounded-lg p-3 border border-white/10 max-w-xs">
      <div className="flex items-center gap-1.5 text-emerald-300 text-xs font-medium mb-1">
        <TicketIcon className="w-3.5 h-3.5" /> {t.id} · {t.project}
      </div>
      <div className="text-sm text-white font-medium leading-snug">{t.title}</div>
      <div className="mt-1.5 text-[11px] text-slate-300">Severity: {t.severity} · Status: {t.status}</div>
    </div>
  )
}

export default function Chat() {
  const [activeId, setActiveId] = useState('g1')
  const [q, setQ] = useState('')
  const [draft, setDraft] = useState('')
  const [groups, setGroups] = useState(CHAT_GROUPS)

  const group = groups.find(g => g.id === activeId)
  const filtered = groups.filter(g => g.name.toLowerCase().includes(q.toLowerCase()))

  const send = (e) => {
    e.preventDefault()
    if (!draft.trim()) return
    setGroups(gs => gs.map(g => g.id === activeId
      ? { ...g, unread: 0, messages: [...g.messages, { from: 'You', time: new Date().toTimeString().slice(0, 5), text: draft, mine: true }] }
      : g))
    setDraft('')
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden flex" style={{ height: 'calc(100vh - 8.5rem)' }}>
      {/* Left pane */}
      <div className="w-72 shrink-0 border-r border-slate-200 flex flex-col bg-slate-50">
        <div className="p-3 border-b border-slate-200">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search groups…"
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {filtered.map(g => (
            <button key={g.id} onClick={() => setActiveId(g.id)}
              className={`w-full text-left px-4 py-3 flex items-center gap-3 border-b border-slate-100 transition-colors ${g.id === activeId ? 'bg-indigo-50' : 'hover:bg-slate-100'}`}>
              <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-semibold text-sm shrink-0">
                {g.name.split(' ').map(w => w[0]).slice(0, 2).join('')}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-900 truncate">{g.name}</span>
                  {g.unread > 0 && <span className="text-[10px] bg-emerald-500 text-white rounded-full px-1.5 py-0.5">{g.unread}</span>}
                </div>
                <div className="text-xs text-slate-500 truncate">
                  {g.messages[g.messages.length - 1]?.text || 'Ticket update'}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Right pane */}
      <div className="flex-1 flex flex-col bg-[#efeae2] min-w-0">
        <div className="bg-[#f0f2f5] px-4 py-3 flex items-center gap-3 border-b border-slate-200 shrink-0">
          <div className="w-9 h-9 rounded-full bg-emerald-600 text-white flex items-center justify-center font-semibold text-xs">
            {group.name.split(' ').map(w => w[0]).slice(0, 2).join('')}
          </div>
          <div>
            <div className="text-sm font-semibold text-slate-900">{group.name}</div>
            <div className="text-xs text-slate-500">{group.messages.length} messages</div>
          </div>
          {group.code && (
            <span className="ml-auto flex items-center gap-1 text-xs bg-white border border-slate-200 text-slate-600 px-2 py-1 rounded-md">
              <Hash className="w-3 h-3" /> {group.code}
            </span>
          )}
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
          {group.messages.map((m, i) => m.ticket ? (
            <div key={i} className="flex justify-center"><TicketCard code={m.ticket} /></div>
          ) : (
            <div key={i} className={`flex ${m.mine ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-md rounded-xl px-3.5 py-2.5 shadow-sm ${m.mine ? 'bg-emerald-100 rounded-br-sm' : 'bg-white rounded-bl-sm'}`}>
                {!m.mine && <div className="text-xs font-semibold text-emerald-700 mb-0.5">{m.from}</div>}
                <div className="text-sm text-slate-800">{m.text}</div>
                <div className={`text-[10px] mt-1 ${m.mine ? 'text-emerald-800/60' : 'text-slate-400'}`}>{m.time}</div>
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={send} className="bg-[#f0f2f5] px-4 py-3 flex items-center gap-2 shrink-0 border-t border-slate-200">
          <button type="button" className="p-2 text-slate-400 hover:text-slate-600"><Paperclip className="w-5 h-5" /></button>
          <input value={draft} onChange={e => setDraft(e.target.value)} placeholder="Type a message…"
            className="flex-1 rounded-full bg-white border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
          <button type="submit" className="p-2.5 rounded-full bg-emerald-600 text-white hover:bg-emerald-700 transition-colors">
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  )
}
